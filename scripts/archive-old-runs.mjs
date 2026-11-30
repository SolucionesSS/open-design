#!/usr/bin/env node
/**
 * Archive terminal OpenDesign Runs out of the daemon's run registry.
 *
 * Why this exists: `GET /api/runs` answers with every Run of a project, and
 * each entry carries a validated strategy-task projection (~13 KB of JSON per
 * Run). The daemon parses the persisted Prompt Bundle on read, so a project
 * that accumulates hundreds of Runs turns one list read — and every UI poll of
 * it — into seconds of CPU. The daemon has no per-Run retention knob, so long
 * project histories only ever grow.
 *
 * Archiving moves Run directories out of `<data-dir>/runs` into
 * `<data-dir>/runs-archived/<stamp>/`. Nothing is deleted: moving them back
 * restores the history exactly as it was.
 *
 * Safety:
 *   - Only terminal Runs (succeeded / failed / canceled) are ever moved.
 *   - The newest `--keep` Runs of every project are always left in place.
 *   - Dry run by default; pass --apply to move anything.
 *
 * Usage:
 *   node scripts/archive-old-runs.mjs --list
 *   node scripts/archive-old-runs.mjs --project sspymes --keep 50
 *   node scripts/archive-old-runs.mjs --project sspymes --keep 50 --apply
 *   node scripts/archive-old-runs.mjs --all --keep 20 --older-than 30 --apply
 *
 * Restore:
 *   mv <data-dir>/runs-archived/<stamp>/* <data-dir>/runs/
 *
 * Run it while the daemon is stopped, or restart the daemon afterwards: a
 * running daemon keeps already-hydrated Runs in memory until it exits.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TERMINAL_STATUSES = new Set(['succeeded', 'failed', 'canceled']);

function parseArgs(argv) {
  const args = {
    dataDir: join(REPO_ROOT, '.od'),
    project: null,
    all: false,
    keep: 50,
    olderThanDays: null,
    apply: false,
    list: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = () => {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) {
        throw new Error(`Missing value for ${arg}`);
      }
      i += 1;
      return value;
    };
    if (arg === '--data-dir') args.dataDir = resolve(next());
    else if (arg === '--project') args.project = next();
    else if (arg === '--all') args.all = true;
    else if (arg === '--keep') args.keep = Number(next());
    else if (arg === '--older-than') args.olderThanDays = Number(next());
    else if (arg === '--apply') args.apply = true;
    else if (arg === '--list') args.list = true;
    else if (arg === '--help' || arg === '-h') args.help = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  if (!Number.isInteger(args.keep) || args.keep < 1) {
    throw new Error('--keep must be a positive integer');
  }
  if (args.olderThanDays !== null && !(args.olderThanDays >= 0)) {
    throw new Error('--older-than must be a non-negative number of days');
  }
  if (!args.all && !args.project && !args.list && !args.help) {
    throw new Error('Pass --project <id|substring>, --all, or --list');
  }
  return args;
}

function readRuns(runsDir) {
  if (!existsSync(runsDir)) return [];
  const runs = [];
  for (const entry of readdirSync(runsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const statePath = join(runsDir, entry.name, 'state.json');
    if (!existsSync(statePath)) continue;
    try {
      const state = JSON.parse(readFileSync(statePath, 'utf8'));
      runs.push({
        runId: entry.name,
        projectId: typeof state.projectId === 'string' ? state.projectId : '(no project)',
        status: typeof state.status === 'string' ? state.status : 'unknown',
        createdAt: Number(state.createdAt) || 0,
      });
    } catch {
      // A half-written state.json is not ours to judge; leave the directory alone.
    }
  }
  return runs;
}

function formatBytes(total) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = total;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(value >= 10 || unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function dirSize(path) {
  let total = 0;
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    const child = join(path, entry.name);
    if (entry.isDirectory()) total += dirSize(child);
    else total += statSync(child).size;
  }
  return total;
}

function printProjects(runs) {
  const byProject = new Map();
  for (const run of runs) {
    const bucket = byProject.get(run.projectId) ?? { total: 0, terminal: 0, newest: 0 };
    bucket.total += 1;
    if (TERMINAL_STATUSES.has(run.status)) bucket.terminal += 1;
    bucket.newest = Math.max(bucket.newest, run.createdAt);
    byProject.set(run.projectId, bucket);
  }
  const rows = [...byProject.entries()].sort((a, b) => b[1].total - a[1].total);
  console.log(`${runs.length} Runs across ${rows.length} projects\n`);
  for (const [projectId, bucket] of rows) {
    const newest = bucket.newest ? new Date(bucket.newest).toISOString().slice(0, 10) : '-';
    console.log(`  ${String(bucket.total).padStart(4)}  (${String(bucket.terminal).padStart(4)} terminales, último ${newest})  ${projectId}`);
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);
    return;
  }
  const runsDir = join(args.dataDir, 'runs');
  const runs = readRuns(runsDir);

  if (args.list) {
    printProjects(runs);
    return;
  }

  const matchesProject = (projectId) => args.all
    || projectId.toLowerCase().includes(args.project.toLowerCase());

  const cutoff = args.olderThanDays === null
    ? Infinity
    : Date.now() - args.olderThanDays * 24 * 60 * 60 * 1000;

  const byProject = new Map();
  for (const run of runs) {
    if (!matchesProject(run.projectId)) continue;
    const bucket = byProject.get(run.projectId) ?? [];
    bucket.push(run);
    byProject.set(run.projectId, bucket);
  }
  if (byProject.size === 0) {
    console.error(`No Runs matched ${args.project ? `project "${args.project}"` : 'the given scope'}.`);
    process.exitCode = 1;
    return;
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupRoot = join(args.dataDir, 'runs-archived', stamp);
  let archivedCount = 0;
  let archivedBytes = 0;
  let skippedRecent = 0;
  let skippedActive = 0;
  let skippedYoung = 0;

  for (const [projectId, projectRuns] of byProject) {
    const newestFirst = [...projectRuns].sort((a, b) => b.createdAt - a.createdAt);
    const keepIds = new Set(newestFirst.slice(0, args.keep).map((run) => run.runId));
    const candidates = newestFirst.slice(args.keep);

    const movable = [];
    for (const run of candidates) {
      if (keepIds.has(run.runId)) {
        skippedRecent += 1;
        continue;
      }
      if (!TERMINAL_STATUSES.has(run.status)) {
        skippedActive += 1;
        continue;
      }
      if (run.createdAt > cutoff) {
        skippedYoung += 1;
        continue;
      }
      movable.push(run);
    }

    if (movable.length === 0) {
      console.log(`\n${projectId}: nada que archivar (${projectRuns.length} Runs, se conservan los ${args.keep} más recientes).`);
      continue;
    }

    const bytes = movable.reduce((total, run) => total + dirSize(join(runsDir, run.runId)), 0);
    console.log(`\n${projectId}: ${movable.length} Runs a archivar (${formatBytes(bytes)}), ${args.keep} más recientes intactos.`);
    for (const run of movable.slice(0, 8)) {
      const when = run.createdAt ? new Date(run.createdAt).toISOString().slice(0, 16).replace('T', ' ') : '-';
      console.log(`   ${args.apply ? '→' : '·'} ${run.runId.slice(0, 8)}  ${when}  ${run.status}`);
    }
    if (movable.length > 8) console.log(`   … y ${movable.length - 8} más`);

    archivedCount += movable.length;
    archivedBytes += bytes;

    if (!args.apply) continue;
    const destination = join(backupRoot, projectId);
    mkdirSync(destination, { recursive: true });
    for (const run of movable) {
      renameSync(join(runsDir, run.runId), join(destination, run.runId));
    }
  }

  const verb = args.apply ? 'Archivados' : 'Archivaría';
  console.log(`\n${verb} ${archivedCount} Runs (${formatBytes(archivedBytes)}).`
    + ` Omitidos: ${skippedRecent} por retención, ${skippedActive} no terminales, ${skippedYoung} más nuevos que el corte.`);
  if (archivedCount > 0 && !args.apply) {
    console.log('Dry run: repite con --apply para moverlos.');
  } else if (archivedCount > 0) {
    console.log(`Respaldo (reversible): ${backupRoot}`);
    console.log(`Restaurar:  mv "${backupRoot}"/* "${runsDir}/"`);
    console.log('Reinicia el daemon para que el registro en memoria lo refleje.');
  }
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
