# Getting Started

## Before you start: items and SKUs

You need an item for every product and service involved in buying, processing,
shipping and selling, and a SKU for every lot of product you hold.

For example, a hay exporter might set up:

| Code | Kind | What it is |
|---|---|---|
| 3ALF | Product item (raw) | 3rd Cutting Alfalfa |
| ALFSLV | Product item (processed) | Compressed Alfalfa in Sleeve |
| PCOMM | Service item | Purchasing commission |
| BASIN2EBURG | Service item | Flatbed delivery from the Basin to Ellensburg |
| SLVPRESS | Service item | Press into sleeve |
| EBURG2SEA | Service item | Container delivery from Ellensburg to Seattle |
| A123 | SKU | Grower "A", stack 123 |

So SKU A123 is received via BASIN2EBURG, commissioned via PCOMM, pressed from 3ALF
into ALFSLV via SLVPRESS, and shipped via EBURG2SEA.

Things to know when setting these up:

- An item is either a product or a service, and that can't be changed after it is
  saved.
- A SKU belongs to one item and has one raw inventory unit (such as a 3x4 bale).
  If a lot comes in two unit types, use two SKUs.
- Once an item has SKUs, its unit classes are locked.

Read [How Shipper Works](how-shipper-works.md) for how these records connect.

## Basic functions

| Question | Where to go |
|---|---|
| What am I selling? | [Create a Sales Order](sales-orders.md) or a [Quick Sale](../context/A009.md) |
| Is there an ocean booking? | [Create a Booking](bookings.md) |
| What am I buying? | [Enter a Purchase Contract](purchase-contracts.md) |
| What work am I doing? | [Work Orders and the Scheduler](work-orders.md) |
| Receiving inventory? | [Receive Inventory](receive-inventory.md), [Inventory Basics](inventory-basics.md) and [Traceability](traceability.md). See [Using the Kiosk](kiosk.md) for self-service at the scale. |
| Moving inventory? | [Move Inventory](move-inventory.md) or [Move Inventory to Another SKU](move-to-another-sku.md) |
| Shipping inventory? | [Ship Cargo](ship-cargo.md) or [Move Cargo to Another Booking](move-cargo.md) |
| Wrapping up? | [Complete a Booking](complete-a-booking.md) |
| Sending an invoice? | [Create Invoices](create-invoices.md) |
| Sending documents? | [Prepare Documentation](documentation.md) |

## Getting around the web app

Sign in at [app.shipperxl.com](https://app.shipperxl.com). If you are asked to approve
the sign-in by email, or can't get in, see [Signing In and Passwords](signing-in.md).

Every record opens on a page laid out like this one:

![[web-record-page.png]]

1. **Tabs** hold the parts of the record. A number shows how many of something a tab
   has.
2. **Save** saves your edits on the page. A window you open from it, such as an
   order's line, has its own **Save**.
3. **Unsaved changes** shows while you have edits. Leaving the page, refreshing or
   signing out asks first.
4. **Actions** for the record: add it to a queue, clone it, print its reports or
   delete it.
5. **History** shows who changed the record and its lines, and what they changed. See
   [See Who Changed a Record](record-history.md).
6. **?** opens help for the screen.

Around the rest of the app:

- The menu is grouped by stage: **Inbound**, **Processing**, **Outbound**,
  **Inventory**, **Documentation** and **Lists**, with **Reports** and **Admin** at
  the bottom.
- The menu's **Recent** lists the last 15 records you opened, newest first. It
  follows you to other devices.

  ![[web-menu-recent.png|220]]

- **Search everything**, in the header, finds any record you can open by its
  number, name or reference: bookings, cargo, scale tickets, agreements, bills,
  parties, items, SKUs, work orders and carrier contracts. It also finds the queues
  you can see by name, and opens one on its section's Queues page. It starts after
  3 characters and lists each match's type and description. Choose one to open it.
  It is the web app's version of ShipperXL Desktop's F3 search. Press **Ctrl+K**
  (**Command+K** on a Mac) to go to it from anywhere on a screen, even while typing
  in a field. The shortcut does nothing while a dialog or menu is open.

  ![[web-search-results.png|600]]

- The **Dashboard** has a card for each menu section you can use (Inbound,
  Processing, Outbound and Documentation). Each card has a bar for each of the
  section's lists, such as Queues, Work Orders, Purchase Orders or Bookings, split
  by status, with each status's count beneath it. Click a part of the bar, or its
  count, to open the list on that status. Queue counts are those on the section's
  Queues page, and **Overdue** is part of **Queued now**. The chart above the bars
  covers the last 30 days (bookings also the next 30), and the buttons beside it
  switch between the section's charts.

  ![[web-dashboard.png|500]]

- A list's search box sits at the right of its filters.
- **+ Filter** narrows a list by any of its columns, including hidden ones. Choose a
  field and a value, then **Apply**.

  ![[web-filter-chips.png|700]]

  - Each filter shows as a chip. Click a chip to change it, or its **×** to remove it.
    A row must match every filter, as well as the search and the list's own buttons,
    such as **Open**. On a phone, they are all behind the **Filters** button.
  - The foot of the list says how many records it shows and which filters are on.
  - Most lists load a limited number of records, often 250, and filters cover only
    those. The list warns you when there may be more: use the search, dates or other
    buttons to reach the rest. Items, Assets, Inspections and Carrier Contracts
    filter up to 2,000 records.
  - **Excel** exports every record loaded, not only the filtered ones, with the
    hidden columns too.
  - Queues and Create Bills don't have **+ Filter**.
- A new tab or window, such as one a report opens, stays signed in when only one
  session is open in your other tabs. With two or more open (signed in to two
  databases, say), a link you open in a new tab (Ctrl+click, middle-click or
  **Open in new tab**) stays signed in as the tab it came from, and any other new
  tab offers **Continue as** each open session, above the sign-in form. Logging
  off signs out the other tabs on that session too.
- Lookups start searching after you type a few characters. If nothing matches and
  you can add records of that kind, the lookup offers to create one.
- Item lookups show the item number after the description, such as *Hay Press (PRESS)*.
- Grids remember their filters and search text until you close the browser tab or
  log off.
- A list fills the window and shows as many rows a page as fit, so only the grid
  scrolls. It fits them again when you resize the window. Choose a number in **Rows
  per page** at its foot and the list keeps that number until you close the browser
  tab or log off. Choose the number that fits to follow the window again.
- Lists of things that can be retired (items, SKUs, assets, companies, contacts,
  admin lists) show **Active**, **Inactive** or **All**.
- **Manage columns**, the button at the right end of every grid's header, lists the
  grid's columns. Tick one to show it, or clear it to hide it. Many grids have more
  columns than they show at first, and every list can show **Created**, **Created
  By**, **Modified** and **Modified By**. A column header's menu also has **Manage
  columns** and **Hide column**.

  ![[web-manage-columns.png|450]]

- Each grid remembers the columns you show and hide, and opens the same way every
  time, on every record and in every browser tab, until you change it again. Each grid keeps its own choice: hiding a column on the Bookings
  list doesn't hide it on a booking's tabs or on another list.
  - The choice is saved in this browser on this computer, not with your account.
    It lasts after you log off, close the browser or restart the computer, and ends
    when you use **Reset User Settings** or clear the browser's data for the site. A private window forgets
    it when it closes. Another browser or computer has its own choices.
  - It isn't kept per database or per user. Sign in to another database, or as
    someone else, in the same browser on the same computer, and its grids open with
    the columns chosen here. A column that grid doesn't have is ignored.
  - Only the columns you changed are remembered. A column you never touched
    follows Shipper, so a column added or shown in a later version appears the way
    that version shows it. To go back to the usual columns in every grid, use **Reset
    User Settings**. For one grid, show and hide its columns until they match.
- **Reset User Settings** puts every screen back to its original look. Click your
  email address at the top right, then **Reset User Settings...**.

  ![[web-reset-settings-menu.png|320]]

  - It resets your theme, menu and help panel, clears the saved grid columns in this
    browser (and tells your other devices' browsers to clear theirs the next time you
    open or return to Shipper on them), and clears the filters and searches in that
    browser tab. Your data and your **Recent** list are kept.
  - It asks first, because it can't be undone.
- A record's tabs end with **Documentation**, **Notes**, **Related** and
  **Attachments**, where it has them.
- The browser tab names the record or screen that is open, such as *Booking
  279447253*, so the browser's history lists the records you worked on.
- When a record can't be changed, its **Save** row says why, such as **Posted -
  read only**.
- **Pictures are public.** JPG and PNG attachments are stored where anyone with
  their link can see them, so documents and reports can show them. Other files are
  private.
- In ShipperXL Desktop, lists that rarely change (such as categories, commodities
  and container types) are cached. After changing one, press **F9** to reload it.

## Notes

Bookings, agreements, bills and companies have a **Notes** tab. Notes show on one
line in the grid. Click one to open the whole note, with who wrote it and when.
If you can edit the record, you can edit the note there too. With delete rights on
the record, you can delete it there. Notes are always public.

## Attachments

Most records have an **Attachments** tab for pictures and files. Images show as
thumbnails; other files open when clicked. Tick attachments (or **Select All**) and
click **Email Attachments** to email them from Shipper, or download them as an
Outlook draft. See [Email Attachments](email-attachments.md?id=email-attachments-from-a-record).

## Companies and contacts

[Companies and Contacts](../context/G008.md) holds everyone you deal with. A contact
(a person) can belong to several companies, and a company can have many addresses
and categories, such as customer, supplier and carrier.

- Changes to a company or contact show on everything you do from then on. They
  don't change documents already printed or sent.
- If a business changes its name, rename it rather than adding a new one. All its
  past records follow it.

## Save typing

- **Clone** on an agreement makes a new one, of any type, with its parties, terms
  and lines. For example, copy a purchase contract to a purchase order for one
  delivery against it. See [Sales Orders](../context/A004.md).
- **Clone** also copies an item, SKU, cost list, asset, inspection, booking or work
  order to start a new one.
- **Auto Work Orders** on a purchase or sales agreement create the same work
  orders, with the same rates and services, on every cargo its lines are assigned
  to. See [Work Orders and the Scheduler](work-orders.md).
- [Import Data](../context/G012.md), in ShipperXL Desktop, loads companies, items,
  bookings or cargo from a CSV file, such as one exported from QuickBooks.

## Next

New to ShipperXL? Work through the
[Implementation Checklist](implementation-checklist.md) and
[Set Up a New Database](new-database.md).
