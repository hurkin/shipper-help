# How Shipper Works

Shipper follows product from the moment you agree to buy it until it is invoiced
and posted to accounting. Two pictures show how:

- [Where the work happens](how-shipper-works.md?id=where-the-work-happens): the places, devices, tags and
  paper around a yard.
- [How the records connect](how-shipper-works.md?id=how-the-records-connect): what Shipper keeps for each
  step, from agreement to accounting.

## Where the work happens

![[devices-and-paper-flow.png|Devices and paper flow: the truck scale, scale office, barns, main office and field, with the tags and documents printed for each]]

Everyone works in the same Shipper database, each from the app that suits where they
are: the **web app** in the main office, the **kiosk** at the scale, and
**ShipperXL Mobile** in the barns and the field. You don't need every device in the
picture. See [Hardware and Supplies](hardware.md) for what is optional.

### Follow a load through the yard

1. **The truck arrives at the truck scale.** The driver can weigh in at the kiosk, or
   from the cab with ShipperXL Mobile and the scale's PIN. The readerboards show when
   the scale is ready, and up to two cameras take a picture with each weight.
2. **The scale office records it.** The kiosk reads the weight straight from the scale
   head, so nobody copies it by hand. The normal printer prints the scale ticket and
   the inbound work order. The label printer prints the inventory tags, one per block.
3. **The product goes into a barn.** Crews scan the inventory tag on the block and the
   location tag on the barn or bay with ShipperXL Mobile. Shipper then knows what is
   where.
4. **The press barn presses it.** A block pressed ahead of time and blended with others
   loses its own tag but keeps its SKU, so the pressed product carries SKU tags.
5. **The container is loaded and leaves.** Crews scan what they load, take pictures of
   the cargo, and the truck leaves with its bill of lading.

The **main office** plans all of this in the web app and prints the paperwork and any
tags needed ahead of time. In **the field**, ShipperXL Mobile looks up SKUs, locations
and contacts, takes SKU pictures, and can control the truck scale remotely.

### The paper

| Document | Covers | Used to |
|---|---|---|
| **Scale ticket** | One truck's weights | Show the weights, for the driver and your records. |
| **Inbound work order** | One cargo, with its inventory tags | Receive a load. |
| **Direct load work order** | One cargo | Press or load product straight into its container. |
| **Backstock work order** | One shipment, with its SKU tags | Press product ahead, to load later. |
| **Bill of lading** | One outbound cargo | Send with the load. |

Work orders carry a barcode. Scan it at the kiosk or in ShipperXL Mobile instead of
typing the number. See [Barcodes](how-shipper-works.md?id=barcodes) for the others.

## How the records connect

Behind the devices is a chain of records. Most screens are one step in it. Once you
know the chain, you can tell what each screen expects and what it changes.

![[record-chain.svg|The chain of records: purchase and sales agreements and bookings, then cargo, work orders and inventory, then bills and invoices, then accounting]]

Read it top to bottom: **plan** what you will buy and sell, **do** the work, then
**settle** up. The numbers match the steps below.

### 1. Agreements say what you will buy and sell

- **Purchase contracts and orders** record what you buy. **Sales contracts, orders
  and quotes** record what you sell.
- Each line has an item, often a SKU, a quantity and a price.
- An order can be *drawn from* a contract. Anything fulfilled on the order also
  counts towards the contract.
- A quote becomes an order or contract with **Clone**.

### 2. Bookings reserve the transport

- A booking (also called a shipment) is a reservation with a carrier: vessel, ports
  and dates.
- Agreement lines are **assigned** to a booking to say what will travel on it.

### 3. Cargo is each physical load

- A cargo is one truck, container or railcar, inbound or outbound.
- It carries a scale ticket (weights), work orders, inventory rows and, when
  outbound, a contents list.
- Cargo on a booking is offered the booking's line items. Entering a fulfilled
  quantity on the cargo **fulfills** that line.

### 4. Work orders record the work

- A work order is one job: haul, press, load, inspect.
- It sits on a cargo, or on a booking when there is no cargo yet.
- Its cost comes from the cost list. Finished work orders can be billed with
  **Create Bills**.

### 5. Inventory is a ledger

- Every receipt, move, process and deduction is a row with a **date, location and
  SKU**. Balances are the sum of the rows.
- A row with no date or no location doesn't count yet. This is how printed tags
  wait to be received.
- Weights are worked out from the inbound scale ticket: net weight divided by the
  units received.

### 6. Invoices and bills settle up

- **Invoices** are created from a sales order or from a booking.
- **Bills** (what you owe suppliers and workers) are created one at a time or in
  bulk from finished work orders or from fulfillment.
- **Credit memos** reduce what a customer owes.

### 7. Completed, then Posted

- Setting a record's **Completed** date says your part is done.
- If accounting integration is set up, completed agreements, bookings and bills are
  sent to accounting. Each one is then given a **Posted** date.
- A posted record is read-only. Only an owner can change the Posted date.

## Ordered, assigned and fulfilled

Agreement lines track three quantities:

- **Ordered:** what the line is for.
- **Assigned:** how much is planned onto a booking (or a cargo or work order).
- **Fulfilled:** how much actually moved, recorded by a cargo, work order or scale
  ticket.

A sale is usually fulfilled in containers (1 per container). A purchase is usually
fulfilled in units, such as bales.

## The building blocks

Set these up before anything else. Every record in the chain points at them.

| Record | What it is |
|---|---|
| **Item** | Something you buy, sell or do. A *product* (raw or processed) or a *service* (trucking, pressing, commission). |
| **SKU** | One identifiable lot of a product item, such as one grower's stack. Inventory is always counted by SKU. |
| **Location** | A place inventory sits: a barn, a bay, a yard. Each belongs to a work zone. |
| **Work Zone / Work Center** | A work zone is an area, such as a valley. A work center is a place inside a zone where work is done, such as one press. |
| **Company / Contact** | Anyone you deal with: customers, suppliers, carriers, workers. |
| **Price List / Cost List** | What you charge (price) and what you pay (cost) per unit of an item. Shipper fills amounts from these. |

## Rules that apply everywhere

- **Every minute matters.** Inventory is ordered by date and time. If you record a
  shipment at 10:00 and its receipt at 11:00, the balance goes negative in between.
- **Dates are shown in your time zone.** Booking vessel dates (sail and arrive) are
  calendar days at the port and are never converted.
- **Saving keeps what you have.** Most records save even when they are incomplete,
  so you can come back later.
- **Numbers are issued when you save.** Blank numbers are filled from the number
  scheme, and an issued number is never reused.
- **Queues route the work.** New agreements, bills and bookings can start in a
  queue, and each team moves them along. See [Queues](queues.md).
- **Scheduled jobs react to events.** Completing or posting a record, posting a
  payment, or adding a record to a queue can send an email, run a report or update
  another system.
- **What you see depends on your role and your subscription.** A missing menu entry
  means your role doesn't include it, or your edition doesn't. Owners have every
  right, but only to what the edition includes. Read lets you look, Write lets you
  edit, and Delete lets you delete and do a few heavier actions.

## Barcodes

Shipper prints its own barcodes. The first two digits say what a barcode is, and
the last digit is a check digit.

| Starts with | Means |
|---|---|
| 10 | An inventory tag (followed by the tag number, then the cargo) |
| 11 | A cargo |
| 12 | A work order |
| 15 | A SKU |
| 22 | A location |

A scanner field accepts any of these. Shipper works out what was scanned.

## Related

[Getting Started](getting-started.md) · [Using ShipperXL Mobile](mobile-app.md) ·
[Using the Kiosk](kiosk.md) · [Traceability](traceability.md) ·
[Example Documents](example-documents.md)
