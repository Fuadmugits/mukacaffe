export const categories = [
  { id: 'all', name: 'All' },
  { id: 'manual', name: 'Manual Brewing' },
  { id: 'espresso', name: 'Espresso Based' },
  { id: 'signature', name: 'Signature Amea' },
  { id: 'milk', name: 'Milk Based' },
  { id: 'squash', name: 'Squash / Yakult' },
  { id: 'food', name: 'Makanan' }
];

export const products = [
  // Manual Brewing
  { id: 101, name: 'Tubruk', category: 'manual', price: 10000, description: 'Traditional Indonesian brewed coffee.', image: 'https://images.unsplash.com/photo-1544787210-2213d84ad960?auto=format&fit=crop&q=80&w=400' },
  { id: 102, name: 'V 60', category: 'manual', price: 15000, description: 'Clean and bright pour-over coffee.', image: 'https://images.unsplash.com/photo-1544787210-2213d84ad960?auto=format&fit=crop&q=80&w=400' },
  { id: 103, name: 'Javanese', category: 'manual', price: 18000, description: 'Single origin Java coffee.', image: 'https://images.unsplash.com/photo-1544787210-2213d84ad960?auto=format&fit=crop&q=80&w=400' },
  { id: 104, name: 'Kalita Plat 2', category: 'manual', price: 18000, description: 'Flat-bottom pour-over for consistent flavor.', image: 'https://images.unsplash.com/photo-1544787210-2213d84ad960?auto=format&fit=crop&q=80&w=400' },
  { id: 105, name: 'Vietnam Drip', category: 'manual', price: 15000, description: 'Strong coffee with sweetened condensed milk.', image: 'https://images.unsplash.com/photo-1544787210-2213d84ad960?auto=format&fit=crop&q=80&w=400' },

  // Espresso Based
  { id: 201, name: 'Espresso', category: 'espresso', price: 8000, description: 'Pure concentrated coffee shot.', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400' },
  { id: 202, name: 'Americano', category: 'espresso', price: 10000, description: 'Espresso with hot water.', image: '/assets/americano.png' },
  { id: 203, name: 'Caramel Coffee', category: 'espresso', price: 15000, description: 'Sweet and buttery caramel latte.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },
  { id: 204, name: 'Vanilla Coffee', category: 'espresso', price: 15000, description: 'Smooth vanilla flavored latte.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },
  { id: 205, name: 'Mocca Coffee', category: 'espresso', price: 15000, description: 'Rich chocolate and espresso blend.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },
  { id: 206, name: 'Hazelnut Coffee', category: 'espresso', price: 15000, description: 'Nutty and aromatic latte.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },
  { id: 207, name: 'Latte', category: 'espresso', price: 15000, description: 'Classic creamy steamed milk coffee.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },
  { id: 208, name: 'Cappucino', category: 'espresso', price: 15000, description: 'Balanced espresso, milk, and foam.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },
  { id: 209, name: 'Kopi Susu Gula Aren', category: 'espresso', price: 15000, description: 'Indonesian favorite with palm sugar.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },
  { id: 210, name: 'Bon Bon', category: 'espresso', price: 15000, description: 'Double espresso with condensed milk.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400' },

  // Signature Amea
  { id: 301, name: 'Rainbow Drinks', category: 'signature', price: 18000, description: 'Colorful and refreshing signature mocktail.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 302, name: 'Kopsus Amea', category: 'signature', price: 15000, description: 'Special MEA house blend milk coffee.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 303, name: 'Coffee Drinks Amea Lemon', category: 'signature', price: 15000, description: 'Zesty coffee with a hint of lemon.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 304, name: 'Coffee Drinks Amea Manggo', category: 'signature', price: 15000, description: 'Tropical mango flavored coffee.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 305, name: 'Coffee Drinks Amea Orange', category: 'signature', price: 15000, description: 'Citrusy orange coffee blend.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 306, name: 'Coffee Drinks Amea Strawbery', category: 'signature', price: 15000, description: 'Sweet strawberry coffee infusion.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },

  // Milk Based
  { id: 401, name: 'Vanilla Milk', category: 'milk', price: 15000, description: 'Sweet creamy vanilla milk.', image: 'https://images.unsplash.com/photo-1550586671-f71ee1557052?auto=format&fit=crop&q=80&w=400' },
  { id: 402, name: 'Coklat Milk', category: 'milk', price: 15000, description: 'Rich chocolate milk.', image: 'https://images.unsplash.com/photo-1550586671-f71ee1557052?auto=format&fit=crop&q=80&w=400' },
  { id: 403, name: 'Choco Vanilla', category: 'milk', price: 15000, description: 'Chocolate and vanilla swirl.', image: 'https://images.unsplash.com/photo-1550586671-f71ee1557052?auto=format&fit=crop&q=80&w=400' },
  { id: 404, name: 'Hazelnut Milk', category: 'milk', price: 15000, description: 'Aromatic hazelnut milk.', image: 'https://images.unsplash.com/photo-1550586671-f71ee1557052?auto=format&fit=crop&q=80&w=400' },
  { id: 405, name: 'Green Tea', category: 'milk', price: 15000, description: 'Matcha green tea latte.', image: 'https://images.unsplash.com/photo-1550586671-f71ee1557052?auto=format&fit=crop&q=80&w=400' },
  { id: 406, name: 'Taro', category: 'milk', price: 15000, description: 'Sweet purple taro milk.', image: 'https://images.unsplash.com/photo-1550586671-f71ee1557052?auto=format&fit=crop&q=80&w=400' },
  { id: 407, name: 'Red Vervelt', category: 'milk', price: 15000, description: 'Classic red velvet flavor.', image: 'https://images.unsplash.com/photo-1550586671-f71ee1557052?auto=format&fit=crop&q=80&w=400' },

  // Squash/Yakult
  { id: 501, name: 'Squash Lemon', category: 'squash', price: 15000, description: 'Refreshing lemon squash.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 502, name: 'Squash Manggo', category: 'squash', price: 15000, description: 'Tropical mango squash.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 503, name: 'Squash Orange', category: 'squash', price: 15000, description: 'Citrusy orange squash.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 504, name: 'Squash Strawbery', category: 'squash', price: 15000, description: 'Sweet strawberry squash.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 505, name: 'Manggo Yakult', category: 'squash', price: 18000, description: 'Mango juice with Yakult.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 506, name: 'Orange Yakult', category: 'squash', price: 18000, description: 'Orange juice with Yakult.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },
  { id: 507, name: 'Strawbery Yakult', category: 'squash', price: 18000, description: 'Strawberry juice with Yakult.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400' },

  // Makanan
  { id: 601, name: 'Cireng Sambal Rujak', category: 'food', price: 10000, description: 'Fried tapioca flour with spicy sauce.', image: '/assets/cireng.png' },
  { id: 602, name: 'Pisang Kriuk', category: 'food', price: 10000, description: 'Crispy fried bananas.', image: '/assets/pisang-kriuk.png' },
  { id: 603, name: 'Roti Kabakar', category: 'food', price: 10000, description: 'Grilled bread with toppings.', image: 'https://images.unsplash.com/photo-1589113331526-9d82136e0d3f?auto=format&fit=crop&q=80&w=400' },
  { id: 604, name: 'Kentang Perenges', category: 'food', price: 10000, description: 'Spiced fried potatoes.', image: 'https://images.unsplash.com/photo-1589113331526-9d82136e0d3f?auto=format&fit=crop&q=80&w=400' },
  { id: 605, name: 'Basreng Guludug', category: 'food', price: 10000, description: 'Spicy fried fishballs.', image: 'https://images.unsplash.com/photo-1589113331526-9d82136e0d3f?auto=format&fit=crop&q=80&w=400' },
  { id: 606, name: 'Sosis Kabakar', category: 'food', price: 10000, description: 'Grilled sausages.', image: 'https://images.unsplash.com/photo-1589113331526-9d82136e0d3f?auto=format&fit=crop&q=80&w=400' }
];
