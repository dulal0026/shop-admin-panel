const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

require.extensions[".tsx"] = require.extensions[".ts"] = (module, filename) => {
  const js = ts.transpileModule(readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
  module._compile(js, filename);
};
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...args) {
  return originalResolve.call(this, request.startsWith("@/") ? resolve("src", request.slice(2)) : request, parent, ...args);
};

const { customers } = require("./src/data/customers.ts");
const { getCustomerStatistics: stats } = require("./src/lib/customer-statistics.ts");
const { parseUtcDate } = require("./src/lib/formatters.ts");
const fixed = new Date("2026-12-10T12:00:00Z");
const frozen = Object.freeze(customers.map(customer => Object.freeze({ ...customer })));
const original = JSON.stringify(frozen);
assert.equal(frozen.length, 8);
for (const key of ["id", "customerCode", "email"]) assert.equal(new Set(frozen.map(item => item[key])).size, 8);
assert.ok(frozen.every(({ phone, email }) => /^0\d{10}$/.test(phone) && email.endsWith("@example.com")));
assert.deepEqual(stats(frozen, fixed), { total: 8, active: 6, inactive: 2, newThisMonth: 5 });
assert.deepEqual(stats(frozen, new Date("2026-11-30T23:59:59Z")), { total: 8, active: 6, inactive: 2, newThisMonth: 3 });
assert.equal(stats(frozen, new Date("2026-12-01T00:00:00Z")).newThisMonth, 1);
assert.equal(stats(frozen, new Date("2027-01-01T00:00:00Z")).newThisMonth, 0);
assert.deepEqual(stats([], fixed), { total: 0, active: 0, inactive: 0, newThisMonth: 0 });
const sample = ({ id, createdAt }) => ({ ...frozen[0], id, createdAt });
const edge = [
  sample({ id: 1, createdAt: "2026-12-31T19:00:00-05:00" }), // Exactly midnight UTC.
  sample({ id: 2, createdAt: "2027-01-01T00:10:00+02:00" }), // Previous UTC month.
  sample({ id: 3, createdAt: "2027-01-01T00:30:00" }), // Unzoned fixture uses UTC.
  sample({ id: 4, createdAt: "2027-01-01T01:00:01Z" }), // Future timestamp.
  sample({ id: 5, createdAt: "2027-01-32" }),
  sample({ id: 6, createdAt: "unavailable" }),
];
assert.equal(stats(edge, new Date("2027-01-01T01:00:00Z")).newThisMonth, 2);
assert.ok(Number.isNaN(parseUtcDate("2026-02-30")));
assert.ok(Number.isNaN(parseUtcDate("")));
assert.equal(stats(edge, new Date(NaN)).newThisMonth, 0);
assert.equal(JSON.stringify(frozen), original);
console.log("PASS eight fictional fixtures, exact December/November counts, UTC/year boundaries, invalid and future dates, and immutability");

const markup = (component, props) => renderToStaticMarkup(React.createElement(component, props));
const Avatar = require("./src/components/ui/Avatar.tsx").default;
for (const [name, initials] of [
  ["Arif Rahman", "AR"], ["  Nusrat   Jahan ", "NJ"], ["Tanvir Ahmed", "TA"],
  ["Sadia Islam", "SI"], ["Hasan", "H"], ["", "?"], ["Éva Áron", "ÉÁ"], ["", "?"],
]) assert.ok(markup(Avatar, { name }).includes(">" + initials + "</span>"), name);
for (const [size, classes, pixels] of [
  ["sm", "size-8 text-xs", 32], ["md", "size-10 text-sm", 40],
  ["lg", "size-12 text-base", 48], ["xl", "size-16 text-xl", 64],
]) {
  const output = markup(Avatar, { name: "Arif Rahman", src: "/favicon.ico", size, className: "avatar-test" });
  assert.ok(output.includes(classes));
  assert.ok(output.includes(`sizes="${pixels}px"`));
  assert.match(output, /aria-label="Arif Rahman"/);
  assert.match(output, /alt=""/);
  assert.match(output, /avatar-test/);
}
assert.match(markup(Avatar, { name: "Arif Rahman", decorative: true }), /aria-hidden="true"/);
assert.doesNotMatch(markup(Avatar, { name: "Arif Rahman", decorative: true }), /aria-label=/);

let imageFailed = false;
const originalLoad = Module._load;
const avatarPath = resolve("src/components/ui/Avatar.tsx");
Module._load = function (request, parent, ...args) {
  if (request === "react" && parent?.filename === avatarPath) {
    return { ...React, useState: () => [imageFailed, next => { imageFailed = next; }] };
  }
  return originalLoad.call(this, request, parent, ...args);
};
delete require.cache[avatarPath];
let StatefulAvatar;
try { StatefulAvatar = require(avatarPath).default; }
finally { Module._load = originalLoad; }
const broken = StatefulAvatar({ name: "Arif Rahman", src: "/missing-avatar.png" }).props.children;
assert.equal(broken.type(broken.props).props.src, "/missing-avatar.png");
broken.type(broken.props).props.onError();
assert.equal(broken.type(broken.props).props.children, "AR");
const replacement = StatefulAvatar({ name: "Arif Rahman", src: "/file.svg" }).props.children;
assert.notEqual(broken.key, replacement.key);
imageFailed = false;
assert.equal(replacement.type(replacement.props).props.src, "/file.svg");
delete require.cache[avatarPath];
console.log("PASS avatar sizes, Unicode initials, local images, decorative accessibility, broken-image handler and source remount key");

const Table = require("./src/components/admin/customers/CustomerTable.tsx").default;
const Overview = require("./src/components/admin/customers/CustomerStatusOverview.tsx").default;
const Stats = require("./src/components/admin/customers/CustomerStats.tsx").default;
const directory = markup(Table, { customers: frozen });
assert.match(directory, /aria-label="Customer directory table" tabindex="0"/);
assert.match(directory, /max-h-\[600px\].*overflow-auto/);
assert.match(directory, /<thead class="sticky top-0 z-10 bg-muted"/);
assert.equal((directory.match(/scope="col"/g) ?? []).length, 5);
for (const item of frozen) {
  for (const field of ["name", "email", "phone", "city", "customerCode"]) assert.ok(directory.includes(item[field]));
}
assert.match(directory, /<time[^>]+>1 Dec 2026<\/time>/);
assert.match(directory, /bg-success text-success-foreground[^>]*>Active<\/span>/);
assert.match(directory, /bg-muted text-muted-foreground[^>]*>Inactive<\/span>/);
assert.match(markup(Table, { customers: edge }), />Unavailable<\/span>/);
const emptyTable = markup(Table, { customers: [] });
assert.match(emptyTable, /No customers found.*Customer records will appear here/);
assert.doesNotMatch(emptyTable, /<table/);
const cards = markup(Stats, { statistics: stats(frozen, fixed) });
for (const label of ["Total Customers", "Active Customers", "Inactive Customers", "New This Month"]) assert.ok(cards.includes(label));
assert.match(cards, /sm:grid-cols-2 xl:grid-cols-4/);
for (const [total, active, inactive, a, b] of [
  [8,6,2,75,25], [10,5,5,50,50], [10,10,0,100,0], [10,0,10,0,100], [0,0,0,0,0],
]) {
  const overview = markup(Overview, { statistics: { total, active, inactive, newThisMonth: 0 } });
  assert.ok(overview.includes(`${active} (${a.toFixed(1)}%)`));
  assert.ok(overview.includes(`${inactive} (${b.toFixed(1)}%)`));
  for (const percentage of [a,b]) {
    assert.ok(overview.includes(`aria-valuenow="${percentage}"`));
    assert.ok(overview.includes(`style="width:${percentage}%"`));
  }
  assert.match(overview, /role="progressbar" aria-label="Active Customers"/);
  assert.match(overview, /role="progressbar" aria-label="Inactive Customers"/);
}
const { generateBreadcrumbs, isActiveRoute } = require("./src/lib/navigation.ts");
assert.deepEqual(generateBreadcrumbs("/admin/customers").map(({ label }) => label), ["Admin", "Customers"]);
assert.equal(isActiveRoute("/admin/customers", "/admin/customers"), true);
console.log("PASS directory markup, sticky scroll region, status badges, leading zeros, empty state, five percentage fixtures and navigation");

async function smoke() {
  const response = await fetch("http://127.0.0.1:3196/admin/customers");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Customers \| Tree Shop Admin<\/title>/);
  assert.match(html, /Customer Directory/);
  assert.match(html, /Showing <!-- -->8<!-- --> customers|Showing 8 customers/);
  assert.match(html, /New This Month/);
  assert.match(html, /75.0%/);
  assert.match(html, /25.0%/);
  assert.match(html, /<a(?=[^>]*href="\/admin\/customers")(?=[^>]*aria-current="page")[^>]*>/);
  const productRoute = await fetch("http://127.0.0.1:3196/admin/products");
  assert.equal(productRoute.status, 200);
  assert.match(await productRoute.text(), /Loading product catalog/);
  console.log("PASS production Customers HTTP route, metadata, request-time summary, active nav and Products route smoke check");
}
smoke().catch(error => { console.error(error); process.exitCode = 1; });
