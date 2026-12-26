import assert from "node:assert/strict";
import { test } from "node:test";
import { cacheStep, initialCache, getOrder, joinOrders } from "../src/lib/sample-data.ts";
import { answerQuestion, classifyIdea } from "../src/lib/portfolio-search.ts";

test("cache reports a stale hit until expiry, then fetches a fresh value", () => {
  const read = {type:"read", ttl:5};
  const filled = cacheStep(initialCache, read);
  const updated = cacheStep(filled, {type:"update"});
  assert.match(cacheStep(updated, read).status, /stale/);
  const later = cacheStep(updated, {type:"advance"});
  assert.equal(cacheStep(later,read).stored,2);
  assert.deepEqual(cacheStep(later,{type:"reset"}),initialCache);
});

test("zero lifetime never returns a hit", () => {
  const read = {type:"read", ttl:0};
  assert.match(cacheStep(cacheStep(initialCache,read),read).status, /Miss/);
});

test("mock API distinguishes bad input, missing records and matches", () => {
  for (const id of ["", "0", "1.01", "0101", "abc"]) assert.match(getOrder(id).status,/400/);
  assert.match(getOrder("999").status,/404/);
  assert.equal(getOrder("101").data.item,"Keyboard");
});

test("left join retains the customer without orders", () => {
  assert.equal(joinOrders(false).length,3);
  assert.deepEqual(joinOrders(true).at(-1),{customer:"Lin",order:null});
});

test("assistant prompts resolve to public sources and unsupported topics fall back", () => {
  for (const [q,href] of [["What have you built?", "/projects/zhaox"], ["How do you approach a product?", "/#focus-title"],
    ["What stack do you use?", "/writing/motion-controls"], ["CONTACT", "/contact"], ["API", "/lab/system-sketch"]]) {
    assert.equal(answerQuestion(q)?.item.href,href);
  }
  assert.equal(answerQuestion("tell me the weather"), null);
  assert.equal(answerQuestion("  "), null);
});

test("brief templates match the task and handle unknown ideas", () => {
  assert.equal(classifyIdea("A booking app for tutors").item.pattern,"Scheduling");
  assert.equal(classifyIdea("Track expenses").item.pattern,"Tracking");
  assert.equal(classifyIdea("Shopping").item.pattern,"Commerce");
  assert.equal(classifyIdea("Search assistant").item.pattern,"Assisted search");
  assert.equal(classifyIdea("Totally unrelated"),null);
});
