import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { INDEXNOW_KEY, INDEXNOW_KEY_LOCATION } from "../src/lib/indexnow.ts";

test("IndexNow key file matches the public key", () => {
  const body = readFileSync(`public/${INDEXNOW_KEY}.txt`, "utf8").trim();
  assert.equal(body, INDEXNOW_KEY);
  assert.equal(INDEXNOW_KEY_LOCATION, `https://wholelottasites.co.uk/${INDEXNOW_KEY}.txt`);
  assert.match(INDEXNOW_KEY, /^[a-zA-Z0-9-]{8,128}$/);
});
