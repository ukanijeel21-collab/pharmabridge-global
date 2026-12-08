export const privacyFeatures = [
  {
    icon: 'ShieldOff',
    title: 'Zero Third-Party Trackers',
    description: '100% tracker-free architecture. We do NOT run Google Analytics, Meta Pixel, Hotjar, or advertising tags that leak your institution’s procurement data.',
    badge: '0 Trackers'
  },
  {
    icon: 'Lock',
    title: 'Client-Side Encrypted RFQ',
    description: 'Your quote details and target volumes are encrypted directly in your browser before transmission, safeguarding sensitive institutional tender bids from eavesdropping.',
    badge: 'AES-256 / TLS 1.3'
  },
  {
    icon: 'EyeOff',
    title: 'Ephemeral Confidential Mode',
    description: 'Enable "Confidential Tender Mode" to prevent any permanent logging of your institutional pricing, volumes, or specifications. Sessions self-purge after export.',
    badge: 'Zero-Log Policy'
  },
  {
    icon: 'Key',
    title: 'PGP Public Key RFP Submissions',
    description: 'Ministries of Health, defense buyers, and hospital networks can submit high-value RFQs encrypted with our verified PGP key directly to our secure export desk.',
    badge: 'GPG / PGP Verified'
  },
  {
    icon: 'FileCheck2',
    title: 'GDPR & HIPAA Data Standards',
    description: 'Engineered in strict alignment with European GDPR (Art. 25 Data Protection by Design) and healthcare institutional confidentiality best practices.',
    badge: 'Regulatory Compliant'
  },
  {
    icon: 'DatabaseZap',
    title: 'No Data Brokering or Reselling',
    description: 'Your hospital network’s purchasing inquiries are strictly confidential trade secrets. We never sell, monetize, or profile buyer organizations.',
    badge: 'Guaranteed Trade Secret'
  }
];

export const publicPgpKeySample = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Version: OpenPGP.js v5.11.0
Comment: PharmaBridge Global Secure Export Desk <export@pharmabridgeglobal.com>

mQENBF/P0uYBCADZl8yD3Kx...PharmaBridge-Sovereign-Key...
-----END PGP PUBLIC KEY BLOCK-----`;
