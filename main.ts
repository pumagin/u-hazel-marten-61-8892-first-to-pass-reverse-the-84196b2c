// Reverse the lines of a file, byte for byte.
//
// Only the LF byte (0x0A) ends a line. Every other byte -- CR, VT, FF,
// NUL, a UTF-8 BOM, the bytes of multi-byte characters -- belongs to
// the line it sits in and is written back exactly where it was within
// that line. Nothing is decoded to text, trimmed, or repaired, so no
// character can be altered, dropped, or split.
//
// A trailing LF ends the last line; it does not start a further empty
// line. A last line without a trailing LF is still a line, and in the
// output it receives an LF like every other line. An empty input file
// produces an empty output file, which is still written.

const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const names = fs.readdirSync(inputDir);
  const inputName = names.find((name) => name.endsWith(".in")) || names[0];
  const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;

  const data = fs.readFileSync(path.join(inputDir, inputName));

  const starts = [];
  const ends = [];
  let start = 0;
  for (;;) {
    const lf = data.indexOf(LF, start);
    if (lf === -1) break;
    starts.push(start);
    ends.push(lf);
    start = lf + 1;
  }
  if (start < data.length) {
    starts.push(start);
    ends.push(data.length);
  }

  const extra = data.length > 0 && data[data.length - 1] !== LF ? 1 : 0;
  const answer = Buffer.allocUnsafe(data.length + extra);
  let offset = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const lineLength = ends[i] - starts[i];
    if (lineLength > 0) {
      data.copy(answer, offset, starts[i], ends[i]);
      offset += lineLength;
    }
    answer[offset] = LF;
    offset += 1;
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, id + ".out"), answer);
}

main();
