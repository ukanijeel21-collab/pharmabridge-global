export const incoterms = [
  {
    code: 'FOB',
    name: 'Free On Board (Port of Origin)',
    tag: 'Most Popular for Ocean Freight',
    sellerCovers: 'Factory packaging, inland transit to Indian port (Nhava Sheva / Mundra), export customs clearance & terminal port handling charges.',
    buyerCovers: 'Ocean freight carriage, marine insurance, destination import duties, port customs clearance, and onward inland transport.',
    recommendedFor: 'Distributors and importers who maintain their own negotiated sea freight forwarder contracts.',
    modes: ['FCL / LCL Ocean Freight'],
    transitSea: '18 - 32 Days'
  },
  {
    code: 'CIF',
    name: 'Cost, Insurance & Freight (Named Destination Port)',
    tag: 'Institutional Buyer Recommended',
    sellerCovers: 'Export clearance, ocean freight carriage to buyer’s designated port, and Institute Cargo Clauses (A) all-risk marine insurance.',
    buyerCovers: 'Destination port discharge charges, import customs clearance, local taxes/VAT, and transport to final warehouse/hospital.',
    recommendedFor: 'Hospitals, health ministries, and buyers seeking predictable landed costs with marine protection.',
    modes: ['FCL / LCL Ocean Freight'],
    transitSea: '18 - 32 Days'
  },
  {
    code: 'DAP / DDP',
    name: 'Delivered At Place / Delivered Duty Paid',
    tag: 'Turnkey Port-to-Warehouse Delivery',
    sellerCovers: 'Sea freight plus inland road/rail transport from destination seaport directly to buyer’s warehouse/hospital dock.',
    buyerCovers: 'Unloading facilities at premises (DAP pays import duties upon arrival; DDP is all-inclusive).',
    recommendedFor: 'Private clinic networks, corporate healthcare chains, and buyers needing hassle-free procurement.',
    modes: ['Ocean Freight + Inland Haulage'],
    transitSea: '22 - 38 Days'
  },
  {
    code: 'EXW',
    name: 'Ex Works (Factory Gate)',
    tag: 'Direct Factory Collection',
    sellerCovers: 'Certified goods packaged and palletized ready for container loading at factory or central export warehouse in India.',
    buyerCovers: 'Export clearance, sea freight, insurance, all customs, transport, and international documentation logistics.',
    recommendedFor: 'Global multinational consolidators with established in-country freight forwarders.',
    modes: ['FCL / LCL Sea Freight'],
    transitSea: 'Buyer Managed'
  }
];

export const shippingModes = [
  {
    title: 'Full Container Load (20ft & 40ft High Cube FCL)',
    description: 'Dedicated dry sea containers with moisture-absorbing desiccants, fumigated pallets, and factory-sealed container security.',
    transit: '18 – 35 Days',
    idealFor: 'Large-volume orthopedic supports, surgical consumables, hospital linen, and institutional tenders.',
    icon: 'Ship'
  },
  {
    title: 'Less-than-Container Load (LCL Sea Consolidation)',
    description: 'Cost-effective shared container shipping for mixed-SKU palletized orders from Nhava Sheva (JNPT) & Mundra to global seaports.',
    transit: '20 – 38 Days',
    idealFor: 'Trial wholesale shipments, multi-category restocks, and regional medical distributors.',
    icon: 'Ship'
  },
  {
    title: 'Seaport-to-Inland Dry Port (ICD Rail/Road)',
    description: 'Through-container sea + rail/road delivery from coastal discharge ports directly to major inland Dry Ports (ICDs).',
    transit: '24 – 42 Days',
    idealFor: 'Landlocked buyers in East/Southern Africa, Central Asia, and inland distribution hubs.',
    icon: 'Ship'
  }
];

export const documentationPack = [
  { name: 'Commercial Invoice & Packing List', desc: 'Itemized batch details, gross/net weights, HS Codes, and manufacturer credentials.' },
  { name: 'Certificate of Analysis (COA)', desc: 'Batch-specific quality release report and inspection verification.' },
  { name: 'Certificate of Origin (COO)', desc: 'Chamber of Commerce legalized documentation or Preferential Trade Agreement COO.' },
  { name: 'Bill of Lading (B/L) & Sea Waybill', desc: 'Clean On Board international ocean transport title documentation issued by shipping line.' },
  { name: 'Free Sale Certificate (FSC) & COA', desc: 'Available from licensed Indian manufacturing partners for import & customs clearance on request.' },
  { name: 'Declaration of Conformity (DoC)', desc: 'Manufacturer CE declaration under EU MDR 2017/745 for all medical devices.' }
];
