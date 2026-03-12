export default function About() {
  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#2d241e] mb-6">Our Story</h1>
          <p className="text-[#6b5a4e] text-lg leading-relaxed">
            J.CO Donuts & Coffee is a lifestyle cafe retailer in Asia specializing in donuts, coffee, and frozen yogurt. 
            The company is owned and managed by Johnny Andrean Group.
          </p>
        </div>

        <div className="space-y-16">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <img 
                src="https://picsum.photos/seed/baking/600/400" 
                alt="Baking Donuts" 
                className="rounded-2xl shadow-lg object-cover w-full h-64"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2 space-y-4">
              <h2 className="text-3xl font-bold text-[#2d241e]">The Beginning</h2>
              <p className="text-[#6b5a4e] leading-relaxed">
                J.CO began its journey in 2005 in Jakarta, Indonesia. Our founder, Johnny Andrean, spent years traveling the world, tasting different donuts and coffees, before deciding to create his own unique brand. He wanted to bring the premium cafe experience to Asia, focusing on high-quality ingredients and innovative flavors.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="md:w-1/2">
              <img 
                src="https://picsum.photos/seed/ingredients/600/400" 
                alt="Premium Ingredients" 
                className="rounded-2xl shadow-lg object-cover w-full h-64"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2 space-y-4">
              <h2 className="text-3xl font-bold text-[#2d241e]">Our Philosophy</h2>
              <p className="text-[#6b5a4e] leading-relaxed">
                We believe that great food starts with great ingredients. That's why we source our chocolate from Belgium, our milk from New Zealand, and our coffee beans from the best regions around the world. Every donut is hand-crafted with care, ensuring that every bite is a moment of pure joy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
