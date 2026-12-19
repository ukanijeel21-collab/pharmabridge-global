export const certifications = [
  {
    id: 'iso-13485',
    title: 'ISO 13485:2016 + ISO 9001:2015',
    badge: 'Medical Device QMS Certified',
    description: 'Certified Quality Management System encompassing design controls, process validation, risk management, and rigorous supply-chain traceability for all medical devices and disposable consumables.',
    authority: 'TÜV Rheinland / BSI Audited Facilities',
    scope: 'Class I, IIa & IIb Medical Devices, Infusion, Needles & Disposables'
  },
  {
    id: 'who-gmp',
    title: 'WHO-GMP & cGMP Manufacturing',
    badge: 'Good Manufacturing Practice',
    description: 'Finished formulations and API synthesis lines certified under World Health Organization (WHO) Technical Report Series guidelines, ensuring consistent sterile batch production and strict sterility assurance.',
    authority: 'CDSCO & International PAI Inspections',
    scope: 'Sterile Injectables, Solid Orals, Dry Powders, Active Ingredients'
  },
  {
    id: 'ce-mdr',
    title: 'CE Marking (EU MDR 2017/745)',
    badge: 'European Conformity Validated',
    description: 'Compliant technical documentation files, clinical evaluation reports, and Declaration of Conformity with Notified Body assessments for uninterrupted distribution across the 27 EU member states.',
    authority: 'EU Notified Body Assessment',
    scope: 'Full Technical Dossier & European Authorized Representative (EC-REP)'
  },
  {
    id: 'us-fda',
    title: 'US FDA Establishment Registered',
    badge: 'FDA Device & Drug Facility',
    description: 'Export manufacturing establishments actively listed with the United States Food and Drug Administration with 510(k) premarket notification clearance pathways for medical disposables and DMF filings for APIs.',
    authority: 'US FDA Electronic Drug Registration & Listing System',
    scope: 'Facility FEIs, 510(k) Submissions & Drug Master Files (USDMF Type II)'
  },
  {
    id: 'gov-export',
    title: 'Govt. of India Statutory Export Registrations',
    badge: 'DGFT / CBIC / Pharmexcil Validated',
    description: 'Fully accredited with Directorate General of Foreign Trade (DGFT), Central Board of Indirect Taxes and Customs (CBIC), and Pharmaceuticals Export Promotion Council of India (PHARMEXCIL).',
    authority: 'Ministry of Commerce & Industry',
    scope: 'Statutory IEC, Authorized Economic Operator (AEO), GST & MSME'
  },
  {
    id: 'qc-release',
    title: 'Pre-Shipment Independent QC & Batch Testing',
    badge: '100% Pre-Dispatch Quality Release',
    description: 'Every consignment undergoes dimensional checks, endotoxin testing, visual particulate audits, sterility assurance sampling, and CoA parameter verification prior to container sealing and ocean freight dispatch.',
    authority: 'NABL Accredited Analytical Laboratories',
    scope: 'Sterility, Assay, Dissolution, Bioburden & Impurity Profiling'
  }
];

export const ctdModules = [
  { module: 'Module 1', name: 'Regional Administrative Information', status: 'Covered', desc: 'Application forms, proof of payment, GMP certificate, COPP/FSC, SPC, and packaging mockups.' },
  { module: 'Module 2', name: 'CTD Summaries & Overviews', status: 'Covered', desc: 'Quality Overall Summary (QOS), Clinical Overview, Non-clinical Overview, and expert statements.' },
  { module: 'Module 3', name: 'Quality (CMC)', status: 'Covered', desc: 'Drug substance & drug product manufacturing process, characterization, excipients, control of drug product, container closure system, and stability data.' },
  { module: 'Module 4', name: 'Non-Clinical Study Reports', status: 'Covered', desc: 'Pharmacology, pharmacokinetics, and toxicology assessment reports.' },
  { module: 'Module 5', name: 'Clinical Study Reports', status: 'Covered', desc: 'Bioequivalence (BE) study reports in healthy human volunteers vs innovator reference medicinal product.' }
];
