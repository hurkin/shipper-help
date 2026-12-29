// The help site's web app screenshots: each one's file name in docs/assets,
// the page it opens, and what to do and crop before taking it.
//
// size: the window. A page's content starts 256 pixels from the left, beside
// the menu, and 58 from the top, under the header.

const MENU = 256
const HEADER = 58
const tab = (page, name) => page.getByRole('tab', { name }).click()
const button = (page, name, exact = false) => page.getByRole('button', { name, exact })

// The page beside the menu, down to `bottom`.
const content = (bottom, prepare) => async ({ page, settle, clip }) => {
  await settle(900)
  if (prepare) { await prepare({ page, settle }); await settle() }
  await clip(MENU + 8, HEADER + 6, page.viewportSize().width - MENU - 8, bottom - HEADER - 6)
}

// The window that opened over the page.
const dialog = (prepare) => async ({ page, settle, file }) => {
  await settle(1000)
  if (prepare) { await prepare({ page, settle }); await settle() }
  await page.locator('.MuiDialog-paper').last().screenshot({ path: file })
}

// Types in a lookup and takes the first match that has `choice` in it.
async function lookUp(page, label, text, choice = text) {
  const field = page.getByRole('combobox', { name: label }).first()
  await field.click()
  await field.fill(text)
  await page.getByRole('option').filter({ hasText: choice }).first().click()
}

// Puts a value in a shaded grid cell.
async function cell(page, row, field, value) {
  await page.locator(`[data-field="${field}"][role="gridcell"]`).nth(row).dblclick()
  await page.keyboard.press('Control+a')
  await page.keyboard.type(String(value))
  await page.keyboard.press('Enter')
}

// Numbered circles, each on a part of the page: [locator, side].
async function numberParts(page, parts) {
  for (const [i, [locator, side]] of parts.entries()) {
    const b = await locator.first().boundingBox()
    if (!b) throw new Error(`Nothing to put number ${i + 1} on`)
    const at = { left: [b.x - 12, b.y + b.height / 2], right: [b.x + b.width + 12, b.y + b.height / 2], top: [b.x + b.width / 2, b.y - 4], bottom: [b.x + b.width / 2, b.y + b.height + 6] }[side]
    await page.evaluate(([n, [x, y]]) => {
      const dot = document.createElement('div')
      dot.textContent = n
      dot.style.cssText = `position:fixed;left:${x - 11}px;top:${y - 11}px;width:22px;height:22px;border-radius:50%;background:#c2185b;color:#fff;font:700 13px/22px Roboto,Arial,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff,0 1px 4px 2px #0006;z-index:99999`
      document.body.append(dot)
    }, [i + 1, at])
  }
}

async function addFilter(page, field, choose) {
  await button(page, 'Filter', true).click()
  await page.getByRole('dialog').getByRole('combobox', { name: 'Field' }).click()
  await page.getByRole('option', { name: field, exact: true }).click()
  await choose(page.getByRole('dialog', { name: 'Filter' }))
}

const openSettingsMenu = async ({ page, settle }) => { await settle(); await page.getByText('user@example.com').click(); await settle() }

export const shots = [
  // ---- Getting Started
  {
    name: 'web-record-page', path: '/processing/bookings/3000', size: { width: 1500, height: 800 },
    take: content(560, async ({ page, settle }) => {
      await page.getByLabel('Voyage').fill('043W')
      await page.evaluate(() => document.activeElement.blur())
      await settle()
      await numberParts(page, [
        [page.getByRole('tab', { name: 'General' }), 'top'], [button(page, 'Save', true), 'bottom'], [page.getByText('Unsaved changes'), 'right'],
        [button(page, 'Queues').last(), 'top'], [button(page, 'History'), 'left'], [button(page, 'Help', true), 'left'],
      ])
    }),
  },
  {
    name: 'web-search-results', path: '/dashboard',
    take: async ({ page, settle, clip }) => { await settle(); await page.getByPlaceholder('Search everything...').fill('alfalfa'); await settle(1000); await clip(520, 0, 760, 270) },
  },
  {
    name: 'web-dashboard', path: '/dashboard', size: { width: 1500, height: 900 },
    take: async ({ page, settle, file }) => {
      await settle(1200)
      const card = page.locator('.MuiCard-root', { hasText: 'Processing' }).first()
      await card.getByText('Departing', { exact: true }).first().hover().catch(() => {})
      await settle(300)
      await card.screenshot({ path: file })
    },
  },
  {
    name: 'web-menu-recent', path: '/outbound/sales-orders/1000', recent: true, size: { height: 760 },
    take: async ({ page, settle, clip }) => {
      await settle()
      for (const p of ['/processing/bookings/3000', '/cargo/4001', '/sku/500', '/dashboard']) { await page.goto(page.url().replace(/\/shipper\/.*/, `/shipper${p}`)); await settle() }
      await clip(0, 0, MENU, 630)
    },
  },
  { name: 'web-search-shortcut', path: '/documentation/invoices', take: async ({ page, settle, clip }) => { await settle(900); await page.mouse.move(700, 660); await clip(640, 0, 640, HEADER) } },
  {
    name: 'web-filter-add', path: '/documentation/invoices', size: { height: 720 },
    take: async ({ page, settle, clip }) => { await settle(900); await addFilter(page, 'Pro Forma', (d) => button(d, 'Yes').click()); await settle(); await clip(MENU, 70, 1024, 300) },
  },
  {
    name: 'web-filter-chips', path: '/documentation/invoices', size: { height: 720 },
    take: async ({ page, settle, clip }) => {
      await settle(900)
      await addFilter(page, 'Pro Forma', (d) => button(d, 'Yes').click()); await button(page, 'Apply').click()
      await addFilter(page, 'Amount', (d) => d.getByLabel('Min').fill('10000')); await button(page, 'Apply').click()
      await page.mouse.move(700, 700); await settle(); await clip(MENU, 70, 1024, 640)
    },
  },
  {
    name: 'web-manage-columns', path: '/documentation/invoices', size: { height: 720 },
    take: async ({ page, settle, clip }) => { await settle(900); await button(page, 'Manage columns').click(); await settle(); await clip(640, 70, 640, 640) },
  },
  { name: 'web-reset-settings-menu', path: '/documentation/invoices', size: { height: 720 }, take: async (t) => { await openSettingsMenu(t); await t.clip(880, 0, 400, 430) } },
  {
    name: 'web-reset-settings', path: '/documentation/invoices', size: { height: 720 },
    take: async (t) => { await openSettingsMenu(t); await t.page.getByText('Reset User Settings...').click(); await t.settle(); await t.clip(320, 150, 640, 420) },
  },

  // ---- Buying, selling and booking
  { name: 'sales-order-line', path: '/outbound/sales-orders/1000?tab=lines&line=2000', size: { height: 1000 }, take: dialog() },
  { name: 'sales-order-line-assignments', path: '/outbound/sales-orders/1000?tab=lines&line=2000', take: dialog(({ page }) => tab(page, /Assignments/)) },
  { name: 'purchase-line-variable-costs', path: '/inbound/purchase-contracts/1001?tab=lines&line=2010', take: dialog(({ page }) => tab(page, /Variable Costs/)) },
  { name: 'booking-fulfillment', path: '/processing/bookings/3000?tab=fulfillment', size: { width: 1600 }, take: content(500) },
  { name: 'booking-freight', path: '/processing/bookings/3000?tab=freight', size: { width: 1500 }, take: content(770) },

  // ---- Work, receiving and shipping
  { name: 'work-order-warnings', path: '/workorders/6101', size: { width: 1400, height: 900 }, take: content(400) },
  { name: 'work-order-scheduler', path: '/processing/scheduler', size: { width: 1500, height: 1000 }, take: content(775) },
  { name: 'cargo-inventory-inbound', path: '/cargo/4000?tab=inventory', size: { width: 1400 }, take: content(775) },
  { name: 'cargo-scale-ticket', path: '/cargo/4000?tab=scale', size: { width: 1400, height: 900 }, take: content(745) },
  {
    name: 'receive-inventory', path: '/inbound/receive', size: { width: 1400, height: 900 },
    take: content(745, async ({ page, settle }) => {
      await lookUp(page, 'To Location', 'Storage Barn 1')
      await page.getByLabel(/Tag, cargo, work order/).fill('1140039'); await page.keyboard.press('Enter'); await settle()
    }),
  },
  { name: 'cargo-inventory-outbound', path: '/cargo/4001?tab=inventory', size: { width: 1400, height: 700 }, take: content(585) },
  {
    name: 'ship-inventory', path: '/outbound/ship', size: { width: 1400, height: 1200 },
    take: content(905, async ({ page, settle }) => {
      await lookUp(page, /Work Order/, '261209012'); await settle()
      await lookUp(page, 'SKU', 'A123'); await settle(900)
      await cell(page, 1, 'TakeProcessed', 20); await settle()
      await button(page, 'Add to List').click(); await settle()
    }),
  },

  // ---- Invoices, documents and queues
  { name: 'booking-invoices', path: '/processing/bookings/3000?tab=invoices', size: { width: 1400 }, take: content(540) },
  { name: 'invoice-lines', path: '/documentation/invoices/5000?tab=lines', size: { width: 1400 }, take: content(535) },
  { name: 'booking-tasks', path: '/documentation/booking-documents/3000?tab=tasks', size: { width: 1640 }, take: content(615) },
  {
    name: 'booking-document', path: '/documentation/booking-documents/3000?tab=documents', size: { height: 860 },
    take: dialog(async ({ page, settle }) => {
      await button(page, 'Add Document').click(); await settle()
      await page.getByRole('option', { name: 'Bill of Lading Instructions' }).click(); await settle()
      await button(page, 'Fill Fields').click(); await settle()
    }),
  },
  { name: 'credit-memo-line', path: '/documentation/credit-memos/5001?tab=lines', size: { height: 1000 }, take: dialog(({ page }) => button(page, /^Edit/).first().click()) },
  { name: 'queues', path: '/outbound/queues', take: content(420) },
  {
    name: 'queue', path: '/outbound/queues/1', size: { width: 1400, height: 620 },
    take: content(612, async ({ page }) => { for (const n of [1, 2]) await page.getByRole('checkbox').nth(n).check(); await page.mouse.move(700, 590) }),
  },

  // ---- Inventory, history and setup
  { name: 'sku-ledger', path: '/sku/500?tab=ledger', size: { width: 1640, height: 1000 }, take: content(990) },
  {
    name: 'physical-inventory', path: '/inventory/physical-inventory', size: { width: 1640, height: 760 },
    take: content(755, async ({ page, settle }) => {
      await button(page, 'Apply').click(); await settle(900)
      await cell(page, 1, 'Quantity1', 118); await cell(page, 1, 'Memo', '2 broken bales'); await settle()
    }),
  },
  {
    name: 'move-inventory', path: '/inventory/move', size: { width: 1400, height: 1200 },
    take: content(1030, async ({ page, settle }) => {
      await lookUp(page, 'SKU', 'A789'); await settle(900)
      await lookUp(page, /To Location/, 'Storage Barn 1')
      await cell(page, 0, 'TakeRaw', 48); await button(page, 'All', true).nth(1).click(); await settle()
      await button(page, 'Add to List').click(); await settle()
    }),
  },
  {
    name: 'inspection-create-quote', path: '/lists/inspections/6500?tab=related', size: { width: 1400 },
    take: content(590, async ({ page }) => { for (const s of ['A123', 'A789']) await page.getByRole('checkbox', { name: `Select ${s} for quote` }).check() }),
  },
  { name: 'record-history', path: '/processing/bookings/3000', size: { height: 900 }, take: dialog(({ page }) => button(page, 'History').click()) },
  {
    name: 'email-attachments', path: '/processing/bookings/3000?tab=attachments', size: { height: 900 },
    take: dialog(async ({ page, settle }) => {
      await page.getByLabel('Select All').check(); await button(page, 'Email Attachments').click(); await settle()
      await page.getByRole('combobox', { name: 'To' }).fill('orders@example.com,'); await page.getByRole('combobox', { name: 'CC' }).fill('buyer@example.com,')
      await page.locator('[contenteditable="true"]').click()
      await page.keyboard.type('The documents for this booking are attached.')
    }),
  },
  { name: 'settings-email', path: '/admin/settings?tab=email', size: { height: 1300 }, take: content(862) },
  { name: 'settings-accounting', path: '/admin/settings?tab=accounting', size: { height: 1300 }, take: content(830) },

  // ---- Auto Work Orders
  { name: 'awo-purchase-tab', path: '/inbound/purchase-orders/1002?tab=auto', size: { width: 1400 }, take: content(540) },
  {
    name: 'awo-purchase-create', path: '/inbound/purchase-orders/1002?tab=lines&line=2020', size: { height: 900 },
    take: dialog(async ({ page, settle }) => {
      await button(page, 'Create Work Orders').click(); await settle(900)
      await page.getByRole('combobox', { name: /Auto Work Order/ }).click(); await page.getByRole('option', { name: /Load Flatbed/ }).click()
      await page.getByLabel('Planned Start').fill('2026-12-18T08:00'); await page.getByLabel('Number of Work Orders').fill('5'); await page.getByLabel('Quantity Each').fill('48')
    }),
  },
  { name: 'awo-inbound-create-cargo', path: '/inbound/work-orders', size: { width: 1640, height: 480 }, take: content(474) },
  { name: 'awo-inbound-cargo', path: '/cargo/4000?tab=workorders', size: { width: 1500 }, take: content(500) },
  { name: 'awo-sales-tab', path: '/outbound/sales-orders/1000?tab=auto', size: { width: 1500 }, take: content(515) },
  {
    name: 'awo-sales-create', path: '/outbound/sales-orders/1000?tab=lines&line=2000', size: { height: 900 },
    take: dialog(async ({ page, settle }) => {
      await button(page, 'Create Work Orders').click(); await settle(900)
      await page.getByRole('combobox', { name: /Movement Type/ }).click(); await page.getByRole('option', { name: 'Process' }).click()
      await page.getByRole('combobox', { name: /Auto Work Order/ }).click(); await page.getByRole('option', { name: /Hay Press/ }).click()
      await page.getByLabel('Planned Start').fill('2026-12-18T08:00'); await page.getByLabel('Number of Work Orders').fill('4')
    }),
  },
  {
    name: 'awo-sales-work-order-cargo', path: '/workorders/6103', size: { width: 1500, height: 1500 },
    take: async ({ page, settle, clip }) => {
      await settle(900); await lookUp(page, 'Cargo', 'ABCU1234560'); await settle()
      const b = await page.getByRole('combobox', { name: 'Cargo' }).boundingBox()
      await clip(MENU + 8, Math.max(64, b.y - 190), 1500 - MENU - 8, 270)
    },
  },
  { name: 'awo-outbound-cargo', path: '/cargo/4001?tab=workorders', size: { width: 1500 }, take: content(500) },
]
