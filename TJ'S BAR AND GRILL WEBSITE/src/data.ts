export const restaurant = {
  name: "TJ's Bar & Grill",
  tagline: "Fresh food, not frozen. Plenty of games to play! Good atmosphere. Come see us!",
  type: "Sports Bar",
  rating: 4.6,
  reviewCount: 93,
  priceRange: "$10–20",
  phone: "(573) 298-6409",
  address: "138 N Summit Dr, Holts Summit, MO 65043",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=TJ%27s+Bar+%26+Grill+138+N+Summit+Dr+Holts+Summit+MO",
  mapEmbed: "https://maps.google.com/maps?q=138%20N%20Summit%20Dr%2C%20Holts%20Summit%2C%20MO%2065043&t=&z=15&ie=UTF8&iwloc=&output=embed",
  highlights: ["Great cocktails", "Live music", "Pool tables", "Fresh food"],
};

export interface HourEntry {
  day: string;
  openMin: number | null;
  closeMin: number | null;
  crossesMidnight: boolean;
}

// Minutes from midnight
const t = (h: number, m: number) => h * 60 + m;

export const hourEntries: HourEntry[] = [
  { day: "Sunday",    openMin: null,       closeMin: null,       crossesMidnight: false },
  { day: "Monday",    openMin: null,       closeMin: null,       crossesMidnight: false },
  { day: "Tuesday",   openMin: t(11, 30),  closeMin: t(23, 0),   crossesMidnight: false },
  { day: "Wednesday", openMin: t(11, 30),  closeMin: t(23, 0),   crossesMidnight: false },
  { day: "Thursday",  openMin: t(11, 30),  closeMin: t(23, 0),   crossesMidnight: false },
  { day: "Friday",    openMin: t(11, 30),  closeMin: t(25, 30),  crossesMidnight: true  },
  { day: "Saturday",  openMin: t(16, 0),   closeMin: t(25, 30),  crossesMidnight: true  },
];

export const hours = [
  { day: "Monday",    label: "Closed" },
  { day: "Tuesday",   label: "11:30 AM – 11:00 PM" },
  { day: "Wednesday", label: "11:30 AM – 11:00 PM" },
  { day: "Thursday",  label: "11:30 AM – 11:00 PM" },
  { day: "Friday",    label: "11:30 AM – 1:30 AM" },
  { day: "Saturday",  label: "4:00 PM – 1:30 AM" },
  { day: "Sunday",    label: "Closed" },
];

export function getOpenStatus(): { isOpen: boolean; statusText: string; nextText: string } {
  const now = new Date();
  const dow = now.getDay(); // 0=Sun
  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const entryFor = (day: string) => hourEntries.find((e) => e.day === day)!;
  const todayEntry = entryFor(dayNames[dow]);
  const yesterdayEntry = entryFor(dayNames[(dow + 6) % 7]);

  // Check if open due to yesterday's hours crossing midnight
  if (yesterdayEntry.crossesMidnight && yesterdayEntry.closeMin !== null) {
    const closeToday = yesterdayEntry.closeMin - 24 * 60; // e.g. 25:30 - 24:00 = 1:30 AM = 90min
    if (nowMin < closeToday) {
      const closeH = Math.floor((yesterdayEntry.closeMin % (24 * 60)) / 60);
      const closeM = yesterdayEntry.closeMin % 60;
      const closeStr = `${closeH % 12 || 12}:${closeM.toString().padStart(2, '0')} ${closeH < 12 ? 'AM' : 'AM'}`;
      return { isOpen: true, statusText: "Open Now", nextText: `Closes at ${closeStr}` };
    }
  }

  // Check today's hours
  if (todayEntry.openMin !== null && todayEntry.closeMin !== null) {
    const close = Math.min(todayEntry.closeMin, 24 * 60 - 1);
    if (nowMin >= todayEntry.openMin && nowMin < close) {
      const closeMin = todayEntry.crossesMidnight ? 24 * 60 - 1 : todayEntry.closeMin;
      const displayClose = todayEntry.crossesMidnight ? "1:30 AM" : formatMin(todayEntry.closeMin);
      void closeMin;
      return { isOpen: true, statusText: "Open Now", nextText: `Closes at ${displayClose}` };
    }
    // Not open yet today
    if (nowMin < todayEntry.openMin) {
      return { isOpen: false, statusText: "Closed", nextText: `Opens today at ${formatMin(todayEntry.openMin)}` };
    }
  }

  // Find next open day
  for (let i = 1; i <= 7; i++) {
    const nextDow = (dow + i) % 7;
    const nextEntry = entryFor(dayNames[nextDow]);
    if (nextEntry.openMin !== null) {
      const label = i === 1 ? "tomorrow" : dayNames[nextDow];
      return { isOpen: false, statusText: "Closed", nextText: `Opens ${label} at ${formatMin(nextEntry.openMin)}` };
    }
  }

  return { isOpen: false, statusText: "Closed", nextText: "" };
}

function formatMin(min: number): string {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  const ampm = h < 12 ? "AM" : "PM";
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`;
}

export const menu = {
  burgers: {
    title: "Burgers",
    note: "All burgers served with your choice of Tots or Chips.",
    items: [
      { name: "Regular Burger", detail: "1/3 lb", price: "$10.50" },
      { name: "Regular Burger", detail: "1/2 lb", price: "$12.00" },
      { name: "House Burger", price: "$13.00" },
      { name: "Jalapeño Bacon Burger", price: "$13.00" },
      { name: "BBQ Bacon Burger", price: "$13.00" },
      { name: "Mushroom Swiss Burger", price: "$13.00" },
      { name: "Smash Burger", price: "$12.50" },
    ],
    featured: {
      name: "BBQ Bacon Smash Burger",
      label: "TJ's Favorite",
      desc: "Extra bacon and smoky BBQ sauce. Served with Tots.",
      price: "$14.00",
    },
    addons: [
      { name: "Cheese", price: "$0.50" },
      { name: "Bacon", price: "$1.00" },
      { name: "Chili", price: "$1.00" },
      { name: "Queso", price: "$1.00" },
      { name: "TJ's Burger Sauce", price: "$0.30" },
    ],
  },
  wings: {
    title: "Wings",
    sizes: [
      { name: "1/2 lb", price: "$9.00" },
      { name: "1 lb", price: "$18.00" },
    ],
    flavors: ["BBQ (Hot or Mild)", "Buffalo (Hot or Mild)", "Garlic Parmesan", "Habanero"],
  },
  favorites: {
    title: "Other Favorites",
    items: [
      { name: "Homemade Queso & Chips", price: "$6.00" },
      { name: "Full Order of Tots", price: "$4.00" },
      { name: "Garden Salad", price: "$6.00" },
      { name: "Philly Cheesesteak (Ribeye) with Tots", price: "$14.00" },
      { name: "Ribeye BBQ Beef with Grilled Onions & Tots", price: "$12.00", tag: "NEW!" },
      { name: "French Dip with Tots", price: "$12.00" },
      { name: "Jalapeño Cheddar Sausage with Tots", price: "$8.50" },
    ],
  },
  deals: {
    title: "$10 Deals",
    note: "Choice of Tots or Chips. Add Tots +$2.00",
    items: [
      { name: "Chicken Wrap", detail: "Buffalo, BBQ, Ranch, or Habanero", price: "$10.00" },
      { name: "Chicken Quesadilla", price: "$10.00" },
      { name: "Chicken or Beef Taco Roll", price: "$10.00" },
    ],
  },
  beer: {
    title: "Draft Beer",
    items: [
      "Bud Light",
      "Busch Light",
      "Last Flight – Black Bird Dark Lager",
      "Juicy Bird IPA",
      "Blue Moon",
      "Yuengling Lager",
      "Michelob Ultra",
      "Samuel Adams Summer Ale",
    ],
  },
  cocktails: {
    title: "Margaritas & Cocktails",
    items: [
      { name: "Pineapple Coconut Margarita", price: "$8.50" },
      { name: "Blueberry Margarita", price: "$8.50" },
      { name: "Blackberry Margarita", price: "$8.50" },
      { name: "Bloody Mary", price: "$9.00" },
      { name: "Old Fashioned", price: "$8.50" },
      { name: "House Margarita", price: "$8.50" },
      { name: "Orange Jalapeño Patrón Margarita", price: "$8.50" },
    ],
  },
  signature: {
    title: "Signature Drinks",
    items: [
      { name: "Strawberry Lemonade", desc: "Passion Fruit, Blue or Blackberry, Rum", price: "$8.00" },
      { name: "Apple Pie à la Mode", desc: "Apple Pie Moonshine, Cream Soda", price: "$8.00" },
      { name: "Cranapple Spritzer", desc: "Apple Pie Moonshine, Cranberry, Sprite", price: "$8.00" },
      {
        name: "Carbliss Buckets",
        desc: "Cranberry/Apple Crown · Pineapple/Malibu · Black Raspberry/Citron & Lemonade",
        price: "$12.00",
      },
      { name: "Black Jack Sour", desc: "Blackberry Jack, Sour Mix, Sprite", price: "$7.00" },
      { name: "TJ's Summer Smash", desc: "Peach Crown, Orange, Cointreau, Lime, Blackberry Purée", price: "$8.50" },
      { name: "Root Beer Float", price: "$7.50" },
      { name: "Blueberry Pineapple Tequila Sour", price: "$8.50" },
    ],
  },
};

export const reviews = [
  {
    rating: 5,
    text: "This is just what Holts Summit needed! The food was impeccable, the music was great, and the atmosphere was on point! I Highly Highly recommend going.",
  },
  {
    rating: 5,
    text: "Great food, service, and atmosphere!",
  },
  {
    rating: 5,
    text: "Amazing and delicious burgers with a great selection of cocktails and cold beer. Friendly staff, quick service, and a great vibe with pool tables and live music.",
  },
];

export const reviewSummary =
  "People say this restaurant offers amazing and delicious burgers, including smash burgers and jalapeño bacon burgers, along with a great selection of cocktails and cold beer. They also highlight the friendly staff and quick service. Visitors appreciate the clean, active atmosphere, as well as the pool tables and live music.";

export const photos = [
  { caption: "Fresh Smash Burgers" },
  { caption: "The Bar" },
  { caption: "Jalapeño Bacon Burger" },
  { caption: "Great Cocktails" },
  { caption: "Live Music" },
  { caption: "Buffalo Wings" },
];
