import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Desi Homemade Food",
  shortName: "Desi Homemade",
  tagline: "Fresh homemade desi food. Pakistani and Indian meals in Malton.",
  category: "Pakistani and Indian home meals",
  schemaType: "FoodEstablishment",
  area: "Malton, Mississauga, ON",
  siteUrl: "https://desi-homemade-food-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "warm-food",
    colors: { accent: "#5d0907" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Homemade Pakistani and Indian meals in Malton",
    headline: "Fresh homemade desi food",
    subhead: "Desi Homemade Food cooks Pakistani and Indian meals at home in Malton, with daily specials like curries, pulao, kababs, pakoras, parathas and desserts. Place your order in advance by DM. Pickup and delivery are available in Malton.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/fooddesihomemade" },
    images: [
      { src: "/images/post-6.jpg", alt: "Chicken black pepper served with a stuffed paratha", width: 640, height: 1136 },
      { src: "/images/post-2.jpg", alt: "Crispy falafel served with fries, salad and dip", width: 640, height: 1136 },
      { src: "/images/post-1.jpg", alt: "A colourful home cooked salad bowl", width: 640, height: 1136 },
    ],
    secondaryCta: { label: "See the food", href: "#gallery" },
  },

  highlights: [
    "Daily special menus",
    "Pakistani and Indian meals",
    "Place your order in advance",
    "Pickup and delivery in Malton",
    "DM to order",
  ],

  about: {
    title: "Homemade with love",
    body: [
      "Desi Homemade Food is a home kitchen in Malton serving fresh homemade Pakistani and Indian meals. The special menu changes day to day, with dishes like chicken qorma, achaar gosht, saag gosht, palak paneer, vegetable pulao and gajar ka halwa.",
      "Place your order in advance by DM, or call 437-229-5373. Pickup and delivery are available in Malton.",
    ],
    image: { src: "/images/post-4.jpg", alt: "Malai tawa chicken in a pan", width: 640, height: 1136 },
  },

  menu: {
    label: "Menu",
    title: "Recent daily specials",
    variant: "list",
    showPrices: false,
    priceNote: "DM us for today's special menu and prices.",
    groups: [
      {
        title: "Mains and curries",
        items: [
          { name: "Chicken Black Pepper" },
          { name: "Achaar Gosht" },
          { name: "Chicken Qorma" },
          { name: "Aloo Chicken" },
          { name: "Saag Gosht" },
          { name: "Aloo Matar Curry" },
          { name: "Butter Garlic Chicken" },
          { name: "Palak Paneer" },
          { name: "Bhindi Masala" },
          { name: "Curry Pakora" },
        ],
      },
      {
        title: "Rice, pulao and sides",
        items: [
          { name: "Vegetable Pulao" },
          { name: "Chana Pulao" },
          { name: "Chicken Resha Shami Kabab" },
          { name: "Pakora Box with chutney" },
          { name: "Chicken Pakora" },
          { name: "Chana Dal and Aloo Palak", description: "Served with roti and pickle." },
        ],
      },
      {
        title: "Desserts",
        items: [
          { name: "Gajar Ka Halwa" },
          { name: "Sewaiyon Ka Zarda" },
        ],
      },
    ],
    footnote: "The special menu changes daily. Many specials are served with roti, raita and pickle.",
  },

  gallery: {
    title: "From our kitchen",
    items: [
      { src: "/images/post-6.jpg", width: 640, height: 1136, alt: "Chicken black pepper served with a stuffed paratha", caption: "Chicken black pepper", href: "https://www.instagram.com/p/DhCaaM0BAbX/" },
      { src: "/images/post-4.jpg", width: 640, height: 1136, alt: "Malai tawa chicken in a pan", caption: "Malai tawa chicken", href: "https://www.instagram.com/p/Dg4S_N0R5dt/" },
      { src: "/images/post-5.jpg", width: 640, height: 1136, alt: "Chicken fried rice being cooked in a pan", caption: "Chicken fried rice", href: "https://www.instagram.com/p/Dg4SlrTxFYP/" },
      { src: "/images/post-2.jpg", width: 640, height: 1136, alt: "Crispy falafel served with fries, salad and dip", caption: "Crispy falafel", href: "https://www.instagram.com/p/Dg_FIXIycJM/" },
      { src: "/images/post-3.jpg", width: 640, height: 1136, alt: "Chicken pieces on skewers", caption: "Chicken skewers", href: "https://www.instagram.com/p/Dg60F_dR_i7/" },
      { src: "/images/post-1.jpg", width: 640, height: 1136, alt: "A colourful home cooked salad bowl", caption: "Fresh salad", href: "https://www.instagram.com/p/DhCZuKYtNYp/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "fooddesihomemade",
    embeds: ["https://www.instagram.com/p/DhCaaM0BAbX/", "https://www.instagram.com/p/Dg4S_N0R5dt/", "https://www.instagram.com/p/Dg_FIXIycJM/"],
  },

  order: {
    label: "Order",
    title: "Order homemade desi food",
    intro: "DM us to order and place your order in advance, or call 437-229-5373. Pickup and delivery are available in Malton.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Desi Homemade Food! I would like to place an order.\nDishes:\nQuantity:\nPickup or delivery:\nDay:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/fooddesihomemade" },
      { label: "Call 437-229-5373", href: "tel:+14372295373" },
    ],
    note: "Pickup and delivery in Malton.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM us to order, or call 437-229-5373. Please place your order in advance." },
    { q: "Do you deliver?", a: "Yes. Pickup and delivery are available in Malton." },
    { q: "What is on the menu?", a: "The special menu changes daily, with Pakistani and Indian dishes like curries, pulao, kababs, pakoras and desserts. DM us for today's specials." },
    { q: "Where are you located?", a: "Malton, Mississauga." },
  ],

  contact: {
    title: "Contact",
    area: "Malton, Mississauga, ON",
    phone: "437-229-5373",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/fooddesihomemade/" },
    ],
  },

  seo: {
    title: "Desi Homemade Food | Pakistani and Indian home meals in Malton",
    description: "Fresh homemade Pakistani and Indian meals in Malton, with daily specials. Place your order in advance by DM. Pickup and delivery in Malton.",
    keywords: ["Desi Homemade Food", "homemade Pakistani food Malton", "Indian home food Malton", "daily specials Malton", "desi food Mississauga"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
