import test from "node:test";
import assert from "node:assert/strict";
import { copyTextToClipboard } from "../src/lib/clipboard.ts";

test("copyTextToClipboard returns 'copied' when clipboard.writeText resolves", async () => {
  const seen = [];
  const result = await copyTextToClipboard("user@example.com", {
    writeText: async (text) => {
      seen.push(text);
    },
  });

  assert.equal(result, "copied");
  assert.deepEqual(seen, ["user@example.com"]);
});

test("copyTextToClipboard returns 'error' when clipboard is undefined", async () => {
  const result = await copyTextToClipboard("user@example.com", undefined);
  assert.equal(result, "error");
});

test("copyTextToClipboard returns 'error' when writeText is missing", async () => {
  const result = await copyTextToClipboard("user@example.com", {});
  assert.equal(result, "error");
});

test("copyTextToClipboard returns 'error' when writeText rejects", async () => {
  const result = await copyTextToClipboard("user@example.com", {
    writeText: async () => {
      throw new Error("Permission denied");
    },
  });

  assert.equal(result, "error");
});

test("copyTextToClipboard handles empty string input", async () => {
  let received = null;
  const result = await copyTextToClipboard("", {
    writeText: async (text) => {
      received = text;
    },
  });

  assert.equal(result, "copied");
  assert.equal(received, "");
});

test("copyTextToClipboard handles concurrent calls independently", async () => {
  const results = await Promise.all([
    copyTextToClipboard("a@example.com", { writeText: async () => {} }),
    copyTextToClipboard("b@example.com", {
      writeText: async () => {
        throw new Error("Denied");
      },
    }),
    copyTextToClipboard("c@example.com", { writeText: async () => {} }),
  ]);

  assert.deepEqual(results, ["copied", "error", "copied"]);
});
