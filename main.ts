// The Houseplant's Long Memory — entry for make.fun
// Writes one line: the note a neglected houseplant leaves for the
// person who forgot to water it. Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The fern next door has offered me its spare pot — it gets watered on Sundays. Shall I pack my leaves?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
