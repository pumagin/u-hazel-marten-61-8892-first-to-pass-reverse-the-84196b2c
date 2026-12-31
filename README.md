# Reverse the lines of a file

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/pumagin/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/pumagin/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reads the single `<id>.in` file from the input directory
(`MAKEFUN_INPUT_DIR`, default `/input`) and writes its lines in reverse
order to `<id>.out` in the output directory (`MAKEFUN_OUTPUT_DIR`,
default `/output`). Only the LF byte ends a line; every other byte of
each line is preserved exactly. A final line without a trailing LF
still counts as a line and gains one in the output; an empty input
produces an empty output file.

Run with Node.js 22, no arguments:

```sh
node main.ts
```
