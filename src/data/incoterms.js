export const incoterms = [
  {
    code: 'FOB',
    name: 'Free On Board (Port of Origin)',
    tag: 'Most Popular for Ocean Freight',
    sellerCovers: 'Factory packaging, inland transit to Indian port (Nhava Sheva / Mundra), export customs clearance & terminal port handling charges.',
    buyerCovers: 'Ocean / Air freight carriage, marine insurance, destination import duties, port customs clearance, and onward inland transport.',
    recommendedFor: 'Distributors and importers who maintain their own negotiated sea freight forwarder contracts.',
    modes: ['Ocean Freight', 'Air Cargo'],
    transitSea: '18 - 32 Days',
    transitAir: '3 - 6 Days'
  },
  {
    code: 'CIF',
    name: 'Cost, Insurance & Freight (Named Destination Port)',
    tag: 'Institutional Buyer Recommended',
    sellerCovers: 'Export clearance, ocean freight carriage to buyer’s designated port, and Institute Cargo Clauses (A) all-risk marine insurance.',
    buyerCovers: 'Destination port discharge charges, import customs clearance, local taxes/VAT, and transport to final warehouse/hospital.',
    recommendedFor: 'Hospitals, health ministries, and buyers seeking predictable landed costs with marine protection.',
    modes: ['Ocean Freight'],
    transitSea: '18 - 32 Days',
    transitAir: 'N/A'
  },
  {
    code: 'CIP',
    name: 'Carriage & Insurance Paid To (Named Airport / Terminal)',
    tag: 'Ideal for Urgent Air & Cold-Chain',
    sellerCovers: 'Packaging with temperature dataloggers, inland transit, export clearance, air freight, and maximum coverage Institute Cargo Clauses insurance.',
    buyerCovers: 'Destination airport customs clearance, import tariffs, and final cold-chain road delivery.',
    recommendedFor: 'Time-sensitive APIs, critical care formulations (2°C - 8°C), and emergency hospital tenders.',
    modes: ['Air Freight', 'Express Courier'],
    transitSea: 'N/A',
    transitAir: '3 - 5 Days'
  },
  {
    code: 'DAP / DDP',
    name: 'Delivered At Place / Delivered Duty Paid',
    tag: 'Turnkey Door-to-Door Delivery',
    sellerCovers: 'End-to-end transportation from manufacturing facility directly to buyer’s warehouse/hospital dock. (DDP includes customs duty & import clearance where permissible).',
    buyerCovers: 'Unloading facilities at premises (DAP pays import duties upon arrival; DDP is all-inclusive).',
    recommendedFor: 'Private clinic networks, corporate healthcare chains, and buyers needing hassle-free procurement.',
    modes: ['Multimodal Sea/Air + Road'],
    transitSea: '22 - 38 Days',
    transitAir: '5 - 8 Days'
  },
  {
    code: 'EXW',
    name: 'Ex Works (Factory Gate)',
    tag: 'Direct Factory Collection',
    sellerCovers: 'Certified goods packaged and palletized ready for collection at factory or central export warehouse in India.',
    buyerCovers: 'Export clearance, freight, insurance, all customs, transport, and international documentation logistics.',
    recommendedFor: 'Global multinational consolidators with established in-country logistics representatives.',
    modes: ['Any mode'],
    transitSea: 'Buyer Managed',
    transitAir: 'Buyer Managed'
  }
];

export const shippingModes = [
  {
    title: 'Temperature-Controlled Sea Freight (FCL / LCL)',
    description: 'Reefer and dry containers (20ft & 40ft High Cube) with continuous datalogging, calibrated desiccants, and fumigated timber pallets.',
    transit: '18 – 35 Days',
    idealFor: 'Bulk finished formulations, large-volume medical disposables, IV fluids, and multi-ton API consignments.',
    icon: 'Ship'
  },
  {
    title: 'Validated Cold-Chain Air Freight (IATA Compliant)',
    description: 'Temperature-monitored air cargo with dry ice, phase change materials (PCM), and real-time GPS/temperature IoT beacons (2°C–8°C / 15°C–25°C).',
    transit: '3 – 7 Days',
    idealFor: 'Urgent hospital tender consignments, emergency oncology therapeutics, biologicals, and sensitive APIs.',
    icon: 'Plane'
  },
  {
    title: 'Express Secure Courier (Dossiers & Small Parcels)',
    description: 'Tamper-evident diplomatic & courier pouches for commercial working standards, stability test samples, and original legalized document dossiers.',
    transit: '2 – 4 Days',
    idealFor: 'Registration dossiers, regulatory samples, analytical reference standards, and emergency replacement batches.',
    icon: 'Zap'
  }
];

export const documentationPack = [
  { name: 'Commercial Invoice & Packing List', desc: 'Itemized batch details, gross/net weights, HS Codes, and manufacturer credentials.' },
  { name: 'Certificate of Analysis (COA)', desc: 'Batch-specific analytical release report with release testing vs BP/USP/EP standards.' },
  { name: 'Certificate of Origin (COO)', desc: 'Chamber of Commerce legalized documentation or Preferential Trade Agreement COO.' },
  { name: 'Bill of Lading (B/L) / Airway Bill (AWB)', desc: 'Clean On Board international transport title documentation issued by shipping line/airline.' },
  { name: 'Free Sale Certificate (FSC / COPP)', desc: 'Issued by National Drug Regulatory Authority (CDSCO) validating free sale and cGMP status.' },
  { name: 'Declaration of Conformity (DoC)', desc: 'Manufacturer CE declaration under EU MDR 2017/745 for all medical devices.' }
];
