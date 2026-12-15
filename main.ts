// Twin Harbors — hand-in program.
//
// The grader runs this file with Node 22 straight from the repository root.
// The repository itself is read-only there; the single writable place is the
// output directory (/output, or whatever MAKEFUN_OUTPUT_DIR points at when
// running locally). The job is small and fixed:
//
//   1. mirror the game/ tree into the output directory,
//   2. mirror the screenshots/ tree next to it,
//   3. ask the vendored library to describe that output as dossier.json.
//
// Nothing here touches the network or the clock, and file contents are copied
// byte for byte, so two runs over the same repository produce identical
// output.

import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// Where this file lives is the repository root; game/ and screenshots/ are
// its neighbours. Resolving from the module URL (rather than the working
// directory) keeps the program correct no matter where it is launched from.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// Local runs redirect the hand-in with MAKEFUN_OUTPUT_DIR; the grader leaves
// it unset and expects /output. A relative value is taken from the caller's
// working directory, which is how the kit's own check command uses it.
const requested = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir =
  requested !== undefined && requested !== '' ? resolve(requested) : '/output';

/**
 * Recreate the directory tree at `from` under `to`, copying every regular
 * file's bytes unchanged. Entries are visited in name order so the walk is
 * the same on every machine. Anything that is neither a plain file nor a
 * directory (a symlink, a socket, a device) stops the hand-in loudly: the
 * entry rules allow plain files only, and silently following a link could
 * smuggle in bytes that are not part of the repository.
 *
 * Returns how many files were copied.
 */
function mirrorTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let copied = 0;
  const entries = readdirSync(from, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const source = join(from, entry.name);
    const target = join(to, entry.name);
    if (entry.isDirectory()) {
      copied += mirrorTree(source, target);
    } else if (entry.isFile()) {
      copyFileSync(source, target);
      copied += 1;
    } else {
      throw new Error(`refusing to hand in ${source}: not a plain file or directory`);
    }
  }
  return copied;
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });

  const gameFiles = mirrorTree(join(repoRoot, 'game'), join(outputDir, 'game'));
  const shotFiles = mirrorTree(
    join(repoRoot, 'screenshots'),
    join(outputDir, 'screenshots'),
  );

  // The caps are this bounty's gate limits: the dossier text holds at most
  // 160 KiB of source, at most four screenshots of 256 KiB each ride along,
  // and game/ stays within 993 entries and 48 MiB. Only the text cap shapes
  // the dossier's bytes; the rest make an over-limit entry fail here, in the
  // same place the scorer would refuse it.
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);

  console.log(
    `Twin Harbors handed in: ${gameFiles} game file(s), ${shotFiles} screenshot(s), ` +
      `dossier.json ${dossier.length} bytes -> ${outputDir}`,
  );
}

main();
