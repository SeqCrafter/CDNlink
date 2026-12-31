import test from "node:test";
import assert from "node:assert/strict";
import { convert } from "./src/convert.ts";
for (const [url, expected] of [
  [
    "https://github.com/a/b/blob/main/css/main.css?raw=1#L1",
    "/gh/a/b@main/css/main.css",
  ],
  ["https://github.com/a/b/raw/refs/tags/v1/a.js", "/gh/a/b@v1/a.js"],
  [
    "https://raw.githubusercontent.com/a/b/refs/heads/main/中 文.png",
    "/gh/a/b@main/%E4%B8%AD%20%E6%96%87.png",
  ],
  ["raw.githubusercontent.com/a/b/123abc/file%23x", "/gh/a/b@123abc/file%23x"],
  ["github.com/a/b/blob/v2/a%20b", "/gh/a/b@v2/a%20b"],
])
  test(url, () => assert.equal(convert(url), expected));
for (const url of [
  "",
  "https://github.com/a/b",
  "github.com/a/b/tree/main/folder",
  "github.com.fake.com/a/b/blob/main/file",
  "github.com/a/b/blob/main/",
  "raw.githubusercontent.com/a/b/main/x?token=test",
  "github.com/a/b/blob/main/%zz",
  "github.com@other.com/a/b/blob/main/a",
])
  test("reject " + url, () => assert.throws(() => convert(url)));
