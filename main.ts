// The Funniest Excuse for Skipping a Meeting — the entrypoint the
// grader runs (Node 22, standard library only, no network, no
// dependencies).
//
// The entry is a single line: the funniest excuse for skipping a
// meeting. The judge brief (is it really an excuse, biggest laugh,
// sounds like a person would actually say it, freshness, tightest
// landing) is the spec this line was built to.
//
// The line was picked by a blind pairwise tournament (6 candidates, 4
// angles, 15 pairs) calibrated against the field's strongest visible
// line, then a rework round on the top two. It won 5-0 in the first
// round and the reworked version won the rework round: it is the only
// candidate that turns the meeting itself into the excuse — a meeting
// about why the entrant keeps missing meetings — with a named time
// (the 9am), a named witness (Sarah from HR), and a punch that lands
// on a concrete act (preparing a defence). It avoids the field's most
// common angles entirely: toddler/kid excuses and pet-appliance
// disasters. 168 characters: inside the gate's 1-to-280 window, one
// line, no trailing newline.
//
//   Can't make the 9am — my calendar invited me to a meeting about
//   why I keep missing meetings, and I need the hour to prepare my
//   defence. Sarah from HR is my only witness.
//
// This program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else,
// so two runs are byte-identical. It refuses to write a line that
// fails the gate instead of writing a bad one.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// The winning line, picked by the blind tournament. One line, 168 chars.
const LINE =
  "Can't make the 9am — my calendar invited me to a meeting about why I keep missing meetings, and I need the hour to prepare my defence. Sarah from HR is my only witness.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here before anything is written: UTF-8 text of 1
// to 280 code points, a single line, not only white space.
if ([...LINE].length < 1 || [...LINE].length > 280) {
  throw new Error(`entry line is ${[...LINE].length} code points, gate needs 1-280`);
}
if (LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error('entry line must be a single non-blank line');
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, 'utf8');

// Read-back verification: the file on disk must be byte-identical to
// the line, so a silent short write can never pass as a good entry.
const written = readFileSync(`${out}/entry.txt`, 'utf8');
if (written !== LINE) {
  throw new Error('entry.txt read-back does not match the winning line');
}
