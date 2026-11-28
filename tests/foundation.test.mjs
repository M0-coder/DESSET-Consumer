import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { getPage } from "../apps/desktop/web/navigation.mjs";
const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");

test("routes have distinct, nonempty text", () => {
  const titles = ["home", "catalog", "cart", "orders"].map(route => {
    const page = getPage(route);
    assert.ok(page.description.length > 0);
    return page.title;
  });
  assert.equal(new Set(titles).size, 4);
});

test("unknown and inherited routes fall back safely", () => {
  for (const route of ["unknown", "__proto__", "constructor", null, undefined, {}]) {
    assert.equal(getPage(route), getPage("home"));
  }
});

test("desktop points to local frontend with no native capabilities", () => {
  const config = JSON.parse(read("apps/desktop/src-tauri/tauri.conf.json"));
  assert.equal(config.build.frontendDist, "../web");
  assert.equal(config.build.devUrl, undefined);
  assert.deepEqual(config.app.security.capabilities, []);
  assert.equal(config.app.withGlobalTauri, false);
  assert.match(config.app.security.csp, /connect-src 'none'/);
  assert.equal(config.bundle.active, false);
});

test("documented platform boundaries exist", () => {
  for (const path of ["apps/android/app/src/main/README.md", "apps/ios/DESSETConsumer/README.md", "packages/contracts/README.md", "packages/design-system/README.md", "docs/architecture.md", "docs/quality.md", "SECURITY.md"]) {
    assert.ok(existsSync(new URL(path, root)), path);
  }
});

test("local HTML loads expected assets and route controls", () => {
  const html = read("apps/desktop/web/index.html");
  for (const route of ["home", "catalog", "cart", "orders"]) assert.ok(html.includes('data-route="' + route + '"'));
  for (const file of ["app.mjs", "styles.css"]) {
    assert.ok(html.includes("./" + file));
    assert.ok(existsSync(new URL("apps/desktop/web/" + file, root)));
  }
  assert.ok(html.includes("Content-Security-Policy"));
});
