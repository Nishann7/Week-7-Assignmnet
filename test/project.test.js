// Nishant Karki
// A small built-in test confirms that the project metadata and core dependencies exist.
const test = require("node:test");
const assert = require("node:assert/strict");

test("API project metadata is defined", () => {
  const pkg = require("../package.json");
  assert.equal(pkg.name, "collaborative-todo-api");
  assert.ok(pkg.dependencies.express);
  assert.ok(pkg.dependencies.mongoose);
});
