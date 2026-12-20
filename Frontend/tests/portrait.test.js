import test from "node:test";
import assert from "node:assert/strict";
import { targetAt, easeToward, trackingDelay } from "../src/hooks/useGaze.js";
import { poseVertex, makeVertex } from "../src/Components/portraitRig.js";

test("gaze is continuous across both axes and bounded near the screen edges", () => {
  assert.deepEqual(targetAt(2, 2, 300), { x: 0, y: 0 });
  for (const axis of ["x", "y"]) {
    let last = -1;
    for (let i = -500; i <= 500; i += 10) {
      const gaze = targetAt(axis === "x" ? i : 0, axis === "y" ? i : 0, 510);
      assert.ok(gaze[axis] > last && gaze[axis] < 1);
      last = gaze[axis];
    }
  }
});

test("eyes lead the head and torso at both 60 and 120 Hz", () => {
  function simulate(hz, delay) {
    const part = { x: 0, y: 0 };
    for (let i = 0; i < hz / 6; i++) easeToward(part, { x: 1, y: 0 }, 1000 / hz, delay);
    return part.x;
  }
  const point = { x: 0, y: 0 };
  easeToward(point, { x: 1, y: -1 }, 1000 / 60, trackingDelay);
  assert.ok(Math.abs(point.x - .15) < .0001);
  assert.ok(simulate(60, trackingDelay * .8) > simulate(60, trackingDelay));
  assert.ok(simulate(60, trackingDelay) > simulate(60, trackingDelay * 1.5));
  assert.ok(Math.abs(simulate(60, trackingDelay) - simulate(120, trackingDelay)) < .0001);
});

test("nose turns farther than the shoulders and neck stays attached", () => {
  const right = { x: 1, y: 0 };
  const at = y => poseVertex(makeVertex(412, y), right, right)[0];
  assert.ok(at(338) > at(660));
  assert.ok(at(660) > 0);
  for (let y = 460; y <= 605; y++) assert.ok(Math.abs(at(y) - at(y - 1)) < 2);
});
