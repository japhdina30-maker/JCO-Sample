import { Link } from 'react-router-dom';

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'The Secret Behind Our Al Capone Donut',
      excerpt: 'Discover the story and the premium ingredients that make our signature Al Capone donut a fan favorite.',
      date: 'Oct 15, 2023',
      category: 'Behind the Scenes',
      img: 'almond'
    },
    {
      id: 2,
      title: 'New Seasonal Flavors Arriving This Winter',
      excerpt: 'Get ready for a cozy winter with our new limited-edition donut and coffee pairings.',
      date: 'Nov 02, 2023',
      category: 'New Products',
      img: 'winter'
    },
    {
      id: 3,
      title: 'J.CO Community: Giving Back to Local Schools',
      excerpt: 'Read about our recent initiative to support local education programs through our weekend sales.',
      date: 'Sep 28, 2023',
      category: 'Community',
      img: 'community'
    }
  ];

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#2d241e] mb-6">J.CO Blog</h1>
          <p className="text-[#6b5a4e] max-w-2xl mx-auto text-lg">
            Stay updated with the latest news, events, and behind-the-scenes stories from the world of J.CO.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#e6dfd8] hover:shadow-xl transition-shadow flex flex-col">
              <img 
                src={`https://picsum.photos/seed/${post.img}/600/400`} 
                alt={post.title} 
                className="w-full h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 mb-4 text-sm text-[#6b5a4e]">
                  <span className="bg-orange-50 text-[#f97316] px-3 py-1 rounded-full font-medium">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="text-2xl font-bold text-[#2d241e] mb-3">{post.title}</h2>
                <p className="text-[#6b5a4e] mb-6 flex-grow">{post.excerpt}</p>
                <Link to="#" className="text-[#f97316] font-bold hover:underline">Read More &rarr;</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
