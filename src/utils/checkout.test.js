import assert from "node:assert/strict";
import test from "node:test";
import { calculateFoodOrderTotals } from "./checkout.js";

test("applies BiteBox discount and free delivery", () => {
  assert.deepEqual(calculateFoodOrderTotals(500), {
    discount: 50,
    deliveryFee: 0,
    total: 450,
  });
});

test("adds BiteBox delivery fee below the free-delivery threshold", () => {
  assert.deepEqual(calculateFoodOrderTotals(250), {
    discount: 0,
    deliveryFee: 49,
    total: 299,
  });
});
