import { useState } from 'react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Donuts');

  const categories = ['Donuts', 'Coffee', 'J.Cool', 'Sandwiches'];

  const menuItems = {
    Donuts: [
      { name: 'Al Capone', desc: 'White chocolate and toasted almonds', price: '$2.50', img: 'almond' },
      { name: 'Oreology', desc: 'Dark chocolate and crushed Oreo', price: '$2.50', img: 'oreo' },
      { name: 'Tiramisu', desc: 'Tiramisu cream and cocoa powder', price: '$2.50', img: 'tiramisu' },
      { name: 'Glazzy', desc: 'Classic honey glaze', price: '$2.00', img: 'glaze' },
      { name: 'Choco Caviar', desc: 'Chocolate glaze and chocolate pearls', price: '$2.50', img: 'chocolate' },
      { name: 'Green Tease', desc: 'Matcha green tea chocolate', price: '$2.50', img: 'matcha' },
    ],
    Coffee: [
      { name: 'J.Coccino', desc: 'Signature cappuccino', price: '$4.50', img: 'cappuccino' },
      { name: 'Cafe Latte', desc: 'Smooth espresso and steamed milk', price: '$4.00', img: 'latte' },
      { name: 'Americano', desc: 'Rich espresso with hot water', price: '$3.50', img: 'americano' },
      { name: 'Caramel Macchiato', desc: 'Espresso, vanilla, and caramel', price: '$5.00', img: 'caramel' },
    ],
    'J.Cool': [
      { name: 'J.Cool Original', desc: 'Fat-free frozen yogurt', price: '$4.00', img: 'yogurt' },
      { name: 'J.Cool Twist', desc: 'Mixed flavor frozen yogurt', price: '$4.50', img: 'yogurt2' },
    ],
    Sandwiches: [
      { name: 'J.Club Cheezy Rich', desc: 'Smoked beef and cheese', price: '$6.00', img: 'sandwich' },
      { name: 'J.Club Salami', desc: 'Beef salami and fresh veggies', price: '$6.00', img: 'sandwich2' },
    ]
  };

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#2d241e] mb-6">Our Menu</h1>
          <p className="text-[#6b5a4e] max-w-2xl mx-auto text-lg">
            Explore our wide variety of handcrafted donuts, premium coffee, and more. There's something for everyone at J.CO.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-full font-bold text-lg transition-colors ${
                activeCategory === category 
                  ? 'bg-[#f97316] text-white shadow-md' 
                  : 'bg-white text-[#6b5a4e] hover:bg-orange-50 hover:text-[#f97316] border border-[#e6dfd8]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems]?.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-[#e6dfd8] hover:shadow-xl transition-shadow flex flex-col">
              <img 
                src={`https://picsum.photos/seed/${item.img}/400/300`} 
                alt={item.name} 
                className="w-full h-48 object-cover rounded-xl mb-6"
                referrerPolicy="no-referrer"
              />
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-[#2d241e]">{item.name}</h3>
                <span className="font-bold text-[#f97316]">{item.price}</span>
              </div>
              <p className="text-[#6b5a4e] flex-grow">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
