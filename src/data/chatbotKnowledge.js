/**
 * PharmaBridge Global — Aria Export Specialist Knowledge Base
 * Updated for Orthopedic Soft Goods, Surgical Consumables, Hospital Uniforms & Pocket Diagnostics.
 */

export const BOT_NAME = 'Aria';

export const QUICK_PROMPTS = [
  { label: '🩺 Which Products?', query: 'Which products do you sell?' },
  { label: '🌐 About Website', query: 'What is your website for?' },
  { label: '💳 Payment Terms', query: 'What are your payment terms?' },
  { label: '🧪 Sample Policy', query: 'Do you provide product samples?' },
  { label: '📦 MOQ & Mixing', query: 'What is the minimum order quantity (MOQ)?' },
  { label: '🛡️ Certifications', query: 'What certifications do you provide?' }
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
      'You can ask me about our Orthopedic Braces, Surgical Consumables, Hospital Uniforms, or Pocket Diagnostics (like Pulse Oximeters, BP Monitors, Syringes, or Knee Caps), plus MOQs, payment terms, and shipping!'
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
      'Great question! 😊 PharmaBridge Global is an international B2B medical supplies & healthcare equipment export portal based in India.\n\n' +
      '🏥 Who We Serve: Hospitals, clinics, surgical distributors, medical importers, and pharmacies across 45+ countries.\n' +
      '📦 What We Supply: Orthopedic Soft Goods (HSN 9021), Compact Surgical Consumables (HSN 9018/3005/4015), Hospital Uniforms & Linen (HSN 6211/6302), and Pocket Diagnostics & Rapid Test Kits (HSN 9018/3822).\n\n' +
      'You can browse our catalog, download our PDF brochure, or send a quotation request straight to our export desk! ✨'
  },
  {
    id: 'all_products',
    priority: 10,
    phrases: [
      'which medicine',
      'what medicine',
      'which product',
      'what product',
      'what products',
      'which products',
      'what do you sell',
      'product list',
      'kya bechte ho',
      'kon kon sa',
      'catalog',
      'brochure'
    ],
    keywords: ['products', 'product', 'items', 'supplies', 'portfolio', 'list', 'sell', 'supply', 'orthopedic', 'surgical', 'uniforms', 'diagnostics'],
    title: 'Our 4 Certified Medical Supply Divisions 🩺',
    reply:
      'We specialize in compact, high-demand B2B medical exports across 4 core categories 😊\n\n' +
      '1️⃣ Orthopedic Soft Goods (HSN 9021): Elastic Knee Caps, Hinged Knee Braces, LS Belts, Abdominal Belts, Cervical Collars, Posture Correctors, Arm Slings, Wrist/Thumb Splints, Ankle Binders.\n' +
      '2️⃣ Surgical Consumables (HSN 9018/3005/4015): Syringes, IV Cannulas, Infusion & Scalp Vein Sets, Gloves, Masks, Gauze Swabs, Crepe Bandages, Paper Tape, Foley Catheters & Surgical Blades.\n' +
      '3️⃣ Hospital Uniforms & Linen (HSN 6211/6302): OT Scrub Suits, Doctor Lab Coats, Nursing Uniforms, Patient Gowns, OT Surgical Drapes.\n' +
      '4️⃣ Pocket Diagnostics & Kits (HSN 9018/3822): Pulse Oximeters, Digital/IR Thermometers, BP Monitors, Rapid Test Kits, Vacutainer Tubes.\n\n' +
      'Here are a few popular items — or just type any product name to check its specs! 👇',
    featuredIds: ['ortho-ls-belt', 'cons-syringes', 'diag-pulse-oximeter']
  },
  {
    id: 'pricing_quote',
    priority: 8,
    phrases: ['how much', 'what price', 'best price', 'get quote', 'quotation', 'rate list', 'price list'],
    keywords: ['price', 'cost', 'rate', 'quote', 'quotation', 'rfq', 'pricing', 'budget'],
    title: 'How Commercial Pricing & Quotations Work 💰',
    reply:
      'Happy to help with pricing! 😊 Since we supply bulk B2B export orders, exact pricing depends on your order volume, packaging, Incoterm (FOB / CIF), and destination seaport.\n\n' +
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
      '🏦 Telegraphic Transfer (T/T): 30% advance upon Proforma Invoice confirmation, and 70% balance against scanned Bill of Lading (B/L) / Airway Bill copy.\n' +
      '📜 Letter of Credit (L/C): Confirmed Irrevocable L/C at sight from a prime international bank for institutional/tender orders.\n' +
      '🏭 Private Label / Custom Branding: 40% advance upon packaging/embroidery sign-off, and 60% prior to dispatch.\n' +
      '💱 Currencies Accepted: USD, EUR, GBP, and AED.'
  },
  {
    id: 'samples',
    priority: 9,
    phrases: ['product sample', 'free sample', 'testing sample', 'trial order'],
    keywords: ['sample', 'samples', 'trial', 'testing', 'test', 'evaluation'],
    title: 'Product Samples & Quality Evaluation 🧪',
    reply:
      'Yes, definitely! We completely understand how important it is to inspect product quality before placing a bulk order 😊\n\n' +
      '📦 Evaluation Samples: Available across orthopedic supports, surgical consumables, uniforms, and diagnostic devices.\n' +
      '💡 100% Adjustable Cost: Standard sample & air-courier charges apply upfront, and we credit 100% of that amount into your first commercial order!'
  },
  {
    id: 'certifications',
    priority: 8,
    phrases: ['quality certificate', 'ce marked', 'iso 13485'],
    keywords: ['certificate', 'certifications', 'iso', 'mdr', 'cdsco', 'ce', 'quality', 'hsn', 'sterile'],
    title: 'Quality Certifications & Export Standards 🛡️',
    reply:
      'Every product line meets strict international quality benchmarks 🌟\n\n' +
      '✅ Medical Devices & Consumables: ISO 13485:2016, CE MDR / CE IVD, EN 455, ISO 7886-1, and EO/Gamma Sterility Certificates.\n' +
      '✅ Orthopedic & Apparel: Zero-expiry flat-pack orthopedic goods (HSN 9021) and autoclave-safe hospital linen (HSN 6211/6302) with zero complex pharma registration barriers!'
  },
  {
    id: 'moq',
    priority: 8,
    phrases: ['minimum order', 'mixed container', 'minimum quantity'],
    keywords: ['moq', 'minimum', 'quantity', 'container', 'fcl', 'lcl', 'mix', 'mixed', 'carton'],
    title: 'Flexible MOQs & Mixed Cartons 📦',
    reply:
      'We keep our MOQs flexible so you can test and scale fast 😊\n\n' +
      '🦴 Orthopedic Soft Goods: 300–500 pcs per item (flat-pack).\n' +
      '🩹 Surgical Consumables: 10,000–50,000 pcs (compact master cartons).\n' +
      '👕 Hospital Uniforms: 250–500 pcs/sets.\n' +
      '🩺 Pocket Diagnostics: 100–300 units (devices) or 5,000 rapid tests.\n' +
      '🚢 Mixed Shipments: Yes! You can combine multiple categories into a single air or sea consignment.'
  },
  {
    id: 'shipping',
    priority: 8,
    phrases: ['delivery time', 'lead time', 'how long'],
    keywords: ['ship', 'shipping', 'delivery', 'lead', 'days', 'incoterm', 'fob', 'cif', 'dap', 'ddp', 'air', 'sea', 'freight', 'courier'],
    title: 'Global Shipping & Fast Dispatch ✈️🚢',
    reply:
      'Because our products are compact and flat-pack, shipping is fast and cost-effective 🌍\n\n' +
      '📋 Incoterms® 2020: FOB (Indian Port) and CIF (Destination Seaport) for LCL & 20ft/40ft FCL sea freight.\n' +
      '⏱️ Dispatch Time: 7–15 business days for standard stock; 25–40 days for custom private-label branding.'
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
      'Tap WhatsApp below for a quick chat, or click Request Quotation to send your formal PDF inquiry!'
  },
  {
    id: 'thanks',
    priority: 2,
    keywords: ['thank', 'thanks', 'thankyou', 'shukriya', 'ok', 'okay', 'great', 'nice', 'good', 'super', 'awesome'],
    title: 'Always Happy to Help! 😊',
    reply:
      'You’re most welcome! 🤝 It’s always a pleasure assisting you.\n\n' +
      'Whenever you’re ready for a price quotation PDF or want to chat on WhatsApp (+91 9213620741), just tap one of the buttons below!'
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

  const cleaned = raw.replace(/[^a-z0-9\s/-]/g, ' ').replace(/\s+/g, ' ').trim();
  const tokens = cleaned.split(' ').filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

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

  const meaningfulTokens = tokens.filter(
    (w) => w.length >= 3 && !['medicine', 'medicines', 'product', 'products', 'supply', 'supplies'].includes(w)
  );
  const matchedProducts =
    meaningfulTokens.length > 0
      ? productsList.filter((p) => {
          const name = p.name.toLowerCase();
          const sub = (p.subtitle || '').toLowerCase();
          const hsn = (p.hsnCode || '').toLowerCase();
          return meaningfulTokens.some((w) => name.includes(w) || sub.includes(w) || (hsn && hsn.includes(w)));
        })
      : [];

  if (matchedProducts.length > 0 && bestScore < 10) {
    const top = matchedProducts.slice(0, 3);
    return {
      title: `Great news! We have ${matchedProducts.length} matching item${matchedProducts.length > 1 ? 's' : ''} 🩺`,
      reply:
        'Here are the verified specifications from our export catalog 😊 You can add any of these straight into your quotation basket with one tap:',
      products: top,
      showActions: true
    };
  }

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

  return {
    title: 'I’d Love to Help You With That! 🤝',
    reply:
      'I’m Aria from PharmaBridge Global 😊 I can help with Orthopedic Supports, Surgical Consumables, Hospital Uniforms, Pocket Diagnostics, MOQs, payment terms, samples, and shipping.\n\n' +
      'For any special requirement, our export team is also ready right on WhatsApp (+91 9213620741) or via Quotation Request below!',
    products: [],
    showActions: true
  };
}
