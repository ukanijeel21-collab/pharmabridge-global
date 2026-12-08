/**
 * PharmaBridge Global — Aria Export Specialist Knowledge Base
 * Trained for English, Hindi & Hinglish B2B buyer questions.
 */

export const BOT_NAME = 'Aria';

export const QUICK_PROMPTS = [
  { label: '💊 Which Medicines?', query: 'Which medicines and products do you sell?' },
  { label: '🌐 About Website', query: 'What is your website for?' },
  { label: '💳 Payment Terms', query: 'What are your payment terms?' },
  { label: '🧪 Sample Policy', query: 'Do you provide product samples?' },
  { label: '📦 MOQ & Mixing', query: 'What is the minimum order quantity (MOQ)?' },
  { label: '🛡️ Certifications', query: 'What certifications and dossiers do you provide?' }
];

export const KNOWLEDGE_TOPICS = [
  {
    id: 'greeting',
    priority: 1,
    phrases: ['good morning', 'good afternoon', 'good evening'],
    keywords: ['hi', 'hello', 'hey', 'namaste', 'hii', 'helo', 'hola'],
    title: 'Hi! I’m Aria 👋',
    reply:
      'Hi there! I’m Aria, your PharmaBridge Global Export Specialist 😊 How can I help you today?\n\n' +
      'You can ask me what we export, search any medicine or API (like Ceftriaxone, Cisplatin, or Nitrile Gloves), or check our MOQ, payment terms, samples, and shipping!'
  },
  {
    id: 'about_website',
    priority: 10,
    phrases: [
      'what is your website',
      'what is this website',
      'website for',
      'what do you do',
      'who are you',
      'about pharmabridge',
      'about company',
      'kya karte ho',
      'kis kaam ki',
      'ye website kya'
    ],
    keywords: ['website', 'purpose', 'company', 'about', 'pharmabridge', 'business', 'exporter'],
    title: 'Welcome to PharmaBridge Global 🌐',
    reply:
      'Great question! 😊 PharmaBridge Global is an international B2B pharmaceutical & hospital supply export portal based in India.\n\n' +
      '🏥 Who We Serve: Hospitals, clinics, pharmaceutical importers, distributors, and Ministries of Health across 45+ countries.\n' +
      '💊 What We Supply: WHO-GMP finished formulations, USDMF/CEP active pharmaceutical ingredients (APIs), CE-marked medical disposables, surgical devices, and private-label contract manufacturing.\n\n' +
      'You can browse our catalog, download our official PDF brochure, or send a formal quotation request straight to our export desk! ✨'
  },
  {
    id: 'all_medicines',
    priority: 10,
    phrases: [
      'which medicine',
      'what medicine',
      'which medicines',
      'what medicines',
      'what products',
      'which products',
      'what do you sell',
      'product list',
      'medicine list',
      'dawai',
      'dawaiya',
      'dawa',
      'catalog',
      'brochure'
    ],
    keywords: ['medicine', 'medicines', 'drugs', 'tablets', 'injections', 'products', 'portfolio', 'list', 'sell', 'supply'],
    title: 'Our Certified Medicines & Medical Supplies 💊',
    reply:
      'We supply a wide range of WHO-GMP & CE certified healthcare products across 7 main divisions 😊 Here is a quick overview:\n\n' +
      '1️⃣ Finished Formulations: Ceftriaxone 1g/2g, Meropenem 500mg/1g, Azithromycin 250/500mg, Pantoprazole 40mg, Amoxicillin + Clavulanate 625mg/1g.\n' +
      '2️⃣ API Solutions: Cisplatin, Carboplatin, Metformin HCl, Amoxicillin Trihydrate, Atorvastatin, Paracetamol DC 90%.\n' +
      '3️⃣ Hospital Disposables & Syringes: Nitrile & Latex Gloves, 3-Part Syringes, Insulin Syringes, Safety IV Cannulas, Infusion Sets, N95 Masks & Gowns.\n' +
      '4️⃣ Wound-Care & Surgical Devices: Sterile Gauze Swabs, Hydrocolloid Dressings, CVC Triple-Lumen Kits, Endotracheal Tubes.\n\n' +
      'Here are a few popular items — or just type any medicine name to check its specs! 👇',
    featuredIds: ['form-ceftriaxone', 'api-cisplatin', 'disp-nitrile-gloves']
  },
  {
    id: 'pricing_quote',
    priority: 8,
    phrases: ['how much', 'what price', 'best price', 'get quote', 'quotation', 'rate list', 'price list'],
    keywords: ['price', 'cost', 'rate', 'quote', 'quotation', 'rfq', 'pricing', 'budget'],
    title: 'How Commercial Pricing & Quotations Work 💰',
    reply:
      'Happy to help with pricing! 😊 Since we supply bulk B2B export orders, exact pricing depends on your order volume, packaging type, Incoterm (FOB/CIF/CIP/DAP), and destination port.\n\n' +
      'Simply add the products you need to your RFQ Basket (or click Request Quotation below) — our export desk sends an official Proforma Quotation PDF within 24 hours! 📄✨'
  },
  {
    id: 'payment',
    priority: 9,
    phrases: ['payment terms', 'how to pay', 'payment method'],
    keywords: ['payment', 'pay', 'lc', 'l/c', 'tt', 't/t', 'advance', 'credit', 'terms', 'bank', 'invoice', 'currency', 'usd', 'eur'],
    title: 'Flexible B2B Payment Terms 💳',
    reply:
      'Of course! We keep our payment process transparent and comfortable for our international partners 🤝 Here are our standard terms:\n\n' +
      '🏦 Telegraphic Transfer (T/T): 30% advance when confirming your Proforma Invoice, and the remaining 70% against the scanned Bill of Lading (B/L) or Airway Bill.\n' +
      '📜 Letter of Credit (L/C): Confirmed Irrevocable L/C at sight from a prime international bank for institutional & tender orders.\n' +
      '🏭 OEM / Private Label: 40% advance upon artwork sign-off, and 60% before dispatch.\n' +
      '💱 Currencies Accepted: USD, EUR, GBP, and AED.\n\n' +
      'Have a preferred payment structure in mind? Let us know and our commercial team will gladly discuss it with you! 😊'
  },
  {
    id: 'samples',
    priority: 9,
    phrases: ['product sample', 'free sample', 'testing sample', 'trial order'],
    keywords: ['sample', 'samples', 'trial', 'testing', 'test', 'evaluation'],
    title: 'Product Samples & Quality Evaluation 🧪',
    reply:
      'Yes, definitely! We completely understand how important it is to verify quality before placing a bulk order 😊\n\n' +
      '📦 Evaluation Samples: Available for qualified hospitals, importers, and distributors.\n' +
      '📄 Full Paperwork Included: Every sample comes with its Batch Certificate of Analysis (COA) and MSDS.\n' +
      '💡 100% Adjustable Cost: Standard sample & courier charges apply upfront, and we happily credit 100% of that amount into your first commercial order!'
  },
  {
    id: 'certifications',
    priority: 8,
    phrases: ['quality certificate', 'who gmp', 'ectd dossier'],
    keywords: ['certificate', 'certifications', 'who', 'gmp', 'iso', 'mdr', 'fda', 'coa', 'dossier', 'ectd', 'ctd', 'copp', 'fsc', 'quality'],
    title: 'Quality Certifications & Dossiers 🛡️',
    reply:
      'Quality and regulatory compliance are at the heart of everything we export 🌟 Here’s what backs every shipment:\n\n' +
      '✅ Certified Facilities: WHO-GMP, ISO 13485:2016 QMS, EU MDR 2017/745 (Class I, IIa & III), and USDMF / CEP.\n' +
      '📑 Ready Export Documents: Batch COA, Free Sale Certificate (FSC), COPP, Certificate of Origin, and Zone IVb Stability Data.\n' +
      '📂 Dossier Support: Complete CTD / ACTD / eCTD Modules 1–5 so your local Ministry of Health registration goes smoothly! 😊'
  },
  {
    id: 'moq',
    priority: 8,
    phrases: ['minimum order', 'mixed container', 'minimum quantity'],
    keywords: ['moq', 'minimum', 'quantity', 'container', 'fcl', 'lcl', 'mix', 'mixed'],
    title: 'Flexible MOQs & Mixed Containers 📦',
    reply:
      'We try to stay as flexible as possible so both growing distributors and large hospital chains can work with us comfortably! 😊\n\n' +
      '🧪 APIs: Starting from 500 g – 1 kg (for oncology APIs) up to 500–5,000 kg for bulk actives.\n' +
      '💉 Finished Formulations: 10,000–25,000 vials (injectables) or 50,000–200,000 tablets.\n' +
      '🧤 Medical Disposables: 15,000–100,000 pcs or 20ft/40ft container loads.\n' +
      '🚢 Mixed Consignments: Yes! You can easily mix multiple products into a single LCL or FCL shipment to save on freight.'
  },
  {
    id: 'shipping',
    priority: 8,
    phrases: ['delivery time', 'lead time', 'cold chain', 'how long'],
    keywords: ['ship', 'shipping', 'delivery', 'lead', 'days', 'incoterm', 'fob', 'cif', 'dap', 'ddp', 'cold', 'air', 'sea', 'freight'],
    title: 'Global Shipping & Cold-Chain Care ✈️🚢',
    reply:
      'We take full care of your cargo from our warehouse right to your port! 🌍\n\n' +
      '📋 Incoterms® 2020: EXW, FOB, CIF, CIP, DAP, and DDP — whichever suits your import setup best.\n' +
      '⏱️ Dispatch Time: Around 15–25 business days for ready stock, and 45–75 days for custom private-label orders.\n' +
      '❄️ Cold-Chain (2°C – 8°C): Temperature-sensitive products travel in validated thermal shippers with calibrated USB dataloggers via priority air freight.'
  },
  {
    id: 'private_label',
    priority: 8,
    phrases: ['private label', 'contract manufacturing', 'own brand'],
    keywords: ['oem', 'custom', 'brand', 'branding', 'packaging', 'contract', 'manufacturing'],
    title: 'Your Brand, Our Manufacturing (OEM) 🏭✨',
    reply:
      'Building your own pharma or medical brand? We’d love to partner with you on that! 🤝\n\n' +
      'We handle end-to-end Private Label & Contract Manufacturing — from custom packaging design and multilingual patient leaflets to Alu-Alu/blister/vial packing and GS1 2D serialization barcoding.'
  },
  {
    id: 'contact',
    priority: 8,
    phrases: ['contact details', 'phone number', 'talk to human', 'customer care'],
    keywords: ['contact', 'phone', 'number', 'whatsapp', 'call', 'email', 'mail', 'address', 'office', 'talk', 'human', 'person'],
    title: 'Let’s Connect Directly! 📲',
    reply:
      'Our export team is always happy to talk with you personally 😊\n\n' +
      '💬 WhatsApp / Call: +91 9213620741\n' +
      '📧 Official Email: ukanijeel21@gmail.com\n\n' +
      'Feel free to tap the WhatsApp button below for a quick chat, or click Request Quotation to send us your formal PDF inquiry!'
  },
  {
    id: 'thanks',
    priority: 2,
    keywords: ['thank', 'thanks', 'thankyou', 'shukriya', 'ok', 'okay', 'great', 'nice', 'good', 'super', 'awesome'],
    title: 'Always Happy to Help! 😊',
    reply:
      'You’re most welcome! 🤝 It’s always a pleasure assisting you.\n\n' +
      'If you’d like a formal price quotation PDF or want to speak directly with our export manager on WhatsApp (+91 9213620741), just tap one of the buttons below anytime!'
  }
];

const STOP_WORDS = new Set([
  'what', 'which', 'who', 'where', 'when', 'how', 'why', 'your', 'you', 'are', 'is', 'the',
  'for', 'this', 'that', 'with', 'from', 'have', 'has', 'can', 'could', 'would', 'will',
  'does', 'do', 'about', 'tell', 'give', 'show', 'need', 'want', 'and', 'hai', 'kya', 'kon',
  'kaun', 'kese', 'kaise', 'mujhe', 'chahiye', 'batao', 'please', 'pls', 'sir', 'mam'
]);

/**
 * Finds the best warm, verified answer from the Product Catalog or Knowledge Topics.
 */
export function findChatbotReply(userInput, productsList) {
  const raw = String(userInput || '').trim().toLowerCase();
  if (!raw) return null;

  // Clean punctuation for accurate matching
  const cleaned = raw.replace(/[^a-z0-9\s/-]/g, ' ').replace(/\s+/g, ' ').trim();
  const tokens = cleaned.split(' ').filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

  // 1. Check high-priority phrase / topic matches first (like "what is your website for?", "which medicine?")
  let bestTopic = null;
  let bestScore = 0;

  for (const topic of KNOWLEDGE_TOPICS) {
    let score = 0;
    if (topic.phrases) {
      for (const ph of topic.phrases) {
        if (cleaned.includes(ph)) {
          score += 10 + (topic.priority || 5);
        }
      }
    }
    for (const kw of topic.keywords) {
      if (tokens.includes(kw) || (kw.length > 4 && cleaned.includes(kw))) {
        score += (kw.length > 4 ? 3 : 2) + (topic.priority || 1) * 0.2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  // 2. Search specific products by name, CAS#, or therapeutic area
  const meaningfulTokens = tokens.filter((w) => w.length >= 3 && !['medicine', 'medicines', 'product', 'products', 'supply', 'supplies'].includes(w));
  const matchedProducts = meaningfulTokens.length > 0
    ? productsList.filter((p) => {
        const name = p.name.toLowerCase();
        const cas = (p.casNumber || '').toLowerCase();
        const area = (p.therapeuticArea || '').toLowerCase();
        return meaningfulTokens.some((w) => name.includes(w) || (cas && cas.includes(w)) || area.includes(w));
      })
    : [];

  // If user specifically asked for a product/molecule (and not about payment/website/samples)
  if (matchedProducts.length > 0 && bestScore < 10) {
    const top = matchedProducts.slice(0, 3);
    return {
      title: `Great news! We have ${matchedProducts.length} matching item${matchedProducts.length > 1 ? 's' : ''} 💊`,
      reply:
        'Here are the verified details from our export catalog 😊 You can add any of these straight into your quotation basket with one tap:',
      products: top,
      showActions: true
    };
  }

  // 3. Return best matched Knowledge Topic
  if (bestTopic && bestScore > 0) {
    const featuredProducts = bestTopic.featuredIds
      ? productsList.filter((p) => bestTopic.featuredIds.includes(p.id))
      : [];
    return {
      title: bestTopic.title,
      reply: bestTopic.reply,
      products: featuredProducts,
      showActions: bestTopic.id !== 'greeting'
    };
  }

  // 4. Warm Human Fallback (Never hallucinates)
  return {
    title: 'I’d Love to Help You With That! 🤝',
    reply:
      'I’m Aria from PharmaBridge Global 😊 I can tell you about what our website offers, our medicines & APIs, MOQs, payment terms, samples, certifications, and shipping.\n\n' +
      'For any special requirement, our senior export team is also ready to assist you right on WhatsApp (+91 9213620741) or via Quotation Request below!',
    products: [],
    showActions: true
  };
}
