// node --test .agents/skills/web-article/scripts/next-date.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { nextDate } from "./next-date.mjs";

const at = (text) => Date.parse(text);

test("the day after the latest article, whatever its time or order", () => {
  const dates = [at("2026-12-26T08:00:00+05:30"), at("2026-12-24T16:00:00+05:30")];
  assert.equal(nextDate(dates, at("2026-12-24T20:00:00+05:30")), "2026-12-27T08:00:00+05:30");
});

test("an article early in the Indian morning counts as that day", () => {
  const dates = [at("2026-12-26T02:00:00+05:30")];
  assert.equal(nextDate(dates, at("2026-12-24T20:00:00+05:30")), "2026-12-27T08:00:00+05:30");
});

test("an old latest article gives the next 8 AM still to come", () => {
  const dates = [at("2026-12-26T08:00:00+05:30")];
  assert.equal(nextDate(dates, at("2027-01-05T07:59:00+05:30")), "2027-01-05T08:00:00+05:30");
  assert.equal(nextDate(dates, at("2027-01-05T08:00:00+05:30")), "2027-01-06T08:00:00+05:30");
});

test("no articles yet", () => {
  assert.equal(nextDate([], at("2026-12-31T20:00:00+05:30")), "2027-01-01T08:00:00+05:30");
});
