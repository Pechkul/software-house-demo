import { test } from "node:test";
import assert from "node:assert/strict";
import { filterProjects } from "../site/js/portfolio-filter.js";

const projects = [
  { name: "ร้านกาแฟออนไลน์", category: "ecommerce" },
  { name: "ระบบจองห้องประชุม", category: "webapp" },
];

test("เลือกอีคอมเมิร์ซแล้วเห็นเฉพาะผลงานอีคอมเมิร์ซ", () => {
  assert.deepEqual(filterProjects(projects, "ecommerce").map((p) => p.name), ["ร้านกาแฟออนไลน์"]);
});

test("ไม่มีผลงานตรงกับตัวกรองแล้วได้รายการว่าง", () => {
  assert.equal(filterProjects(projects, "corporate").length, 0);
});

test("เลือกทั้งหมดแล้วเห็นทุกผลงาน", () => {
  assert.equal(filterProjects(projects, "all").length, 2);
});
