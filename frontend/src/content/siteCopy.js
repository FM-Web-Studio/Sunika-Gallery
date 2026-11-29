const BRAND_FIELDS = [
  { key: 'brandName', label: 'Name in the header', type: 'text', default: 'Sunika' },
  { key: 'footerCta', label: 'Footer headline', type: 'text', default: 'Found a piece you cannot stop thinking about?' },
  { key: 'footerButton', label: 'Footer button', type: 'text', default: 'Ask about it' },
  { key: 'footerLine', label: 'Footer line', type: 'textarea', default: 'Original paintings, drawings and mixed pieces, each one made by hand.' },
  { key: 'portfolioUrl', label: 'Portfolio link address', type: 'text', default: 'https://sunika-studio.web.app' },
  { key: 'portfolioLabel', label: 'Portfolio link text', type: 'text', default: 'See my design portfolio' },
];

const GALLERY_FIELDS = [
  { key: 'heroCta', label: 'Hero button', type: 'text', default: 'View this piece' },
  { key: 'marquee', label: 'Wave ribbon: words, separate them with commas', type: 'text', default: 'Original paintings, Drawings, Mosaics, Made by hand, One of a kind, Sculpture and beadwork' },
  { key: 'heading', label: 'Introduction title', type: 'text', default: 'Original work by Sunika' },
  { key: 'intro', label: 'Introduction', type: 'textarea', default: 'Paintings, drawings and mixed pieces, each one made by hand and waiting for the right wall. Take your time, leave a heart on the ones you love, and ask about any piece that speaks to you.' },
  { key: 'stats', label: 'Count line, {total} and {available} fill in', type: 'text', default: '{total} works in the collection, {available} available now' },
  { key: 'playTitle', label: 'Paint play: title', type: 'text', default: 'Throw some paint' },
  { key: 'playIntro', label: 'Paint play: introduction', type: 'textarea', default: 'Every painting starts with a little mess. Pick a colour, click or tap the canvas, and see what you make.' },
  { key: 'playHint', label: 'Paint play: hint on the canvas', type: 'text', default: 'Click or tap to throw paint' },
  { key: 'playClear', label: 'Paint play: clear button', type: 'text', default: 'Clean the canvas' },
  { key: 'collectionHeading', label: 'Collection title', type: 'text', default: 'The collection' },
  { key: 'empty', label: 'When a filter shows nothing', type: 'text', default: 'Nothing matches that filter right now. Try another one.' },
  { key: 'error', label: 'When the gallery cannot load', type: 'text', default: 'The gallery could not load. Check your connection and refresh the page.' },
];

const VIEWER_FIELDS = [
  { key: 'enquire', label: 'Ask button', type: 'text', default: 'Ask about this piece' },
  { key: 'soldNote', label: 'Note on sold pieces', type: 'textarea', default: 'This piece has found a home. Ask about something similar or a commission of your own.' },
  { key: 'rateLabel', label: 'Rating prompt', type: 'text', default: 'How does it make you feel?' },
  { key: 'policyNote', label: 'Policy note', type: 'text', default: 'Every piece is an original, and a sale is only agreed in writing.' },
  { key: 'policyLink', label: 'Policy link', type: 'text', default: 'Read the sales policy' },
  { key: 'votesNote', label: 'Note under the rating (the privacy link follows it)', type: 'text', default: 'Hearts and ratings are anonymous. The first one gives this browser a random ID, nothing more.' },
];

const CONTACT_FIELDS = [
  { key: 'heading', label: 'Page title', type: 'text', default: "Let's talk about art" },
  { key: 'intro', label: 'Introduction', type: 'textarea', default: 'Ask about a piece on the wall, a commission, or anything else. Every message comes straight to me.' },
  { key: 'formHeading', label: 'Form title', type: 'text', default: 'Send a message' },
  { key: 'detailsHeading', label: 'Details title', type: 'text', default: 'Other ways to reach me' },
  { key: 'pieceMessage', label: 'Prefilled message, {title} fills in', type: 'textarea', default: 'Hi Sunika, I would love to know more about "{title}".' },
  { key: 'sent', label: 'After sending', type: 'text', default: 'Thank you, your message is on its way.' },
  { key: 'privacyNote', label: 'Privacy note under the form (the policy link follows it)', type: 'text', default: 'I use what you send only to reply, and it is deleted after 12 months.' },
];

const POLICY_FIELDS = [
  { key: 'heading', label: 'Page title', type: 'text', default: 'Sales policy' },
  { key: 'intro', label: 'Introduction', type: 'textarea', default: 'Every piece in this gallery is an original, made by hand. Please read this before you buy, so we both know what to expect.' },
  { key: 'finalTitle', label: 'Change of mind: title', type: 'text', default: 'No refunds for change of mind' },
  { key: 'finalBody', label: 'Change of mind: text', type: 'textarea', default: 'Every artwork is one of a kind, so I do not give refunds, returns or exchanges if you change your mind. The only exceptions are the ones the law requires: if we agree the sale by email or message, you may cancel within 7 days after the piece arrives, and if a piece arrives damaged or is not what was described, it will be put right. The terms of use explain both.' },
  { key: 'rightsTitle', label: 'Damage: title', type: 'text', default: 'If something is wrong' },
  { key: 'rightsBody', label: 'Damage: text', type: 'textarea', default: 'If a piece arrives damaged or is not what was described, contact me as soon as possible with photos and we will find a fair solution. This policy does not affect your rights under the Consumer Protection Act.' },
  { key: 'coloursTitle', label: 'Colours: title', type: 'text', default: 'Colours on screen' },
  { key: 'coloursBody', label: 'Colours: text', type: 'textarea', default: 'Photos are taken as accurately as possible, but colours can look slightly different on every screen. Ask for extra photos or a viewing before you buy if colour matters to you.' },
  { key: 'deliveryTitle', label: 'Delivery: title', type: 'text', default: 'Collection and delivery' },
  { key: 'deliveryBody', label: 'Delivery: text', type: 'textarea', default: 'Collection or delivery is arranged with you before payment. Any delivery cost is quoted upfront and paid by the buyer.' },
  { key: 'commissionsTitle', label: 'Commissions: title', type: 'text', default: 'Commissions' },
  { key: 'commissionsBody', label: 'Commissions: text', type: 'textarea', default: 'Commissions start once the agreed deposit is paid. Because the work is made just for you, the deposit is not refundable once I have started, to the extent the law allows.' },
  { key: 'copyrightTitle', label: 'Copyright: title', type: 'text', default: 'Copyright' },
  { key: 'copyrightBody', label: 'Copyright: text', type: 'textarea', default: 'Buying an artwork gives you the artwork itself, not the right to reproduce it. Prints, copies and commercial use need my written permission.' },
  { key: 'questions', label: 'Closing line', type: 'text', default: 'Questions about any of this? Ask me before you buy.' },
];

const NOT_FOUND_FIELDS = [
  { key: 'heading', label: 'Title', type: 'text', default: 'This wall is empty' },
  { key: 'body', label: 'Text', type: 'textarea', default: 'The page you followed does not exist. The gallery is right where you left it.' },
  { key: 'cta', label: 'Button', type: 'text', default: 'Back to the gallery' },
];

export const COPY_SCHEMA = [
  { key: 'brand', label: 'Header and footer', fields: BRAND_FIELDS },
  { key: 'gallery', label: 'Gallery', fields: GALLERY_FIELDS },
  { key: 'viewer', label: 'Artwork view', fields: VIEWER_FIELDS },
  { key: 'contactPage', label: 'Contact', fields: CONTACT_FIELDS },
  { key: 'policy', label: 'Sales policy', fields: POLICY_FIELDS },
  { key: 'notFound', label: 'Missing page', fields: NOT_FOUND_FIELDS },
];

export const GROUP_FIELDS = Object.fromEntries(COPY_SCHEMA.map((g) => [g.key, g.fields]));

export const resolveGroup = (fields = [], overrides = {}) => {
  const out = {};
  for (const f of fields) {
    const ov = overrides?.[f.key];
    out[f.key] = typeof ov === 'string' && ov.trim() !== '' ? ov : f.default;
  }
  return out;
};

export const overridesFor = (draft = {}) => {
  const out = {};
  for (const group of COPY_SCHEMA) {
    const g = {};
    for (const f of group.fields) {
      const val = (draft[group.key]?.[f.key] ?? '').trim();
      if (val !== '' && val !== f.default) g[f.key] = val;
    }
    if (Object.keys(g).length) out[group.key] = g;
  }
  return out;
};
