// All the site's words live here. Edit this file to update the site.

export const business = {
  name: 'Riverside Woodworks',
  location: 'Richmond, Virginia',
  email: 'riversidewoodworksrva@gmail.com',
}

// Social links shown in the footer. Icons without a link show as "coming soon" placeholders.
export const social = {
  facebook: 'https://www.facebook.com/profile.php?id=61597851042376',
  instagram: '', // e.g. 'https://www.instagram.com/yourhandle'
  x: '', // e.g. 'https://x.com/yourhandle'
}

export const about =
  'Riverside Woodworks is a small shop in Richmond, Virginia. Everything is shaped, sanded and finished by hand, one piece at a time, from wood chosen for how it looks and how it holds up to everyday use.'

// Add more products by adding objects to this list.
// Images live in /public/shop/. `cutout` is a background-free image used on the
// card. It is also the first photo in the detail view. Set `cutout: true` on it.
export const products = [
  {
    name: 'Osage Orange Pan Scraper',
    subtitle: 'Osage orange · Handmade',
    price: '$12.99', // e.g. '$18'. Shown on the site; the amount charged is set in Stripe.
    // Stripe Payment Link for this product (Stripe Dashboard > Payment Links), e.g.
    // 'https://buy.stripe.com/xxxxxxxx'. Until it is set, the button shows "Coming soon".
    stripeLink: 'https://buy.stripe.com/eVq5kC9ie7fwcYldoOdQQ00',
    // Description pieces: plain text, or { text, href } for a link.
    description: [
      'A small but mighty pan scraper for cast iron, stainless and stoneware. ',
      { text: 'Osage orange', href: 'https://moreleaf.org/tree-of-the-week-osage-orange/' },
      ' is one of the hardest, densest woods in North America, with almost twice the density of White Oak! Each corner of the pan scraper has a different radius profile, allowing it to get into the curves of many different pans.',
    ],
    details: ['Osage orange', 'Food-safe oil and wax finish', 'Each one is handmade'],
    images: [
      { src: '/shop/scraper-cutout.webp', alt: 'Osage orange pan scraper', cutout: true },
      { src: '/shop/scraper-detail-1.jpg', alt: 'Osage orange pan scraper, side view showing the grain' },
      { src: '/shop/scraper-group.jpg', alt: 'Five osage orange pan scrapers on a white table' },
    ],
  },
]
