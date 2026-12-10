const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { mkdtemp, readFile } = require("node:fs/promises");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { setTimeout: sleep } = require("node:timers/promises");

const origin = "http://127.0.0.1:3186";
const catalogKey = "tree-shop-products-v1";
const productsPath = "/admin/products";
let browser;
let socket;
let latestDialog;
let dialogResponder;
let lastDialog;
const errors = [];

async function until(probe, label) {
  const untilTime = Date.now() + 10000;
  while (Date.now() < untilTime) {
    try {
      const result = await probe();
      if (result) return result;
    } catch (error) {
      if (Date.now() > untilTime - 150) throw error;
    }
    await sleep(50);
  }
  throw Error("Timed out: " + label);
}

async function run() {
  const profile = await mkdtemp(join(tmpdir(), "catalog-browser-"));
  browser = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--headless", "--disable-gpu", "--no-first-run", "--disable-background-networking",
    "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank",
  ], { stdio: "ignore", windowsHide: true });
  browser.on("error", (error) => console.error(error));
  const port = (await until(() => readFile(join(profile, "DevToolsActivePort"), "utf8"), "Chrome DevTools")).split("\n")[0];
  const pages = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
  socket = new WebSocket(pages.find((target) => target.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let sequence = 0;
  const pending = new Map();
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(Error(message.error.message));
      else resolve(message.result);
    }
    if (message.method === "Runtime.exceptionThrown") {
      errors.push(message.params.exceptionDetails.exception?.description);
    }
    if (message.method === "Page.javascriptDialogOpening") {
      latestDialog = message.params;
      lastDialog = latestDialog;
      if (dialogResponder !== undefined) {
        const accept = dialogResponder;
        dialogResponder = undefined;
        send("Page.handleJavaScriptDialog", { accept }).catch(console.error);
      }
    }
  });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 850, deviceScaleFactor: 1, mobile: false });
  const runJS = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", {
      expression, returnByValue: true, userGesture: true,
    });
    if (exceptionDetails) throw Error(exceptionDetails.exception?.description || exceptionDetails.text);
    return result.value;
  };
  const selector = (css) => `document.querySelector(${JSON.stringify(css)})`;
  const match = (label, scope = "document") =>
    `Array.from((${scope})?.querySelectorAll('a,button') ?? []).find(element => element.getClientRects().length && (element.getAttribute('aria-label') || element.textContent.trim()) === ${JSON.stringify(label)})`;
  const click = async (label, scope) => {
    await until(() => runJS(`Boolean(${match(label, scope)})`), label);
    if (label.startsWith("Actions for ")) {
      await runJS(`${match(label, scope)}.scrollIntoView({block:"center", inline:"nearest"})`);
      await sleep(100);
    }
    await runJS(`${match(label, scope)}.click()`);
  };
  const waitText = (value, css = "body") => until(
    () => runJS(`${selector(css)}?.innerText.includes(${JSON.stringify(value)})`), value,
  );
  const path = (value) => until(() => runJS(`location.pathname === ${JSON.stringify(value)}`), value);
  const go = async (value, text) => {
    await send("Page.navigate", { url: origin + value });
    await path(value);
    if (text) await waitText(text);
  };
  const reload = async () => {
    await runJS("window.previousPage = true");
    await send("Page.reload");
    await until(async () => !(await runJS("window.previousPage")), "new document after reload");
  };
  const fill = (selectorText, value) => runJS(`(() => {
    const control = ${selector(selectorText)};
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(control), 'value').set.call(control, ${JSON.stringify(value)});
    control.dispatchEvent(new Event(control.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
  })()`);
  const saved = () => runJS(`JSON.parse(localStorage.getItem(${JSON.stringify(catalogKey)}))`);
  const action = async (name, label) => {
    await click("Actions for " + name);
    await click(label, `document.querySelector('[role="group"][aria-label="Actions for ${name}"]')`);
  };
  const assertStat = async (label, value) => assert.equal(await runJS(
    `Array.from(document.querySelectorAll('p')).find(element => element.textContent === ${JSON.stringify(label)}).parentElement.nextElementSibling.textContent`,
  ), String(value));
  const reset = async (confirm) => {
    await click("Reset Catalog");
    await waitText("Reset Product Catalog?", "dialog[open]");
    await click(confirm ? "Reset Catalog" : "Cancel", 'document.querySelector("dialog[open]")');
    await until(async () => !(await runJS('Boolean(document.querySelector("dialog[open]"))')), "reset dialog closed");
  };
  const remove = async (name, confirm) => {
    await action(name, "Delete Product");
    await waitText("Delete Product?", "dialog[open]");
    await click(confirm ? "Delete Product" : "Cancel", 'document.querySelector("dialog[open]")');
    await until(async () => !(await runJS('Boolean(document.querySelector("dialog[open]"))')), "delete dialog closed");
  };

  await go(productsPath, "Mango Tree");
  if (!process.argv.includes("--layout-only")) {
  await assertStat("Total Products", 8);
  await assertStat("Available Stock", 137);
  await assertStat("Low Stock", 2);
  await assertStat("Out of Stock", 1);
  await assertStat("Active Products", 6);
  await assertStat("Inactive Products", 2);
  await click("Grid view");
  assert.equal(await runJS(`${selector('button[aria-label="Grid view"]')}.ariaPressed`), "true");
  await click("List view");
  assert.equal(await runJS('Boolean(document.querySelector("table"))'), true);
  await click("Add Product");
  await path(productsPath + "/create");
  await waitText("Save Product");
  await fill('input[placeholder="e.g. Orange Tree"]', "Lesson Cedar");
  await fill('input[placeholder="e.g. TR-009"]', " tr-001 ");
  await fill("form select", "Other");
  await fill('input[placeholder="0.00"]', "325.50");
  await fill('input[type="number"][min="0"]', "1");
  await click("Save Product");
  await waitText("This SKU already exists.");
  await waitText("Choose a unique SKU for this product.", '[role="alert"]');
  await sleep(4100);
  await waitText("Choose a unique SKU for this product.", '[role="alert"]');
  await click("Dismiss notification");
  assert.equal(await runJS('document.querySelector("[role=alert]")?.textContent.includes("Choose a unique SKU") ?? false'), false);
  await runJS(`(() => {
    const input = document.querySelector('input[type=file]');
    const contents = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aM4sAAAAASUVORK5CYII='), c => c.charCodeAt(0));
    const transfer = new DataTransfer();
    transfer.items.add(new File([contents], 'seed.png', {type:'image/png'}));
    input.files = transfer.files;
    input.dispatchEvent(new Event('change', {bubbles:true}));
  })()`);
  await until(() => runJS('Boolean(document.querySelector("form img[src^=data]"))'), "uploaded image preview");
  await fill('input[placeholder="e.g. TR-009"]', "cedar-01");
  await click("Save Product");
  await path(productsPath);
  await waitText("Lesson Cedar added.");
  await assertStat("Total Products", 9);
  await assertStat("Available Stock", 138);
  await assertStat("Low Stock", 3);
  const created = (await saved()).products.find(({ name }) => name === "Lesson Cedar");
  assert.equal(created.sku, "CEDAR-01");
  assert.ok(created.imageUrl.startsWith("data:image/png;base64,"));
  await click("Dashboard");
  await path("/admin");
  await waitText("Products in Local Catalog");
  await assertStat("Products in Local Catalog", 9);
  await waitText("Lesson Cedar added.");
  await until(async () => !(await runJS('document.body.innerText.includes("Lesson Cedar added.")')), "toast auto-dismiss");
  await click("Inventory");
  await path("/admin/inventory");
  await click("Products", 'document.getElementById("desktop-admin-sidebar")');
  await path(productsPath);
  await waitText("Lesson Cedar");
  await reload();
  await waitText("Lesson Cedar");
  await go(productsPath + "/" + created.id + "/edit", "Update Product");
  assert.ok(await runJS('Boolean(document.querySelector("form img[src^=data]"))'));
  assert.equal(await runJS('document.querySelector("form button[type=submit]").disabled'), true);
  await fill('input[placeholder="e.g. Orange Tree"]', "Lesson Cedar Updated");
  assert.equal(await runJS('document.querySelector("form button[type=submit]").disabled'), false);
  assert.equal(await runJS('(() => {const event = new Event("beforeunload", {cancelable:true}); dispatchEvent(event); return event.defaultPrevented})()'), true);
  dialogResponder = false;
  await click("Cancel");
  assert.equal(lastDialog.message, "Discard unsaved product changes?");
  await path(productsPath + "/" + created.id + "/edit");
  dialogResponder = false;
  await click("Back to Products", 'document.querySelector("main")');
  assert.equal(lastDialog.message, "Discard unsaved product changes?");
  assert.equal(await runJS('document.querySelector("input[placeholder=\\"e.g. Orange Tree\\"]").value'), "Lesson Cedar Updated");
  latestDialog = null;
  await click("Update Product");
  await path(productsPath);
  await waitText("Lesson Cedar Updated updated.");
  assert.equal(latestDialog, null);
  const updated = (await saved()).products.find(({ id }) => id === created.id);
  assert.equal(updated.createdAt, created.createdAt);
  assert.notEqual(updated.updatedAt, created.updatedAt);
  assert.equal(updated.sku, created.sku);
  await action(updated.name, "Duplicate Product");
  await waitText("Lesson Cedar Updated duplicated.");
  const copy = (await saved()).products.find(({ name }) => name === "Lesson Cedar Updated (Copy)");
  assert.equal(copy.status, "inactive");
  assert.equal(copy.stock, 0);
  assert.notEqual(copy.id, created.id);
  assert.notEqual(copy.sku, created.sku);
  await action(updated.name, "Deactivate");
  await waitText("Lesson Cedar Updated deactivated.");
  assert.equal((await saved()).products.find(({ id }) => id === created.id).status, "inactive");
  await action(updated.name, "Activate");
  await waitText("Lesson Cedar Updated activated.");
  assert.equal((await saved()).products.find(({ id }) => id === created.id).status, "active");
  await remove(copy.name, false);
  assert.equal((await saved()).products.length, 10);
  await remove(copy.name, true);
  await waitText("Lesson Cedar Updated (Copy) deleted.");
  await assertStat("Total Products", 9);
  const highWaterMark = (await saved()).nextId;
  for (const { name } of (await saved()).products) await remove(name, true);
  assert.deepEqual(await saved(), { products: [], nextId: highWaterMark });
  await reload();
  await waitText("0 products");
  await assertStat("Total Products", 0);
  await go(productsPath + "/invalid/edit", "Product not found");
  await go(productsPath + "/" + copy.id + "/edit", "Product not found");
  await go(productsPath, "0 products");
  await reset(false);
  await assertStat("Total Products", 0);
  await reset(true);
  await waitText("Sample catalog restored.");
  await assertStat("Total Products", 8);
  await click("Add Product");
  await waitText("Save Product");
  latestDialog = null;
  await click("Cancel");
  await path(productsPath);
  assert.equal(latestDialog, null);
  await click("Add Product");
  await waitText("Save Product");
  await fill('input[placeholder="e.g. Orange Tree"]', "Discard this draft");
  dialogResponder = true;
  await click("Cancel");
  await path(productsPath);
  assert.equal(lastDialog.message, "Discard unsaved product changes?");
  assert.equal((await saved()).nextId, highWaterMark);
  await reload();
  await waitText("Mango Tree");
  console.log("PASS browser CRUD, both views, SKU errors, toast lifetime/navigation, stats, refresh/edit, guards, empty catalog, invalid IDs and reset");

  await runJS(`Storage.prototype.setItem = () => { throw new DOMException('Testing quota', 'QuotaExceededError'); }`);
  await action("Mango Tree", "Duplicate Product");
  await waitText("Browser storage is full.");
  await waitText("This change is only in memory.");
  await assertStat("Total Products", 9);
  assert.equal((await saved()).products.length, 8);
  await reload();
  await waitText("Mango Tree");
  await assertStat("Total Products", 8);
  const storageWrites = [
    "{malformed",
    JSON.stringify({ products: [{ id: 1 }], nextId: 2 }),
  ];
  for (const value of storageWrites) {
    await runJS(`localStorage.setItem(${JSON.stringify(catalogKey)}, ${JSON.stringify(value)})`);
    await reload();
    await waitText("The saved catalog is invalid.");
    await assertStat("Total Products", 8);
    assert.equal(await runJS(`localStorage.getItem(${JSON.stringify(catalogKey)})`), value);
  }
  const mockReadError = await send("Page.addScriptToEvaluateOnNewDocument", {
    source: `const getItem = Storage.prototype.getItem; Storage.prototype.getItem = function (key) {
      if (key === ${JSON.stringify(catalogKey)}) throw new DOMException("Testing read errors", "SecurityError");
      return getItem.call(this, key);
    };`,
  });
  await reload();
  await waitText("Browser storage could not be read.");
  await assertStat("Total Products", 8);
  await send("Page.removeScriptToEvaluateOnNewDocument", mockReadError);
  await reset(true);
  await waitText("Sample catalog restored.");
  console.log("PASS quota failures, blocked reads, malformed JSON, invalid product shape and recovery");
  }

  await click("Dark theme");
  assert.equal(await runJS('document.documentElement.classList.contains("dark")'), true);
  await reset(true);
  await waitText("Sample catalog restored.");
  for (const width of [390, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 850, deviceScaleFactor: 1, mobile: false });
    await sleep(120);
    const sizing = await runJS(`({
      viewport: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth,
      elements: [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('table')).slice(0, 25).map(e => [e.tagName, e.getBoundingClientRect().right, String(e.className).trim().replace(/\\s+/g, ' ')])
    })`);
    assert.equal(sizing.scroll, sizing.viewport, JSON.stringify(sizing));
    const viewport = await runJS(`Array.from(document.querySelectorAll('[aria-live=polite]')).find(el => el.querySelector('[aria-label="Dismiss notification"]')).parentElement.getBoundingClientRect().toJSON()`);
    assert.ok(viewport.x >= 0 && viewport.right <= width && viewport.bottom <= 850, "toast is in " + width + "px viewport");
    await click("Grid view");
    assert.equal(await runJS("document.documentElement.scrollWidth === document.documentElement.clientWidth"), true);
    await click("List view");
  }
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  assert.equal(await runJS('matchMedia("(prefers-reduced-motion: reduce)").matches'), true);
  assert.deepEqual(errors, []);
  console.log("PASS responsive layout at mobile/tablet/desktop widths, dark theme, and no uncaught browser exceptions");
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  socket?.close();
  browser?.kill();
});
