import assert from "node:assert/strict";
import { test } from "node:test";
import { decideTicketAction, getDemoDecision, type TicketId } from "./demo-decisions.ts";
import { readPersistedState, writePersistedState } from "./demo-persistence.ts";

test("routine tickets can resolve and review-only tickets cannot", () => {
  assert.deepEqual(decideTicketAction("TK-2048", "resolve"), {
    accepted: true,
    status: "Resolved",
  });
  for (const id of ["TK-2047", "TK-2046", "TK-2045", "TK-2043"] as TicketId[]) {
    assert.equal(getDemoDecision(id).canResolve, false);
    assert.equal(decideTicketAction(id, "resolve").accepted, false);
    assert.deepEqual(decideTicketAction(id, "escalate"), {
      accepted: true,
      status: "Needs review",
    });
  }
});

test("leave unchanged never changes status", () => {
  assert.deepEqual(decideTicketAction("TK-2047", "leave-unchanged"), {
    accepted: true,
    status: null,
  });
});

test("saved decisions and edited replies survive a storage reload", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
  const saved = { status: "Resolved", reply: "Edited demo reply", history: ["Needs review → Resolved"] };
  assert.equal(writePersistedState(storage, "demo", saved), true);
  const restored = readPersistedState(storage, "demo", null, (value): value is typeof saved =>
    Boolean(value && typeof value === "object" && "status" in value && "reply" in value && "history" in value),
  );
  assert.deepEqual(restored, saved);
});

test("resetting storage restores the supplied seeded state", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
  const seed = { status: "Needs review", reply: "Original draft", history: [] };
  writePersistedState(storage, "demo", { status: "Resolved", reply: "Changed", history: ["event"] });
  writePersistedState(storage, "demo", seed);
  assert.deepEqual(readPersistedState(storage, "demo", null, (value): value is typeof seed =>
    Boolean(value && typeof value === "object" && "status" in value && "reply" in value && "history" in value),
  ), seed);
});

test("malformed persisted data falls back to the seeded state", () => {
  const storage = { getItem: () => "{broken", setItem: () => undefined };
  const seed = { status: "Needs review" };
  assert.equal(readPersistedState(storage, "demo", seed, (value): value is typeof seed =>
    Boolean(value && typeof value === "object" && "status" in value),
  ), seed);
});
