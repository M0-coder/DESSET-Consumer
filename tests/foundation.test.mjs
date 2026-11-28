import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { getPage, routes } from "../apps/desktop/web/navigation.ts";
const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
test("routes have distinct nonempty text", () => {
  const titles = routes.map(route => { const page = getPage(route); assert.ok(page.description.length); return page.title; });
  assert.equal(new Set(titles).size, 4);
});
test("unknown and inherited routes fall back safely", () => {
  for (const route of ["unknown", "__proto__", "constructor", null, undefined, {}]) assert.equal(getPage(route), getPage("home"));
});
test("desktop points to local compiled frontend without native capabilities", () => {
  const cfg = JSON.parse(read("apps/desktop/src-tauri/tauri.conf.json"));
  assert.equal(cfg.build.frontendDist, "../dist");
  assert.equal(cfg.build.devUrl, undefined);
  assert.deepEqual(cfg.app.security.capabilities, []);
  assert.equal(cfg.app.withGlobalTauri, false);
  assert.match(cfg.app.security.csp, /connect-src 'none'/);
  assert.equal(cfg.bundle.active, false);
});
test("platform boundaries exist", () => {
  for (const path of ["apps/android/app/src/main/README.md","apps/ios/DESSETConsumer/README.md","packages/contracts/README.md","packages/design-system/README.md","docs/architecture.md","docs/quality.md","SECURITY.md"]) assert.ok(existsSync(new URL(path,root)),path);
});
test("React entrypoint and strict TypeScript settings", () => {
  assert.match(read("apps/desktop/web/index.html"), /main\.tsx/);
  assert.match(read("apps/desktop/web/main.tsx"), /createRoot/);
  const ts = JSON.parse(read("apps/desktop/tsconfig.json"));
  assert.equal(ts.compilerOptions.strict,true);
  assert.equal(ts.compilerOptions.jsx,"react-jsx");
});

test("design handoff keeps the shell and provisional tokens separate", () => {
  for (const path of ["apps/desktop/web/components/AppShell.tsx","apps/desktop/web/components/PagePlaceholder.tsx","apps/desktop/web/styles/tokens.css","docs/design-handoff.md","docs/windows-baseline-01.md"]) assert.ok(existsSync(new URL(path,root)),path);
  assert.match(read("apps/desktop/web/styles.css"), /styles\/tokens\.css/);
  assert.match(read("apps/desktop/web/App.tsx"), /<AppShell/);
});
test("both dependency locks are tracked inputs to CI", () => {
  assert.equal(JSON.parse(read("apps/desktop/package-lock.json")).lockfileVersion,3);
  assert.match(read("apps/desktop/src-tauri/Cargo.lock"), /version = 4/);
  const ci = read(".github/workflows/foundation.yml");
  assert.match(ci, /npm ci/);
  assert.match(ci, /cargo build --locked/);
  assert.doesNotMatch(ci, /generate-lockfile|CARGO_LOCK_CHUNK/);
});
