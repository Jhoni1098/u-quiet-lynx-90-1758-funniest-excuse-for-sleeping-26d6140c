import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Draft candidates for sleeping THROUGH an alarm (not snoozing it):
// 1. "I heard the alarm. We negotiated. It now works as background music
//    and I am its first successful client."
//    Clever, but "successful client" sounds written, not muttered half asleep.
// 2. "In my dream I got up, showered and commuted, so real me stayed in bed
//    to recover from work."
//    Relatable dream logic, but the get-up-in-a-dream trope is well worn.
// 3. "It rang so long I started nodding along and woke up thinking I had
//    been to a very small concert."
//    Good image, weaker excuse: nodding along means partly awake.
// 4. "My phone was under my pillow, so the alarm arrived as cafe music,
//    I ordered coffee in the dream, and slept till closing."
//    Concrete muffled-phone detail, a little scene, and a closing-time payoff.
// 5. "I thought it was my neighbour's car alarm and felt sorry for them
//    from under the duvet."
//    Believable, but the laugh is gentle and the detail is common.
//
// Revision: reading candidate 1 aloud, "negotiated" and "successful client"
// are too polished for someone half asleep, and there is no believable
// detail explaining how the alarm got slept through. Candidate 4 wins:
// the pillow explains the muffled sound, "Sorry" makes it a muttered
// excuse, ordering coffee sells the dream, and "slept till closing"
// lands the payoff in the last three words. Tightened "arrived as" to
// "I dreamed it was" so the dream logic is instant.

const line =
  "Sorry, it was under my pillow, I dreamed it was cafe music, ordered coffee, and slept till closing.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

if (line.length < 1 || line.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
