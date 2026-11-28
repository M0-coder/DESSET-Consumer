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

import {items,findItem,groups,selectItems,searchItems,filterItems,changeQuantity,cartLines,count,subtotal,toggleFavorite,money} from "../apps/desktop/web/features/home/home.model.ts";
test("V05 sections preserve ordered fixture membership and unique IDs",()=>{
 assert.equal(new Set(items.map(i=>i.id)).size,14);
 assert.deepEqual(selectItems(groups.oportunidades).map(i=>i.id),["burger","camera","stay","yogurt"]);
 assert.equal(selectItems(groups.marketplace).length,5);assert.equal(selectItems(groups.recomendados).length,4);
 assert.ok(items.every(i=>i.cents===null||Number.isSafeInteger(i.cents)&&i.cents>=0));
 assert.deepEqual(selectItems(["missing"]),[]);
});
test("search normalizes accents and case and supports empty results",()=>{
 assert.ok(searchItems("CAMARA").some(i=>i.id==="camera"));assert.equal(searchItems("no-existe").length,0);
 assert.ok(searchItems(" huaura ").every(i=>i.meta.includes("Huaura")));
 assert.ok(filterItems("Comercio").every(i=>i.market==="Comercio"));
 assert.equal(filterItems("recomendados").length,4);assert.equal(filterItems("oportunidades").length,4);
});
test("cart uses integer cents, quantity limits and only commerce",()=>{
 const initial={};const a=changeQuantity(initial,"burger",1);const b=changeQuantity(a,"burger",1);const c=changeQuantity(b,"yogurt",1);
 assert.equal(subtotal(c),5270);assert.equal(count(c),3);assert.deepEqual(initial,{});
 assert.deepEqual(changeQuantity(c,"camera",1),c);assert.deepEqual(changeQuantity(c,"unknown",1),c);
 assert.deepEqual(changeQuantity(a,"burger",-1),{});assert.deepEqual(changeQuantity({},"burger",-1),{});
 assert.equal(changeQuantity({burger:99},"burger",1).burger,99);
 assert.equal(cartLines({camera:1,burger:-1,yogurt:100}).length,0);
 assert.equal(money(null),"Consultar");assert.ok(money(1990).startsWith("S/ "));
});
test("favorites are immutable and only known fixtures",()=>{
 const a=new Set();const b=toggleFavorite(a,"camera");assert.equal(a.size,0);assert.ok(b.has("camera"));assert.equal(toggleFavorite(b,"camera").size,0);assert.equal(toggleFavorite(b,"unknown"),b);assert.equal(findItem("unknown"),undefined);
});
test("Inicio implementation retains security boundaries and reference section order",()=>{
 const app=read("apps/desktop/web/App.tsx");const home=read("apps/desktop/web/features/home/HomePage.tsx");
 assert.doesNotMatch(app+home,/dangerouslySetInnerHTML|innerHTML|fetch\(/);
 const headings=["Oportunidades de hoy","Comercios cerca de ti","Del campo a tu negocio.","Grandes hallazgos en Marketplace","Una escapada de fin de semana","Recomendado para ti"];
 let prev=-1;for(const heading of headings){const index=home.indexOf(heading);assert.ok(index>prev,heading);prev=index;}
 assert.match(read("apps/desktop/vite.config.mjs"),/assetsInlineLimit: 0/);
 assert.match(read("apps/desktop/web/components/Dialog.tsx"),/showModal/);
});
