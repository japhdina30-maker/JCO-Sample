import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#fdfbf7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-8 z-10">
            <h1 className="text-5xl lg:text-7xl font-bold text-[#2d241e] leading-tight">
              Bite into <span className="text-[#f97316]">Happiness</span>
            </h1>
            <p className="text-lg text-[#6b5a4e] max-w-lg">
              Experience the perfect blend of premium ingredients and artisanal craftsmanship. Our donuts and coffee are made fresh daily to bring joy to your day.
            </p>
            <div className="flex gap-4">
              <Link to="/order" className="bg-[#f97316] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#ea580c] transition-colors shadow-lg shadow-orange-500/30">
                Order Now
              </Link>
              <Link to="/menu" className="bg-white text-[#4a3b32] border-2 border-[#e6dfd8] px-8 py-4 rounded-full font-bold text-lg hover:border-[#f97316] hover:text-[#f97316] transition-colors">
                View Menu
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-[#f97316] rounded-full blur-3xl opacity-20 transform translate-x-10 translate-y-10"></div>
            <img 
              src="https://picsum.photos/seed/donuts/800/800" 
              alt="Delicious J.CO Donuts" 
              className="relative z-10 rounded-full w-full max-w-md mx-auto shadow-2xl border-8 border-white object-cover aspect-square"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2d241e] mb-4">Our Best Sellers</h2>
            <p className="text-[#6b5a4e] max-w-2xl mx-auto">Discover the flavors that our customers can't get enough of. From classic glazes to innovative toppings.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Al Capone', desc: 'Signature donut with white chocolate and toasted almonds.', img: 'almond' },
              { name: 'Oreology', desc: 'Dark chocolate topped with crushed Oreo cookies.', img: 'oreo' },
              { name: 'J.Coccino', desc: 'Our signature cappuccino, perfectly balanced and smooth.', img: 'coffee' }
            ].map((item, i) => (
              <div key={i} className="bg-[#fdfbf7] rounded-2xl p-6 text-center group hover:shadow-xl transition-shadow border border-[#e6dfd8]">
                <img 
                  src={`https://picsum.photos/seed/${item.img}/400/400`} 
                  alt={item.name} 
                  className="w-48 h-48 rounded-full mx-auto mb-6 object-cover shadow-md group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-2xl font-bold text-[#2d241e] mb-2">{item.name}</h3>
                <p className="text-[#6b5a4e] mb-6">{item.desc}</p>
                <Link to="/order" className="text-[#f97316] font-bold flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                  Order Now <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Snippet */}
      <section className="py-24 bg-[#2d241e] text-[#e6dfd8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/cafe/800/600" 
              alt="J.CO Cafe Interior" 
              className="rounded-2xl shadow-2xl object-cover w-full h-[400px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-4xl font-bold text-white">The J.CO Story</h2>
            <p className="text-lg opacity-90 leading-relaxed">
              Since 2005, J.CO has been revolutionizing the donut and coffee industry. We believe in using only the finest ingredients, sourced globally, to create unique and unforgettable flavor experiences.
            </p>
            <p className="text-lg opacity-90 leading-relaxed">
              Every donut is hand-crafted, and every cup of coffee is brewed to perfection. It's not just food; it's a lifestyle.
            </p>
            <Link to="/about" className="inline-block border-2 border-[#f97316] text-[#f97316] px-8 py-3 rounded-full font-bold hover:bg-[#f97316] hover:text-white transition-colors mt-4">
              Read Our Full Story
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#fdfbf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2d241e] mb-4">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-[#e6dfd8]">
                <div className="flex gap-1 text-[#f97316] mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={20} fill="currentColor" />)}
                </div>
                <p className="text-[#6b5a4e] italic mb-6">"Absolutely the best donuts I've ever had. The Al Capone is out of this world, and their coffee pairs perfectly with it!"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2d241e]">Happy Customer</h4>
                    <p className="text-sm text-[#6b5a4e]">Local Guide</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
