// All the site's words live here — edit this file to update the site.
// Anything marked TODO is a placeholder to replace with your real info.

export const business = {
  name: 'Riverside Woodworks',
  tagline: 'Handcrafted woodwork from the banks of the James.',
  location: 'Richmond, Virginia',
  email: 'hello@riversidewoodworksrva.com', // TODO: your real email
  phone: '(804) 555-0123', // TODO: your real phone
  instagram: 'https://instagram.com/', // TODO: your Instagram link (or set to '')
}

export const about = {
  heading: 'Made by hand, built to last',
  paragraphs: [
    'Riverside Woodworks is a small shop in Richmond building furniture and home goods one piece at a time. Every project starts with good lumber — often locally sourced hardwoods — and ends with something meant to be used every day and handed down.',
    'No mass production, no shortcuts. Just honest joinery, careful finishing, and pieces that fit the way you live.',
  ],
  stats: [
    { value: '100%', label: 'Handmade' },
    { value: 'Local', label: 'Hardwoods' },
    { value: 'RVA', label: 'Built here' },
  ],
}

export const services = [
  { icon: 'table', title: 'Custom Furniture', text: 'Dining tables, benches, coffee tables and desks sized and styled for your space.' },
  { icon: 'board', title: 'Cutting Boards', text: 'End-grain and edge-grain boards in walnut, maple and cherry. Great gifts.' },
  { icon: 'shelf', title: 'Shelving & Built-ins', text: 'Floating shelves, mantels and simple built-ins that make a room feel finished.' },
  { icon: 'leaf', title: 'Live Edge', text: 'Slabs that keep the natural edge of the tree — every one is one of a kind.' },
]

export const process = [
  { step: '01', title: 'Talk it through', text: 'Tell us what you have in mind — size, wood, style, budget. Photos and sketches welcome.' },
  { step: '02', title: 'Design & quote', text: 'We put together a simple design and a clear price before any wood is cut.' },
  { step: '03', title: 'Build & deliver', text: 'Your piece is built by hand in the shop, finished, and delivered or ready for pickup.' },
]

// TODO: replace with real photos. Put images in /public/gallery/ and set
// `src: '/gallery/your-photo.jpg'`. Items without a src show a wood-tone placeholder.
export const gallery = [
  { title: 'Walnut dining table', tone: 'walnut' },
  { title: 'End-grain cutting board', tone: 'maple' },
  { title: 'Live edge bench', tone: 'cherry' },
  { title: 'Floating oak shelves', tone: 'oak' },
  { title: 'Cherry side table', tone: 'cherry' },
  { title: 'Serving tray set', tone: 'walnut' },
]
