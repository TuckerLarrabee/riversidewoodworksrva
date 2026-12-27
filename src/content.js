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

// Each string is its own paragraph.
export const about = [
  "Riverside Woodworks is a small shop in Richmond, Virginia. We make things that are meant to be used, and our goal is always to allow the natural beauty of the wood to show through. Every piece starts with picking a species that's right for the job. Our pan scraper, for example, is made from Osage orange, one of the hardest woods in North America, so the edge holds up to even the most stubborn stuck-on mess.",
  "We love wood, and we hope you love what we make with it.",
]

// Add more products by adding objects to this list.
// Images live in /public/shop/. `cutout` is a background-free image used on the
// card. It is also the first photo in the detail view. Set `cutout: true` on it.
export const products = [
  {
    name: 'Osage Orange Pan Scraper',
    price: '$13', // Whole dollars, e.g. '$18'. Display only: keep it matching the price in Stripe.
    // Stripe Payment Link for this product (Stripe Dashboard > Payment Links), e.g.
    // 'https://buy.stripe.com/xxxxxxxx'. Until it is set, the button shows "Coming soon".
    stripeLink: 'https://buy.stripe.com/eVq5kC9ie7fwcYldoOdQQ00',
    // Description pieces: plain text, or { text, href } for a link.
    description: [
      'A small but mighty pan scraper for cast iron, stainless and stoneware. ',
      { text: 'Osage orange', href: 'https://moreleaf.org/tree-of-the-week-osage-orange/' },
      ' is one of the hardest, densest woods in North America, with almost twice the density of White Oak! Each corner of the pan scraper has a different radius profile, allowing it to get into the curves of many different pans.',
    ],
    details: ['Food-safe oil and wax finish preapplied', 'Handmade'],
    images: [
      { src: '/shop/scraper-cutout.webp', alt: 'Osage orange pan scraper', cutout: true },
      { src: '/shop/scraper-detail-1.jpg', alt: 'Osage orange pan scraper, side view showing the grain' },
      { src: '/shop/scraper-group.jpg', alt: 'Five osage orange pan scrapers with the oil and wax used to finish them' },
      { src: '/shop/osage-tree.jpg', alt: 'A large, gnarled Osage orange tree' },
    ],
  },
]
