// The business details. Change them here and run: npm run build
export const S = {
  url: 'https://sarniasites.github.io/little-gardener/',   // change to the real domain when the site goes live
  name: 'Little Gardener Ltd', short: 'Little Gardener', area: 'Jersey', type: 'HomeAndConstructionBusiness',
  tel: '+447797817773', telShow: '07797 817773',
  tel2: '+441534735328', tel2Show: '01534 735328',
  email: 'little.gardener16@gmail.com', facebook: 'https://www.facebook.com/Littlegardenerltd',
  address: { streetAddress: 'La Pouquelaye', addressLocality: 'Jersey', postalCode: 'JE2 3GH', addressCountry: 'JE' },
  hours: null,
  formEmail: 'toby1@greggs.org', transition: 'wipe',   // formEmail is the studio's while this is a draft
  fonts: ['assets/fonts/gabarito.woff2'],
};
// The eight jobs in the tap-the-garden drawing, also read by the contact form. x and y are percentages of the drawing.
export const JOBS = [
  { id: 'lawn', name: 'Mow the lawn', line: 'One good cut, or regular visits.', x: 52, y: 80 },
  { id: 'hedge', name: 'Trim the hedge', line: 'Back to a proper shape, clippings cleared.', x: 47, y: 42 },
  { id: 'tree', name: 'Cut back the tree', line: 'Tree trimming, to let some light in.', x: 82, y: 23 },
  { id: 'fence', name: 'Replace the fence', line: 'Old panels out, new ones in.', x: 94, y: 48 },
  { id: 'patio', name: 'Wash the patio', line: 'Power washing for slabs and paths.', x: 20, y: 75 },
  { id: 'bed', name: 'Plant the border', line: 'Weeds out, mulch down, new plants in.', x: 86, y: 78 },
  { id: 'clear', name: 'Take the rubbish away', line: 'Garden waste, old furniture, garage clear-outs.', x: 46, y: 61 },
  { id: 'steps', name: 'Build some steps', line: 'Timber sleepers and gravel for slopes and mud.', x: 20, y: 92 },
];
