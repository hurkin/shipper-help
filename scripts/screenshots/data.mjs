// The made-up company the screenshots show. Everything here is invented:
// never paste in real customers, people, prices or numbers.
//
// tables: rows behind orm/<Table>; keys: a table whose id isn't <Table>Id;
// views: answers for every other address, as [pattern, rows or function].

// The pictures are taken as if it were this moment (10:00 AM Pacific).
export const NOW = '2026-12-15T18:00:00Z'

const at = (day, hour = 16, min = 0) => `2026-${day}T${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}:00Z`
const audit = (created, user = 'SAMPLE', modified = created) => ({ CreatedUser: user, CreatedDate: created, ModifiedUser: user, ModifiedDate: modified })

export const SAMPLE_USER = 'Sample User'

export function makeSession(features) {
  return {
    SessionId: 'sample', SessionExpires: '2027-12-31T00:00:00Z', UserId: 1, UserEmail: 'user@example.com',
    UserName: SAMPLE_USER, UserAlias: 'SAMPLE', InstanceMnemonic: 'SAMPLE', InstanceName: 'Sample Company',
    ApplicationName: 'Shipper', ApplicationMnemonic: 'SHP', IsInstanceOwner: true, IsApplicationOwner: false,
    Features: features,
    Settings: [
      { Mnemonic: 'SVCURL', Setting1: 'http://reports.invalid/shipper.svc', Setting2: 'http://svc.invalid/api' },
      { Mnemonic: 'HELPURL', Setting1: 'http://help.invalid', Setting2: 'http://help.invalid/{mnemonic}' },
      { Mnemonic: 'MAPURL', Setting1: '', Setting2: 'http://maps.invalid/{0}' },
    ],
  }
}

// ---- Companies and people

const address = (id, line1, city, region, zip, country = 'USA') => ({
  PartyAddressId: id, Line1: line1, City: city, Region: region, PostalCode: zip, Country: country, IsActive: true,
  FormattedAddress: `${line1}\r\n${city}, ${region} ${zip}${country === 'USA' ? '' : `\r\n${country}`}`,
})
const person = (id, name, email) => ({ PartyId: id, Name: name, Email: email, PartyRelationType: 'Contact', IsActive: true })
const party = (id, name, cls, addr, contacts = [], more = {}) => ({
  PartyId: id, Name: name, PartyClass: cls, PartyClassId: cls === 'PERSON' ? 2 : 1, IsActive: true,
  PartyAddress: addr ? [addr] : [], PartyRelation: contacts,
  City: addr?.City, Region: addr?.Region, FormattedAddress: addr?.FormattedAddress, ...more,
})

const parties = [
  party(1, 'Sample Company', 'COMPANY', address(901, '100 Sample Road', 'Sampleton', 'WA', '98000'), [person(50, SAMPLE_USER, 'user@example.com'), person(51, 'Example Inspector', 'inspector@example.com')]),
  party(10, 'Example Farms', 'COMPANY', address(910, '12 Field Lane', 'Exampleville', 'WA', '98001'), [person(52, 'Example Grower', 'grower@example.com')]),
  party(11, 'Demo Valley Growers', 'COMPANY', address(911, '8 Pivot Road', 'Demo Valley', 'WA', '98002')),
  party(20, 'Example Dairy Co', 'COMPANY', address(920, '45 Dairy Road', 'Exampleville', 'ID', '83000'), [person(53, 'Dairy Buyer', 'buyer@example.com')]),
  party(21, 'Sample Feed Mill', 'COMPANY', address(921, '9 Mill Street', 'Sampleton', 'OR', '97000')),
  party(22, 'Sample Export Ltd', 'COMPANY', address(922, '1 Harbor Street', 'Port Example', '', '100-0001', 'Japan'), [person(54, 'Export Buyer', 'orders@example.com')]),
  party(30, 'Example Ocean Line', 'COMPANY', address(930, '2 Pier Road', 'Sample Port', 'WA', '98003')),
  party(31, 'Demo Trucking', 'COMPANY', address(931, '77 Truck Route', 'Sampleton', 'WA', '98000')),
  party(32, 'Example Forwarding', 'COMPANY', address(932, '5 Customs Way', 'Sample Port', 'WA', '98003')),
  party(50, SAMPLE_USER, 'PERSON', null, [], { Email: 'user@example.com' }),
  party(51, 'Example Inspector', 'PERSON', null, [], { Email: 'inspector@example.com' }),
  party(52, 'Example Grower', 'PERSON', null, [], { Email: 'grower@example.com' }),
]
const partyName = (id) => parties.find((p) => p.PartyId === id)?.Name ?? null

// ---- Units, places, items

const unitClasses = [
  { UnitClassId: 1, Mnemonic: 'COUNT', Description: 'Count' }, { UnitClassId: 2, Mnemonic: 'MASS', Description: 'Weight' },
  { UnitClassId: 3, Mnemonic: 'CURRENCY', Description: 'Currency' },
]
const unit = (id, code, name, cls, alt) => ({ UnitTypeId: id, ShortCode: code, Description: name, UnitClassId: cls, AlternateCode: alt ?? code, IsActive: true })
const units = [
  unit(1, 'EA', 'Each', 1), unit(2, 'CTR', 'Container', 1), unit(3, 'ST', 'Short Ton', 2, 'STN'), unit(4, 'MT', 'Metric Ton', 2, 'TNE'),
  unit(5, 'LB', 'Pound', 2, 'LBR'), unit(6, 'KG', 'Kilogram', 2, 'KGM'), unit(7, 'USD', 'US Dollar', 3), unit(8, 'JPY', 'Japanese Yen', 3),
]
const zones = [
  { WorkZoneId: 1, ShortCode: 'HOME', Description: 'Home Yard', IsActive: true, PartyId: 1 },
  { WorkZoneId: 2, ShortCode: 'PRESS', Description: 'Press Plant', IsActive: true, PartyId: 1 },
]
const centers = [
  { WorkCenterId: 1, WorkZoneId: 1, ShortCode: 'YARD', Description: 'Yard Crew', IsActive: true },
  { WorkCenterId: 2, WorkZoneId: 2, ShortCode: 'P1', Description: 'Press 1', IsActive: true },
  { WorkCenterId: 3, WorkZoneId: 2, ShortCode: 'P2', Description: 'Press 2', IsActive: true },
]
const movements = [
  { MovementTypeId: 1, Mnemonic: 'INBOUND', Description: 'Inbound', IsInbound: true, IsOutbound: false, IsActive: true },
  { MovementTypeId: 2, Mnemonic: 'OUTBOUND', Description: 'Outbound', IsInbound: false, IsOutbound: true, IsActive: true },
  { MovementTypeId: 3, Mnemonic: 'PROCESS', Description: 'Process', IsInbound: false, IsOutbound: false, IsActive: true },
  { MovementTypeId: 4, Mnemonic: 'DIRECT', Description: 'Outbound from Supplier', IsInbound: true, IsOutbound: true, IsActive: true },
]
const location = (id, code, name, zone) => ({ LocationId: id, ShortCode: code, Description: name, WorkZoneId: zone, PartyId: 1, IsActive: true })
const locations = [
  location(1, 'SB1', 'Storage Barn 1', 1), location(2, 'SB2', 'Storage Barn 2', 1), location(3, 'PB', 'Press Barn', 2), location(4, 'LOT', 'Main Lot', 1),
]
const containerClasses = [{ ContainerClassId: 1, Mnemonic: 'CONT', Description: 'Container', IsActive: true }, { ContainerClassId: 2, Mnemonic: 'TRUCK', Description: 'Truck', IsActive: true }]
const containerTypes = [
  { ContainerTypeId: 1, ShortCode: '40HC', Description: "40' High Cube", ContainerClassId: 1, IsActive: true },
  { ContainerTypeId: 2, ShortCode: 'FLAT', Description: 'Flatbed', ContainerClassId: 2, IsActive: true },
]

const item = (id, number, name, work = false) => ({
  ItemId: id, ItemNumber: number, Description: name, ShortDescription: name, ItemDescription: name, ItemShortDescription: name, Item: name,
  UnitClassId: work ? 1 : 2, Default_UnitTypeId: work ? 1 : 4, Purchased_UnitClassId: 2, Purchased_UnitTypeId: 3,
  IsActive: true, IsService: work, IsWork: work, Category: work ? 'Services' : 'Hay', CategoryId: work ? 2 : 1,
})
const items = [
  item(100, 'ALF34', '3x4 Alfalfa Bales'), item(101, 'TIM34', '3x4 Timothy Bales'),
  item(120, 'FLATBED', 'Load Flatbed', true), item(121, 'COMMISSION', 'Commission', true), item(122, 'PRESS', 'Hay Press', true),
  item(123, 'DRAY', 'Deliver Container to Port', true), item(124, 'FREIGHT', 'Ocean Freight', true), item(125, 'SWATH', 'Swathing and Baling', true),
]
const itemName = (id) => items.find((i) => i.ItemId === id)?.Description ?? ''
const sku = (id, code, itemId, supplier, desc) => ({
  ItemSKUId: id, ItemSkuId: id, SKU: code, Sku: code, ItemId: itemId, Item: itemName(itemId), ItemDescription: itemName(itemId), ItemNumber: items.find((i) => i.ItemId === itemId).ItemNumber,
  Supplier_PartyId: supplier, Supplier: partyName(supplier), PartyId: supplier, Description: desc, SkuDescription: desc, IsActive: true, GradeDescription: 'Premium',
  Quantity1_UnitTypeId: 1, Quantity2_UnitTypeId: 1, ...audit(at('06-20')),
})
const skus = [
  sku(500, 'A123', 100, 10, 'Field 4, first cutting'), sku(501, 'A789', 100, 11, 'Pivot 2, second cutting'), sku(502, 'T456', 101, 10, 'Field 9, first cutting'),
]
const skuOf = (id) => skus.find((s) => s.ItemSKUId === id)

// ---- Agreements

const agreementTypes = [
  [1, 'PORDER', 'Purchase Order'], [2, 'PCONTRACT', 'Purchase Contract'], [3, 'SORDER', 'Sales Order'], [4, 'SCONTRACT', 'Sales Contract'], [5, 'SQUOTE', 'Sales Quote'],
].map(([AgreementTypeId, Mnemonic, Description]) => ({ AgreementTypeId, Mnemonic, Description, IsActive: true }))
const typeOf = (m) => agreementTypes.find((t) => t.Mnemonic === m)
const terms = [
  { TermsId: 1, Description: 'Net 30', Mnemonic: 'NET30', DueDays: 30, IsActive: true }, { TermsId: 2, Description: 'Cash Against Documents', Mnemonic: 'CAD', DueDays: 0, IsActive: true },
]

const agreement = (id, type, number, buyer, seller, ordered, more = {}) => ({
  AgreementId: id, AgreementTypeId: typeOf(type).AgreementTypeId, AgreementTypeMnemonic: type, AgreementType: typeOf(type).Description, AgreementNumber: number,
  Buyer_PartyId: buyer, Seller_PartyId: seller, Buyer_PartyAddressId: 900 + buyer, Seller_PartyAddressId: 900 + seller,
  ShipTo_PartyId: type[0] === 'S' ? buyer : 1, ShipTo_PartyAddressId: type[0] === 'S' ? 900 + buyer : 901,
  BuyerContact_PartyId: buyer === 1 ? 50 : { 20: 53, 22: 54 }[buyer] ?? null, SellerContact_PartyId: seller === 1 ? 50 : { 10: 52 }[seller] ?? null,
  Buyer: partyName(buyer), Seller: partyName(seller), ShipTo: partyName(type[0] === 'S' ? buyer : 1),
  TermsId: 1, Terms: 'Net 30', Currency_UnitTypeId: 7, Ordered: ordered, Effective: ordered.slice(0, 10), Confirmed: ordered.slice(0, 10),
  Completed: null, Posted: null, IsFirm: true, Reference1: null, Reference2: null, ...audit(ordered), ...more,
})
const agreements = [
  agreement(1000, 'SORDER', '261204', 22, 1, at('12-02'), { Reference1: 'PO-7718', TermsId: 2, Terms: 'Cash Against Documents', RequestedDelivery: '2027-01-29' }),
  agreement(1001, 'PCONTRACT', '261050', 1, 10, at('06-15'), { Expires: '2027-05-31' }),
  agreement(1002, 'PORDER', '261112', 1, 10, at('11-30'), { PlannedDelivery: '2026-12-18' }),
  agreement(1003, 'SORDER', '261198', 20, 1, at('12-01'), { Reference1: 'D-4410' }),
  agreement(1004, 'SORDER', '261201', 21, 1, at('12-01', 22), { Reference1: 'FM-882' }),
  agreement(1005, 'SORDER', '261206', 20, 1, at('12-14', 23), { Reference1: 'D-4431' }),
]
const line = (id, agreementId, number, itemId, skuId, qty, unitId, price, perId, more = {}) => ({
  AgreementItemId: id, AgreementId: agreementId, LineNumber: number, ItemId: itemId, ItemSKUId: skuId, Quantity: qty, UnitTypeId: unitId, Price: price,
  Per_UnitTypeId: perId, EstimatedQuantity: null, GradeDescription: 'Premium', Reference1: null, Reference2: null, Reference3: null, ContainerTypeId: null,
  ContainerClassId: null, MaxCargoPounds: null, MaxCargoKilograms: null, Memo: null, Completed: null, ...audit(at('12-02')), ...more,
})
const lines = [
  line(2000, 1000, 1, 100, 500, 4, 2, 385, 4, { EstimatedQuantity: 104, ContainerTypeId: 1, ContainerClassId: 1, Reference1: 'JP-ALF-1', Reference3: '7718-1' }),
  line(2001, 1000, 2, 101, 502, 2, 2, 410, 4, { EstimatedQuantity: 52, ContainerTypeId: 1, ContainerClassId: 1, Reference1: 'JP-TIM-1', Reference3: '7718-2', GradeDescription: 'Supreme' }),
  line(2010, 1001, 1, 100, 500, 960, 1, 215, 3, { EstimatedQuantity: 610 }),
  line(2011, 1001, 2, 101, 502, 480, 1, 240, 3, { EstimatedQuantity: 290 }),
  line(2020, 1002, 1, 100, 500, 240, 1, 215, 3, { EstimatedQuantity: 152 }),
  line(2030, 1003, 1, 100, 501, 48, 1, 260, 3, { EstimatedQuantity: 30 }),
]
const priceComponents = [
  { PriceComponentId: 1, AgreementItemId: 2010, ItemId: 125, PartyId: 11, Price: 18, UnitTypeId: 3, Note: 'Custom harvest', IsAutoBilled: true, IsAutoInvoiced: false, ...audit(at('06-15')) },
  { PriceComponentId: 2, AgreementItemId: 2010, ItemId: 120, PartyId: 31, Price: 22.5, UnitTypeId: 3, Note: 'Field to barn', IsAutoBilled: true, IsAutoInvoiced: false, ...audit(at('06-15')) },
  { PriceComponentId: 3, AgreementItemId: 2010, ItemId: 121, PartyId: 32, Price: 3, UnitTypeId: 3, Note: null, IsAutoBilled: false, IsAutoInvoiced: false, ...audit(at('06-15')) },
]

// ---- Bookings and cargo

const ports = [
  { PortId: 1, Description: 'Sampleton', RegionCode: 'WA', CountryCode: 'US' }, { PortId: 2, Description: 'Sample Port', RegionCode: 'WA', CountryCode: 'US' },
  { PortId: 3, Description: 'Port Example', RegionCode: null, CountryCode: 'JP' },
]
const shipments = [
  { ShipmentId: 3000, ShipmentNumber: '567890123', PlannedDeparture: '2026-12-21', PlannedArrival: '2027-01-12', Shipper_PartyId: 1, Shipper_PartyAddressId: 901, Origin_PortId: 1, Destination_PortId: 3, Completed: null, Posted: null, ...audit(at('12-03')) },
]
const bookings = [
  { BookingId: 3100, ShipmentId: 3000, BookingNumber: '567890123', BookingClassId: 1, Booked: '2026-12-03', PlannedDeparture: '2026-12-23', PlannedArrival: '2027-01-09', CargoDue: '2026-12-21T23:00:00Z', DocumentsDue: '2026-12-18T20:00:00Z', Carrier_PartyId: 30, Forwarder_PartyId: 32, Forwarder_PartyAddressId: 932, Origin_PortId: 1, Destination_PortId: 3, FreightClassId: 1, ...audit(at('12-03')) },
]
const bookingSeas = [
  { BookingSeaId: 3200, BookingId: 3100, Empty_ReleaseNumber: 'R-20417', Quantity: 6, Vessel: 'Sample Voyager', Voyage: '042W', ContainerTypeId: 1, ContainerClassId: 1, Origin_PortId: 2, Destination_PortId: 3, EarliestReceiving: '2026-12-16T16:00:00Z', BillOfLadingNumber: 'EXOL20417', ITN: null },
]
const cargoRow = (id, number, type, more) => ({ CargoId: id, CargoNumber: number, ContainerTypeId: type, ContainerType: containerTypes[type - 1].Description, IsInbound: false, IsOutbound: false, ShipmentId: null, ScaleTicketId: null, Manifest: null, Memo: null, ...audit(at('12-14')), ...more })
const cargo = [
  cargoRow(4000, 'LOAD-1042', 2, { IsInbound: true, ScaleTicketId: 7000, Manifest: '1042', LocationId: 1, ActualReceived: at('12-15', 16, 40) }),
  cargoRow(4001, 'ABCU1234560', 1, { IsOutbound: true, ShipmentId: 3000, ScaleTicketId: 7001, ActualReceived: at('12-14', 17) }),
  cargoRow(4002, 'ABCU2468012', 1, { IsOutbound: true, ShipmentId: 3000, ScaleTicketId: 7002, ActualReceived: at('12-14', 18), ActualLoaded: at('12-14', 22, 10) }),
  cargoRow(4003, 'LOAD-1043', 2, { IsInbound: true, Manifest: '1043' }),
]
const cargoOf = (id) => cargo.find((c) => c.CargoId === id)
const containers = [
  { CargoContainerId: 1, CargoId: 4001, Seal: 'EX204871', TarePounds: 8600, TareKilograms: 3900, CuPlate: null },
  { CargoContainerId: 2, CargoId: 4002, Seal: 'EX204872', TarePounds: 8600, TareKilograms: 3900, CuPlate: null },
]
const ticket = (id, number, gross, tare, when, more = {}) => ({
  ScaleTicketId: id, ScaleID: 1, TicketNumber: number, Gross: gross, GrossWeighed: at(when, 16, 42), Tare: tare, TareWeighed: tare ? at(when, 17, 25) : null,
  Carrier_PartyId: 31, Contact_PartyId: 50, Carrier_AssetId: 800, Memo: 'Example Driver', Environment: null, Notes: null, IsDriverOn: false, ...audit(at(when)), ...more,
})
const tickets = [ticket(7000, '20418', 79840, 31260, '12-15'), ticket(7001, '20411', 88300, 34100, '12-14'), ticket(7002, '20412', 89120, 34020, '12-14')]

const assignments = [
  { AgreementItemAssignmentId: 1, AgreementItemId: 2000, ShipmentId: 3000, QuantityAssigned: 4, CargoId: null, WorkOrderId: null },
  { AgreementItemAssignmentId: 2, AgreementItemId: 2001, ShipmentId: 3000, QuantityAssigned: 2, CargoId: null, WorkOrderId: null },
  { AgreementItemAssignmentId: 3, AgreementItemId: 2000, CargoId: 4001, QuantityAssigned: 1, ShipmentId: null, WorkOrderId: null, WorkZoneId: 2, WorkCenterId: 2 },
  { AgreementItemAssignmentId: 4, AgreementItemId: 2020, CargoId: 4000, QuantityAssigned: 48, ShipmentId: null, WorkOrderId: null, WorkZoneId: 1, WorkCenterId: 1 },
  { AgreementItemAssignmentId: 5, AgreementItemId: 2000, CargoId: null, QuantityAssigned: 1, ShipmentId: null, WorkOrderId: 6103, WorkZoneId: 2, WorkCenterId: 2 },
]
const lineView = (id, more = {}) => {
  const l = lines.find((x) => x.AgreementItemId === id)
  const a = agreements.find((x) => x.AgreementId === l.AgreementId)
  const s = skuOf(l.ItemSKUId)
  return {
    AgreementItemId: id, AgreementId: a.AgreementId, AgreementNumber: a.AgreementNumber, AgreementType: a.AgreementType, AgreementTypeMnemonic: a.AgreementTypeMnemonic,
    LineNumber: l.LineNumber, SKU: s.SKU, ItemSKUId: s.ItemSKUId, Item: itemName(l.ItemId), ItemShortDescription: itemName(l.ItemId), ItemDescription: itemName(l.ItemId), Buyer: a.Buyer, Seller: a.Seller,
    LineQuantity: l.Quantity, UnitType: units[l.UnitTypeId - 1].ShortCode, PerUnitCode: units[l.Per_UnitTypeId - 1].ShortCode, Reference1: l.Reference1, ...more,
  }
}

// ---- Work orders

const order = (id, number, itemId, move, start, finish, center, qty, more = {}) => {
  const m = movements.find((x) => x.Description === move)
  const c = centers.find((x) => x.WorkCenterId === center)
  return {
    WorkOrderId: id, WorkOrderNumber: number, ItemId: itemId, Item: itemName(itemId), ItemNumber: items.find((i) => i.ItemId === itemId).ItemNumber, MovementType: move, MovementTypeId: m.MovementTypeId, IsInbound: m.IsInbound, IsOutbound: m.IsOutbound,
    PlannedStart: start, PlannedFinish: finish, ActualStart: null, ActualFinish: null, WorkZoneId: c.WorkZoneId, WorkCenterId: center,
    WorkZone: zones.find((z) => z.WorkZoneId === c.WorkZoneId).Description, WorkCenter: c.Description, Quantity: qty, UnitTypeId: 1, UnitType: 'EA', Party: null, PartyId: null, CargoId: null, CargoNumber: null,
    Memo: null, Rate: null, Sequence: null, Reference: null, SKUs: 'A123', ...audit(at('12-11')), ...more,
  }
}
const workOrders = [
  order(6100, '261209011', 122, 'Process', at('12-14', 15), at('12-14', 19), 2, 1, { Party: null, ActualStart: at('12-14', 15, 5), ActualFinish: at('12-14', 18, 50), IsFinished: true, Reference: 'ABCU2468012', SKUs: 'A123' }),
  order(6101, '261209012', 122, 'Process', at('12-14', 19), at('12-14', 23), 2, 1, { Reference: 'ABCU1234560', CargoId: 4001, CargoNumber: 'ABCU1234560', ShipmentId: 3000, ShipmentNumber: '567890123' }),
  order(6102, '261210004', 120, 'Inbound', at('12-15', 15), at('12-15', 17), 1, 48, { Party: 'Demo Trucking', PartyId: 31, ActualStart: at('12-15', 15, 10), IsStarted: true, Rate: 12.5, Reference: 'LOAD-1042', CargoId: 4000, CargoNumber: 'LOAD-1042' }),
  order(6109, '261210007', 121, 'Inbound', null, null, 1, 48, { Party: 'Example Forwarding', PartyId: 32, WorkCenterId: null, WorkCenter: null, Rate: 1.25, CargoId: 4000, CargoNumber: 'LOAD-1042' }),
  order(6110, '261214003', 123, 'Outbound', null, null, 1, 1, { Party: 'Demo Trucking', PartyId: 31, WorkCenterId: null, WorkCenter: null, Rate: 495, CargoId: 4001, CargoNumber: 'ABCU1234560' }),
  order(6103, '261210005', 122, 'Process', at('12-15', 17), at('12-15', 21), 2, 1, { Reference: '567890123', Memo: 'Blend with A789' }),
  order(6104, '261210006', 122, 'Process', at('12-15', 21), at('12-16', 1), 3, 1, { Reference: '567890123', SKUs: 'T456' }),
  order(6105, '261211001', 120, 'Inbound', at('12-16', 16), at('12-17', 0), 1, 48, { Party: 'Demo Trucking', PartyId: 31, Reference: '261112' }),
  order(6106, '261211002', 123, 'Outbound', at('12-16', 18), at('12-16', 22), 1, 1, { Party: 'Demo Trucking', PartyId: 31, Reference: 'ABCU2468012' }),
  order(6107, '261211003', 122, 'Process', at('12-16', 19), at('12-16', 23), 2, 1, { Reference: '567890123' }),
  order(6108, '261211004', 120, 'Inbound', at('12-17', 16), at('12-18', 0), 1, 48, { Party: 'Demo Trucking', PartyId: 31, Reference: '261112' }),
]
// Auto Work Orders: work orders kept as templates, and which agreement or line uses each.
const templateOrders = [
  order(6200, 'T1', 120, 'Inbound', null, null, 1, null, { PartyId: 31, Rate: 12.5, IsRateLocked: true, WorkCenterId: 1 }),
  order(6201, 'T2', 121, 'Inbound', null, null, 1, null, { PartyId: 32, Rate: 1.25, IsRateLocked: true, WorkCenterId: null }),
  order(6202, 'T3', 122, 'Process', null, null, 2, null),
  order(6203, 'T4', 123, 'Outbound', null, null, 1, null, { PartyId: 31, Rate: 495, IsRateLocked: true, WorkCenterId: null }),
]
const templates = [
  [1002, 6200, 1, false, [2020]], [1002, 6201, 2, false, [2020]], [1000, 6202, 1, true, [2000, 2001]], [1000, 6203, 2, true, [2000, 2001]],
].flatMap(([AgreementId, WorkOrderId, Sequence, IncludeOnBill, ids]) => [
  { AgreementId, AgreementItemId: null, WorkOrderId, Sequence, IncludeOnBill }, ...ids.map((AgreementItemId) => ({ AgreementId: null, AgreementItemId, WorkOrderId, Sequence, IncludeOnBill })),
]).map((r, i) => ({ AgreementItem_WorkOrder_TemplateId: i + 1, ...r }))

// ---- Invoices and credits

const billTypes = [[1, 'INVOICE', 'Invoice'], [2, 'BILL', 'Bill'], [3, 'CREDIT', 'Credit Memo'], [4, 'LC', 'Letter of Credit']].map(([BillTypeID, Mnemonic, Description]) => ({ BillTypeID, Mnemonic, Description }))
const block = (id) => `${partyName(id)}\r\n${parties.find((p) => p.PartyId === id).PartyAddress[0].FormattedAddress}`
const bill = (id, type, number, buyer, date, due, more = {}) => ({
  BillId: id, BillTypeID: type, BillNumber: number, Buyer_PartyId: buyer, Seller_PartyId: 1, ShipTo_PartyId: buyer, Buyer_PartyAddressId: 900 + buyer, Seller_PartyAddressId: 901, ShipTo_PartyAddressId: 900 + buyer,
  BuyerAddressBlock: block(buyer), SellerAddressBlock: block(1), ShipToAddressBlock: block(buyer), BillDate: date, Due: due, TermsId: 1, Currency_UnitTypeId: 7, Completed: null, Posted: null, Reference1: null, IsProForma: false, ...audit(`${date}T18:00:00Z`), ...more,
})
const bills = [
  bill(5000, 1, 'INV-10460', 22, '2026-12-15', '2026-12-15', { TermsId: 2, Reference1: 'PO-7718', ShipDate: '2026-12-23' }),
  bill(5001, 3, 'CM-1012', 22, '2026-12-11', '2026-12-11', { Reference1: 'INV-10431' }),
]
const billItem = (id, billId, n, itemId, description, qty, unitId, qty2, unit2, price, per, more = {}) => ({
  BillItemId: id, BillId: billId, LineNumber: n, ItemId: itemId, Description: description, Quantity: qty, UnitTypeId: unitId, Quantity2: qty2, Secondary_UnitTypeId: unit2, Price: price, Per_UnitTypeId: per, Memo: null, ...audit(at('12-15')), ...more,
})
const billItems = [
  billItem(5100, 5000, 1, 100, '3x4 Alfalfa Bales JP-ALF-1', 1, 2, 26.12, 4, 385, 4, { Item: 'ABCU1234560' }),
  billItem(5101, 5000, 2, 100, '3x4 Alfalfa Bales JP-ALF-1', 1, 2, 25.94, 4, 385, 4, { Item: 'ABCU2468012' }),
  billItem(5102, 5000, 3, 124, 'Ocean Freight', 2, 2, null, null, 1250, 2),
  billItem(5110, 5001, 1, null, 'Claim on INV-10431', 1, 2, null, null, 850, 2, { Reference1: 'ABCU7654323' }),
]
const billLines = {
  5000: [
    { BillItemId: 5100, ExtAmount: 10056.2, CargoId: 4001, CargoNumber: 'ABCU1234560', AgreementItemId: 2000, AgreementNumber: '261204', AgreementType: 'Sales Order', AgreementTypeMnemonic: 'SORDER', AgreementLineNumber: 1, AgreementLineSKU: 'A123', AgreementLineItem: '3x4 Alfalfa Bales' },
    { BillItemId: 5101, ExtAmount: 9986.9, CargoId: 4002, CargoNumber: 'ABCU2468012', AgreementItemId: 2000, AgreementNumber: '261204', AgreementType: 'Sales Order', AgreementTypeMnemonic: 'SORDER', AgreementLineNumber: 1, AgreementLineSKU: 'A123', AgreementLineItem: '3x4 Alfalfa Bales' },
    { BillItemId: 5102, ExtAmount: 2500 },
  ],
  5001: [{ BillItemId: 5110, ExtAmount: 850 }],
}
const customers = [21, 20, 11, 22, 10]
const billGrid = Array.from({ length: 23 }, (_, i) => {
  const c = customers[(i * 3 + (i >> 2)) % 5]
  const amount = Math.round((4200 + ((i * 7919) % 23000)) * 100) / 100
  const paid = i % 4 === 1 ? Math.round(amount / 2) : 0
  const day = new Date(Date.UTC(2026, 11, 14 - i))
  const ymd = (d) => d.toISOString().slice(0, 10)
  return {
    BillId: i + 1, BillNumber: `INV-${10460 - i}`, Buyer: partyName(c), ShipTo: partyName(c), Seller: 'Sample Company', BillDate: ymd(day), Due: ymd(new Date(day.getTime() + 30 * 864e5)),
    ExtAmount: amount, TotalPayments: paid, Balance: amount - paid, Currency: 'USD', Terms: ['Net 30', 'Net 15', 'Net 30', 'Cash Against Documents', 'Net 45'][(i * 3 + (i >> 2)) % 5], IsProForma: [1, 5, 9, 14, 20].includes(i), Reference1: `PO-${7700 + i * 3}`,
  }
})

// ---- Documentation

const documentTasks = [
  [1, 'Commercial Invoice', 1], [2, 'Packing List', 2], [3, 'Bill of Lading Instructions', 3], [4, 'Phytosanitary Certificate', null], [5, 'Certificate of Origin', 4],
].map(([DocumentTaskId, Description, DocumentTypeId]) => ({ DocumentTaskId, Description, DocumentTypeId, IsActive: true }))
const documentTypes = [[1, 'CI', 'Commercial Invoice'], [2, 'PL', 'Packing List'], [3, 'BLI', 'Bill of Lading Instructions'], [4, 'COO', 'Certificate of Origin']]
  .map(([DocumentTypeId, Mnemonic, Description]) => ({ DocumentTypeId, Mnemonic, Description, IsForBooking: true, IsActive: true }))
const task = (row, id, copies, originals, done, comments = null, lc = false) => ({
  RowId: row, DocumentTaskId: id, Task: documentTasks[id - 1].Description, DocumentTypeId: documentTasks[id - 1].DocumentTypeId, BuyerCopies: copies[0], SellerCopies: copies[1], ShipToCopies: 0, BankCopies: copies[2],
  OriginalsTo: originals, AlwaysIncludeLCNumber: lc, Comments: comments, CompletedBy: done ? 'SAMPLE' : null, CompletedDate: done, Inherited: true,
})
const documentation = {
  BookingId: 3100,
  Tasks: [
    task(1, 1, [2, 1, 1], 'B', at('12-14', 20, 15)), task(2, 2, [2, 1, 0], 'B', at('12-14', 20, 30)), task(3, 3, [1, 1, 0], null, null, 'Send before cut-off'),
    task(4, 4, [1, 1, 0], 'B', null, 'Inspector booked for Thursday'), task(5, 5, [1, 0, 1], 'K', null),
  ],
  Documents: [{ DocumentId: 8000, DocumentNumber: '567890123', DocumentTypeId: 1, DocumentType: 'Commercial Invoice', ...audit(at('12-14', 20)) }, { DocumentId: 8001, DocumentNumber: '567890123', DocumentTypeId: 2, DocumentType: 'Packing List', ...audit(at('12-14', 20)) }],
}
const instructionFields = [[1, 'Shipper'], [2, 'Consignee'], [3, 'Notify Party'], [4, 'Description of Goods']].map(([DocumentTypeFieldID, Description]) => ({ DocumentTypeFieldID, Description, Value: '', DefaultValue: '' }))

// ---- Inventory

const balance = (skuId, locId, raw, done, moved) => {
  const s = skuOf(skuId); const l = locations.find((x) => x.LocationId === locId)
  return { ItemSkuId: skuId, ItemSKUId: skuId, SKU: s.SKU, ItemDescription: s.ItemDescription, Item: s.Item, Supplier: s.Supplier, LocationId: locId, Location: l.ShortCode, LocationDescription: l.Description, RawQuantity: raw, ProcessedQuantity: done, LatestTransactionDateUTC: moved }
}
const balances = [
  balance(500, 1, 432, 0, at('12-15', 17)), balance(500, 3, 72, 22, at('12-14', 22)),
  balance(501, 2, 184, 0, at('12-09', 19)), balance(501, 4, 36, 0, at('12-11', 21)), balance(501, 3, 40, 18, at('12-12', 19)), balance(502, 1, 140, 0, at('12-10', 18)),
]
// An inventory tag: 10, the block's number, the cargo's id and a check digit.
const tagsIn = (cargoId, n, from = 1) => Array.from({ length: n }, (_, i) => {
  const digits = `10${String(from + i).padStart(2, '0')}${cargoId}`
  return digits + ([...digits].reduce((sum, d) => sum + Number(d), 0) % 10)
})
const ledger = [
  ['06-24', 'Inbound', 480, 0, 1, 'LOAD-0871', null, 'First cutting'], ['09-02', 'Move', -120, 0, 1, null, null, 'To press barn'], ['09-02', 'Move', 120, 0, 3, null, null, 'From storage'],
  ['11-18', 'Inbound', 96, 0, 1, 'LOAD-1017', null, null], ['12-03', 'Process', -48, 0, 3, null, '261202007', 'Pressed'], ['12-03', 'Process', 0, 44, 3, null, '261202007', 'Double compressed'],
  ['12-14', 'Outbound', -72, 0, 1, 'ABCU2468012', null, 'Loaded'], ['12-14', 'Outbound', 0, -22, 3, 'ABCU2468012', null, 'Loaded'], ['12-15', 'Inbound', 48, 0, 1, 'LOAD-1042', null, null],
].reduce((rows, [day, type, raw, done, loc, cargoNo, wo, note], i) => {
  const last = rows[rows.length - 1]
  const l = locations.find((x) => x.LocationId === loc)
  const r = {
    ItemInventoryId: 9000 + i, TransactionDateUTC: at(day, 16 + (i % 3), i * 5), TransactionType: type, Quantity1: raw, Quantity2: done, Quantity1Type: 'EA', Quantity2Type: 'EA',
    Quantity1RunningTotal: (last?.Quantity1RunningTotal ?? 0) + raw, Quantity2RunningTotal: (last?.Quantity2RunningTotal ?? 0) + done,
    Quantity1TotalPounds: raw * 1280, Quantity2TotalPounds: done * 1330, Location: l.ShortCode, LocationDescription: l.Description, CargoNumber: cargoNo, WorkOrderNumber: wo, Note: note,
    CargoId: cargo.find((c) => c.CargoNumber === cargoNo)?.CargoId ?? null, ...audit(at(day)),
  }
  r.Quantity1TotalPoundsRunningTotal = r.Quantity1RunningTotal * 1280
  r.Quantity2TotalPoundsRunningTotal = r.Quantity2RunningTotal * 1330
  return [...rows, r]
}, []).reverse()

const counts = [
  [500, 1, 456, 0, null], [500, 3, 120, 0, null], [501, 2, 184, 0, null], [501, 3, 40, 18, null], [502, 1, 140, 0, null],
].map(([skuId, loc, raw, done, memo], i) => {
  const b = balance(skuId, loc, raw, done)
  const l = locations.find((x) => x.LocationId === loc)
  return { ItemInventoryCountId: 9500 + i, ItemSKUId: skuId, SKU: b.SKU, ItemDescription: b.ItemDescription, ItemNumber: skuOf(skuId).ItemNumber, SkuDescription: skuOf(skuId).SkuDescription, Supplier: b.Supplier, LocationId: loc, LocationCode: l.ShortCode, Location: l.Description, WorkZone: zones[l.WorkZoneId - 1].Description, Quantity1: raw, Quantity1Type: 'EA', Quantity2: done, Quantity2Type: 'EA', Memo: memo, Checked: '2026-12-01T07:59:00Z', TotalRows: 5 }
})

// ---- Queues

const queue = (id, code, name, folder, order, more) => ({ QueueId: id, Mnemonic: code, Description: name, DisplayFolder: folder, SortOrder: order, IsActive: true, FilterAdd: null, FilterRemove: null, MaxHoursInQueue: null, IsAgreement: false, IsBill: false, IsBooking: false, IsShipment: false, ...more })
const queues = [
  queue(1, 'SNEW', 'New Sales Orders', 'Sales', 1, { IsAgreement: true, AgreementTypeId: 3, MaxHoursInQueue: 24, Next_QueueId: 2 }),
  queue(2, 'SAPPR', 'Approve Sales Orders', 'Sales', 2, { IsAgreement: true, AgreementTypeId: 3, MaxHoursInQueue: 48 }),
  queue(3, 'SBOOK', 'Needs a Booking', 'Sales', 3, { IsAgreement: true, AgreementTypeId: 3 }),
  queue(4, 'BNEW', 'New Bookings', 'Shipping', 1, { IsBooking: true, MaxHoursInQueue: 24 }),
  queue(5, 'BDOCS', 'Waiting for Documents', 'Shipping', 2, { IsBooking: true, MaxHoursInQueue: 72 }),
  queue(6, 'PNEW', 'New Purchase Orders', 'Purchasing', 1, { IsAgreement: true, AgreementTypeId: 1, MaxHoursInQueue: 24 }),
  queue(7, 'INEW', 'Invoices to Send', 'Invoices', 1, { IsBill: true, BillTypeID: 1, MaxHoursInQueue: 24 }),
]
const queueCounts = [['SNEW', 4, 2], ['SAPPR', 2, 0], ['SBOOK', 5, 0], ['BNEW', 3, 1], ['BDOCS', 6, 0], ['PNEW', 3, 0], ['INEW', 5, 1]].map(([Mnemonic, MemberCount, OverdueCount]) => ({ Mnemonic, MemberCount, OverdueCount }))
const queued = [[1003, at('12-11', 17)], [1004, at('12-11', 22)], [1000, at('12-14', 21)], [1005, at('12-14', 23)]]
  .map(([id, when], i) => ({ ...agreements.find((a) => a.AgreementId === id), QueueMemberId: 60 + i, QueueId: 1, ...audit(when) }))

// ---- Inspections, attachments, history

const inspections = [{ InspectionId: 6500, InspectionTypeId: 1, InspectionType: 'Customer', Inspector_PartyId: 20, Inspector: 'Example Dairy Co', Inspected: at('12-14', 21), ...audit(at('12-14')) }]
const inspectionTargets = [
  [500, null, 'Green, good leaf. Likes this one'], [501, null, 'Wants 2 loads a week'], [502, null, 'Too mature for the dairy'],
].map(([skuId, , Comment], i) => ({ InspectionTargetId: i + 1, ItemSKUId: skuId, SKU: skuOf(skuId).SKU, ItemId: skuOf(skuId).ItemId, Item: skuOf(skuId).ItemDescription, ItemNumber: skuOf(skuId).ItemNumber, CargoId: null, CargoNumber: null, Comment }))
const attachments = [['Packing List.pdf', 20], ['Commercial Invoice.pdf', 21], ['Phytosanitary Certificate.pdf', 22]].map(([Description, hour], i) => ({
  AttachmentId: i + 1, ShipmentId: 3000, Description, AttachmentURL: `http://files.invalid/${i + 1}.pdf`, Tags: null, ...audit(at('12-14', hour)),
}))

// ---- Dashboard

const metrics = Object.entries({
  WO_IN_OPEN: 14, WO_IN_COMPLETE: 22, PORDER_NOTFULFILLED: 9, PORDER_FULFILLED: 17, PCONTRACT_NOTFULFILLED: 5, PCONTRACT_FULFILLED: 3, CARGO_IN_RECEIVED: 6, CARGO_IN_INCOMPLETE: 4, CARGO_IN_FINISHED: 28,
  WO_PROC_OPEN: 11, WO_PROC_COMPLETE: 19, BOOKING_LOADING: 8, BOOKING_DEPARTING: 3, BOOKING_ARRIVING: 12, BOOKING_COMPLETED: 15, CARGO_PROC_RECEIVED: 2, CARGO_PROC_INCOMPLETE: 1, CARGO_PROC_FINISHED: 6,
  WO_OUT_OPEN: 7, WO_OUT_COMPLETE: 16, SORDER_NOTFULFILLED: 12, SORDER_FULFILLED: 21, SCONTRACT_NOTFULFILLED: 4, SCONTRACT_FULFILLED: 2, SQUOTE_NOTFULFILLED: 6, SQUOTE_FULFILLED: 5, CARGO_OUT_RECEIVED: 5, CARGO_OUT_INCOMPLETE: 9, CARGO_OUT_FINISHED: 31,
  BILL_OPEN: 13, BILL_COMPLETED: 18, BILL_PAID: 40, INVOICE_OPEN: 8, INVOICE_COMPLETED: 23, INVOICE_PAID: 52,
}).map(([Metric, Value]) => ({ Metric, Value }))
const histogram = ['CARGO_UNLOADED', 'CARGO_LOADED', 'AGR_IN_CREATED', 'AGR_IN_COMPLETED', 'AGR_OUT_CREATED', 'AGR_OUT_COMPLETED', 'WO_STARTED', 'WO_FINISHED', 'BILL_CREATED', 'BILL_COMPLETED', 'BOOKING_DEPARTURE', 'BOOKING_ARRIVAL', 'QUEUE_ADDED', 'QUEUE_WAITING']
  .flatMap((Series, s) => Array.from({ length: 60 }, (_, i) => {
    const day = new Date(Date.UTC(2026, 10, 16 + i))
    const weekend = [0, 6].includes(day.getUTCDay())
    return { Series, Day: day.toISOString().slice(0, 10), Value: weekend ? 0 : 2 + ((i * 7 + s * 5 + ((i * i) % 5)) % 8) }
  }))

const report = (Name, key, Mnemonic) => ({ Name, DisplayName: Name, Path: `/Reports/${Name}`, ReportSource: 'Standard', Mnemonic, Parameters: key ? [{ Name: key, Prompt: '' }] : [{ Name: 'IsGlobal', Prompt: '' }] })
const reports = [
  report('Sales Order', 'AgreementId', 'R001'), report('Purchase Contract', 'AgreementId', 'R002'), report('Booking Cargo', 'ShipmentId', 'R003'), report('Scale Ticket', 'CargoId', 'R004'), report('Invoice', 'BillId', 'R005'),
  report('Work Order', 'WorkOrderId', 'R006'), report('SKU Activity', 'ItemSKUId', 'R007'), report('Inspection', 'InspectionId', 'R008'), report('Alfalfa Inventory by Location', null, 'R009'), report('Commercial Invoice', 'DocumentId', 'R010'),
]

// ---- Everything the app can ask for

export const keys = { BillType: 'BillTypeID', Scale: 'ScaleID' }

export const tables = {
  Agreement: agreements, AgreementItem: lines, AgreementType: agreementTypes, AgreementItemAssignment: assignments, AgreementItemFulfillment: [], AgreementNote: [], PriceComponent: priceComponents,
  AgreementItem_WorkOrder_Template: templates, WorkOrder: [...workOrders, ...templateOrders], Terms: terms, Incoterm: [{ IncotermId: 1, Mnemonic: 'FOB', Description: 'Free On Board', IsActive: true }, { IncotermId: 2, Mnemonic: 'CIF', Description: 'Cost, Insurance and Freight', IsActive: true }],
  UnitType: units, UnitClass: unitClasses, UnitTypeConversion: [], WorkZone: zones, WorkCenter: centers, MovementType: movements, Location: locations, ContainerClass: containerClasses, ContainerType: containerTypes,
  Item: items, ItemSKU: skus, PartyClass: [{ PartyClassId: 1, Mnemonic: 'COMPANY', Description: 'Company' }, { PartyClassId: 2, Mnemonic: 'PERSON', Description: 'Person' }], Port: ports, PortTerminal: [],
  Shipment: shipments, Booking: bookings, BookingSea: bookingSeas, ShipmentNote: [], BookingClass: [{ BookingClassId: 1, Mnemonic: 'SEA', Description: 'Ocean Vessel' }, { BookingClassId: 2, Mnemonic: 'LAND', Description: 'Land' }], FreightClass: [{ FreightClassId: 1, Description: 'Dry', IsActive: true }],
  Cargo: cargo, CargoContainer: containers, CargoContents: [], ScaleTicket: tickets, Scale: [{ ScaleID: 1, Description: 'Main Scale', ServiceUrl: 'http://scale.invalid', IsActive: true, Scale_UnitTypeId: 5 }], Attachment: attachments, AttachmentTag: [], ItemInventory: [],
  Bill: bills, BillItem: billItems, BillType: billTypes, BillNote: [], Payment: [], PaymentMethod: [{ PaymentMethodId: 1, Description: 'Check' }, { PaymentMethodId: 2, Description: 'Wire' }],
  DocumentTask: documentTasks, DocumentType: documentTypes, Queue: queues, QueueMember: [], InspectionType: [{ InspectionTypeId: 1, Description: 'Customer', IsActive: true }, { InspectionTypeId: 2, Description: 'Quality', IsActive: true }],
  ItemInventoryCount: [{ ItemInventoryCountId: 9500, Checked: '2026-12-01T07:59:00' }], DBSetting: [], Category: [{ CategoryId: 1, Description: 'Hay' }, { CategoryId: 2, Description: 'Services' }], CarrierServiceContractRate: [],
}

const has = (text, ...values) => values.some((v) => String(v ?? '').toLowerCase().includes(String(text ?? '').replace(/[%"*]/g, '').toLowerCase()))
const search = (p) => Object.entries(p).find(([k]) => /^(search|sku|name|q|item)$/i.test(k))?.[1] ?? ''

export const views = [
  [/^Reports\/List\.ashx$/, { reports, errors: [] }],
  [/^ping$/, 'pong'],
  [/^config\/weight-unit$/, { WeightUnit: 'LBR' }],
  [/^config\/number\/WO(RK)?/i, [{ Number: '261215001' }]],
  [/^config\/number\//, [{ Number: '261215001' }]],
  [/instance\/settings$/, () => [
    ['MAILREADSV', 'outlook.office365.com', 'attachments@example.com', ''], ['MAILREADMB', ''], ['MAILSENDSV', 'smtp.office365.com', 'shipping@example.com', ''], ['MAILSENDSA', 'shipping@example.com'],
    ['AI_ITEM', 'Sample Item', 'Cost of Goods Sold', 'Sales'], ['ZB_ITEM', 'Customer Deposits', 'Sales', 'Cost of Goods Sold'], ['ZB_ORG', '', 'com'], ['CURRENCY', 'USD'], ['CO_ADDRESS', '901'],
  ].map(([Mnemonic, Setting1 = '', Setting2 = '', Setting3 = '']) => ({ Mnemonic, Setting1, Setting2, Setting3 }))],
  [/^user\/data\//, []],
  [/^me\/contact$/, { PartyId: 50, Name: SAMPLE_USER }],
  [/^me\/access$/, {}],
  [/^party$/, (_, p) => parties.filter((x) => x.PartyClass !== 'PERSON' && has(search(p), x.Name))],
  [/^party\/(\d+)$/, (m) => parties.filter((x) => x.PartyId === Number(m[1]))],
  [/^item$/, (_, p) => items.filter((x) => has(search(p), x.ItemNumber, x.Description))],
  [/^item\/(\d+)$/, (m) => items.filter((x) => x.ItemId === Number(m[1]))],
  [/^sku$/, (_, p) => skus.filter((x) => has(search(p), x.SKU))],
  [/^sku\/(\d+)$/, (m) => skus.filter((x) => x.ItemSKUId === Number(m[1]))],
  [/^sku\/(\d+)\/balance$/, (m, p) => (p.page > 1 ? [] : balances.filter((b) => b.ItemSKUId === Number(m[1]) && (!p.LocationId || b.LocationId === Number(p.LocationId))))],
  [/^sku\/(\d+)\/ledger$/, (m, p) => (p.page > 1 ? [] : ledger)],
  [/^sku\/\d+\/bom/, []],
  [/^location$/, (_, p) => locations.filter((x) => has(search(p), x.ShortCode, x.Description))],
  [/^location\/(\d+)\/balance$/, (m, p) => (p.page > 1 ? [] : balances.filter((b) => b.LocationId === Number(m[1])))],
  [/^barcode\/([^/]+)\/balance$/, (m) => [{ ...balance(500, 3, 1, 0, at('12-14')), Barcode: m[1] }]],
  [/^(cargo|workorder)\/(\d+)\/ledger$/, (m, p) => (p.page > 1 || !p.NotReceived ? [] : notReceived(m[1], Number(m[2])))],
  [/^cargo\/\d+\/validate$/, []],
  [/^asset/, [{ AssetId: 800, Description: 'Truck 12', LicenseNumber: 'SMP-012', AssetClass: 'Vehicle', Party: 'Demo Trucking' }]],
  [/^scale$/, [{ ScaleID: 1, Description: 'Main Scale', ServiceUrl: 'http://scale.invalid' }]],
  [/^scale\/\d+$/, [{ ScaleID: 1, Description: 'Main Scale', ServiceUrl: 'http://scale.invalid', UnitType: 'LB', UnitTypeId: 5, Scale_UnitTypeId: 5 }]],
  [/^scale\/\d+\/stats$/, []],
  [/^workorder\/search/, (_, p, db) => db.WorkOrder.filter((w) => w.WorkOrderId < 6200 || w.WorkOrderId > 6999).filter((w) => (search(p) ? has(search(p), w.WorkOrderNumber) : !w.ActualFinish && w.PlannedStart))
    .filter((w) => (!p.movementTypeId || String(w.MovementTypeId) === p.movementTypeId) && (p.IsInbound == null || w.IsInbound === /^(1|true)$/i.test(p.IsInbound)))],
  [/^search\/full$/, (_, p) => fullSearch.filter((r) => has(p.q, r.Description))],
  [/^search$/, (_, p) => {
    const loc = locations.filter((l) => l.ShortCode === p.search).map((l) => ({ LocationId: l.LocationId, LocationCode: l.ShortCode, Location: l.Description }))
    const wo = workOrders.filter((w) => w.WorkOrderNumber === p.search)
    const found = skus.filter((s) => s.SKU === p.search).map((s) => ({ ItemSKUId: s.ItemSKUId, SKU: s.SKU }))
    return [...wo, ...loc, ...found]
  }],
  [/^procedure\/report\/WorkOrderScheduler$/, workOrders.filter((w) => w.PlannedStart)],
  [/^procedure\/report\/BookingGrid$/, []],
  [/^procedure\/report\/BillGrid$/, billGrid],
  [/^procedure\/report\/BillLines$/, (_, p) => billLines[p.BillId] ?? []],
  [/^procedure\/report\/ShipmentFulfillment$/, (_, p, db) => db.AgreementItemAssignment.filter((a) => String(a.ShipmentId) === String(p.ShipmentId))
    .map((a) => lineView(a.AgreementItemId, { AgreementItemAssignmentId: a.AgreementItemAssignmentId, QuantityAssigned: a.QuantityAssigned, QuantityFulfilled: 0, CargoAssigned: a.AgreementItemId === 2000 ? 1 : 0, CargoFulfilled: a.AgreementItemId === 2000 ? 1 : 0, WorkZoneId: 2, WorkCenterId: a.AgreementItemId === 2000 ? 2 : 3 }))],
  [/^procedure\/report\/ShipmentCargo$/, () => [4001, 4002].map((id) => {
    const c = cargoOf(id); const t = tickets.find((x) => x.ScaleTicketId === c.ScaleTicketId)
    return { ...c, Seal: containers.find((x) => x.CargoId === id).Seal, TicketNumber: t.TicketNumber, NetWeight: t.Gross - t.Tare, ActualReceivedUTC: c.ActualReceived, ActualLoadedUTC: c.ActualLoaded, Processor: 'Sample Company' }
  })],
  [/^procedure\/report\/ShipmentInvoices$/, (_, p) => (p.ShipmentId ? [{ BillId: 5000, BillNumber: 'INV-10460', BillType: 'Invoice', BillTypeMnemonic: 'INVOICE', BillDate: '2026-12-15', Buyer: 'Sample Export Ltd', Amount: 22543.1, Seller: 'Sample Company' }] : [])],
  [/^procedure\/report\/AgreementGrid$/, (_, p) => (p.ParentAgreementId || p.BillId ? [] : agreements.filter((a) => !p.AgreementType || a.AgreementTypeMnemonic === p.AgreementType))],
  [/^procedure\/report\/AgreementItemFulfillment$/, (_, p) => (String(p.AgreementItemId) === '2000' ? [{ AgreementItemFulfillmentId: 1, CargoId: 4002, CargoNumber: 'ABCU2468012', ShipmentNumber: '567890123', ShipmentId: 3000, QuantityFulfilled: 1, UnitType: 'CTR' }] : [])],
  [/^procedure\/report\/InventoryCountGrid$/, counts],
  [/^procedure\/report\/CargoGrid$/, (_, p) => cargo.filter((c) => has(search(p), c.CargoNumber)).map((c) => ({ ...c, ShipmentNumber: c.ShipmentId ? '567890123' : null }))],
  [/^procedure\/report\/DashboardMetrics$/, metrics],
  [/^procedure\/report\/DashboardHistogram$/, histogram],
  [/^procedure\/report\/CargoShipment$/, [{ ShipmentId: 3000, ShipmentNumber: '567890123', BookingNumber: '567890123', Carrier: 'Example Ocean Line', BookingClassMnemonic: 'SEA' }]],
  [/^procedure\/report\/CargoFulfillment$/, (_, p, db) => db.AgreementItemAssignment.filter((a) => (p.CargoId ? String(a.CargoId) === p.CargoId : String(a.WorkOrderId) === p.WorkOrderId))
    .map((a) => lineView(a.AgreementItemId, { AgreementItemAssignmentId: a.AgreementItemAssignmentId, QuantityAssigned: a.QuantityAssigned, QuantityFulfilled: a.CargoId === 4000 ? 48 : 0, WorkZoneId: a.WorkZoneId ?? null, WorkCenterId: a.WorkCenterId ?? null }))],
  [/^procedure\/report\/CargoAgreementItemSearch$/, (_, p) => lines.map((l) => lineView(l.AgreementItemId)).filter((l) => has(p.Search, l.AgreementNumber, l.SKU) && (!p.Direction || (p.Direction === 'INBOUND') === (l.AgreementTypeMnemonic[0] === 'P')))],
  [/^procedure\/report\/CargoInventory$/, (_, p) => cargoInventory[p.CargoId] ?? []],
  [/^procedure\/report\/CargoWorkOrders$/, (_, p, db) => db.WorkOrder.filter((w) => String(w.CargoId) === p.CargoId).map((w) => ({ ...w, Worker: partyName(w.PartyId) }))],
  [/^procedure\/report\/PortSearch$/, (_, p) => (p.PortId ? ports.filter((x) => String(x.PortId) === p.PortId) : ports.filter((x) => has(p.Search, x.Description)))],
  [/^queues$/, queueCounts],
  [/^queue\/(\d+)\/(\w+)$/, (m) => (m[1] === '1' ? queued : [])],
  [/^shipments\/\d+\/documentation$/, documentation],
  [/\/documentation$/, { Tasks: [], Documents: [] }],
  [/\/letter-of-credit$/, null],
  [/^documents\/fill$/, {
    DocumentNumber: '567890123',
    Values: {
      1: 'SAMPLE COMPANY\n100 SAMPLE ROAD\nSAMPLETON, WA 98000', 2: 'SAMPLE EXPORT LTD\n1 HARBOR STREET\nPORT EXAMPLE, JAPAN', 3: 'SAME AS CONSIGNEE',
      4: "2 X 40' HIGH CUBE CONTAINERS\n3X4 ALFALFA BALES, PREMIUM\nSALES ORDER 261204",
    },
  }],
  [/^documents\/\d+$/, { Document: null, Fields: instructionFields }],
  [/^inspections\/\d+$/, { Inspection: inspections[0], Targets: inspectionTargets }],
  [/^characteristics\//, { Fields: [], Values: [] }],
  [/^email\/sender$/, { configured: true, from: 'shipping@example.com', replyTo: 'user@example.com' }],
  [/^price$|^cost$/, []],
  [/^history\//, () => history()],
]

// "Search everything": the records the search returns, whatever was typed.
const fullSearch = [
  { Mnemonic: 'I004', Id: 500, Description: 'A123 : 3x4 Alfalfa Bales : Example Farms' },
  { Mnemonic: 'I004', Id: 501, Description: 'A789 : 3x4 Alfalfa Bales : Demo Valley Growers' },
  { Mnemonic: 'I001', Id: 100, Description: 'ALF34 : 3x4 Alfalfa Bales' },
  { Mnemonic: 'A004', Id: 1000, Description: '261204 : Sample Export Ltd : 3x4 Alfalfa Bales' },
  { Mnemonic: 'A003', Id: 1001, Description: '261050 : Example Farms : 3x4 Alfalfa Bales' },
]

const inventoryRow = (id, when, skuId, loc, raw, done, note, barcode = null) => {
  const s = skuOf(skuId); const l = locations.find((x) => x.LocationId === loc)
  return { ItemInventoryId: id, TransactionDateUTC: when, Barcode: barcode, ItemSKUId: skuId, SKU: s.SKU, ItemDescription: s.ItemDescription, ItemShortDescription: s.ItemDescription, SkuDescription: s.SkuDescription, Quantity1: raw, Quantity2: done, LocationId: loc, Location: l.ShortCode, LocationDescription: l.Description, Note: note, WorkOrderNumber: null }
}
const cargoInventory = {
  4000: tagsIn(4000, 6).map((t, i) => inventoryRow(9100 + i, at('12-15', 17, 2), 500, 1, 8, null, null, t)),
  4001: [
    ...tagsIn(3998, 2, 11).map((t, i) => inventoryRow(9120 + i, at('12-15', 16, 20 + i * 3), 500, 3, -6, null, null, t)),
    inventoryRow(9130, at('12-15', 16, 35), 500, 3, null, -20, 'Loaded by count'),
  ],
}
function notReceived(kind, id) {
  return tagsIn(4003, 4).map((Barcode) => ({ Barcode, SKU: 'A123', ItemSKUId: 500, Description: '3x4 Alfalfa Bales', ItemDescription: '3x4 Alfalfa Bales', CargoNumber: 'LOAD-1043', CargoId: 4003, Quantity1: 12, Quantity2: null, kind, id }))
}

// A booking whose dates, vessel and documents changed after it was entered.
function history() {
  const kept = (table, key, base, versions) => versions.map(([ModifiedDate, ModifiedUser, change], i) => {
    Object.assign(base, change)
    return { table, key, historyId: i === versions.length - 1 ? null : i + 1, row: { ...base, CreatedUser: 'SAMPLE', CreatedDate: '2026-12-03T17:05:00Z', ModifiedUser, ModifiedDate } }
  })
  return {
    table: 'Shipment', maxVersions: 500, historyCounts: {}, lookups: { Booking: { Carrier_PartyId: { 30: 'Example Ocean Line', 33: 'Demo Container Line' } } },
    versions: [
      ...kept('Shipment', 3000, { ShipmentId: 3000, ShipmentNumber: '567890123', PlannedDeparture: '2026-12-16', PlannedArrival: '2027-01-07' }, [
        ['2026-12-03T17:05:00Z', 'SAMPLE', {}], ['2026-12-09T21:40:00Z', 'EXAMPLE', { PlannedDeparture: '2026-12-21', PlannedArrival: '2027-01-12' }],
      ]),
      ...kept('Booking', 3100, { BookingId: 3100, BookingNumber: '567890123', Carrier_PartyId: 33, PlannedDeparture: '2026-12-18', DocumentsDue: '2026-12-15T20:00:00' }, [
        ['2026-12-03T17:05:00Z', 'SAMPLE', {}], ['2026-12-04T18:12:00Z', 'SAMPLE', { Carrier_PartyId: 30 }], ['2026-12-09T21:40:01Z', 'EXAMPLE', { PlannedDeparture: '2026-12-23', DocumentsDue: '2026-12-18T20:00:00' }],
      ]),
      ...kept('BookingSea', 3200, { BookingSeaId: 3200, Vessel: 'Example Star', Voyage: '118E', Quantity: 4 }, [
        ['2026-12-03T17:05:00Z', 'SAMPLE', {}], ['2026-12-09T21:40:02Z', 'EXAMPLE', { Vessel: 'Sample Voyager', Voyage: '042W' }], ['2026-12-14T16:30:00Z', 'SAMPLE', { Quantity: 6 }],
      ]),
    ],
  }
}
