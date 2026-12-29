export const categories = ["BBQ", "Burgers & Bites", "Coffee & Drinks", "Desserts"] as const;
export type Category = (typeof categories)[number];
export type MenuItem = {
  name: string;
  desc: string;
  price: number;
  veg: boolean;
  category: Category;
  tag?: string;
};

const menu: MenuItem[] = [
  { name: "Chicken BBQ Skewers", desc: "Smoky, grilled at your table", price: 249, veg: false, category: "BBQ", tag: "Bestseller" },
  { name: "Paneer Tikka Platter", desc: "Charred paneer, peppers, mint dip", price: 229, veg: true, category: "BBQ", tag: "Veg Hit" },
  { name: "BBQ Combo for 2", desc: "Chicken, fish and veg skewers with sides", price: 699, veg: false, category: "BBQ", tag: "For Sharing" },
  { name: "Peri Peri Loaded Fries", desc: "Cheese sauce, jalapeños", price: 159, veg: true, category: "Burgers & Bites" },
  { name: "Grilled Chicken Burger", desc: "Smoky mayo, slaw", price: 179, veg: false, category: "Burgers & Bites" },
  { name: "Classic Cold Coffee", desc: "Thick and chilled", price: 129, veg: true, category: "Coffee & Drinks" },
  { name: "Virgin Mojito", desc: "Mint, lime, soda", price: 119, veg: true, category: "Coffee & Drinks" },
  { name: "Sizzling Brownie", desc: "Served with vanilla ice cream", price: 189, veg: true, category: "Desserts" },
];

export const cafe = {
  name: "Café Canvas Grove",
  tagline: "Outdoor Café & Live Table-Top BBQ",
  city: "Berhampore, Murshidabad",
  address: "Near ML Zee School, Mankara, Berhampore, West Bengal",
  hours: "6:00 PM – 11:00 PM · Everyday",
  mapsUrl: "https://maps.app.goo.gl/ygjb4mxy7e9TKGw19",
  instagram: "canvas_grove_bhp",
  // REPLACE with the owner's real number: "91" + 10 digits, no +, spaces or dashes
  whatsapp: "919000000000",
  timeSlots: ["6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"],
  seating: ["Outdoor Lawn Table", "Live BBQ Table", "Group / Birthday Setup"],
  guestOptions: ["2", "3", "4", "6", "8", "10+"],
  priceNote: "Sample prices for this demo. Final menu and rates can be updated.",
  menu,
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(text)}`;
