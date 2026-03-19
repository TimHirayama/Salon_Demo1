export default function Testimonials() {
  const images = [
    "https://silk-beauty.shop/wp-content/uploads/2023/09/20230209_1158172-225x300.jpg",
    "https://silk-beauty.shop/wp-content/uploads/2023/09/eee8-300x253.jpg",
    "https://silk-beauty.shop/wp-content/uploads/2023/09/1671181458584-300x225.jpg",
    "https://silk-beauty.shop/wp-content/uploads/2023/09/eee13-293x300.jpg",
    "https://silk-beauty.shop/wp-content/uploads/2023/09/IMG_9253-215x300.jpg",
    "https://silk-beauty.shop/wp-content/uploads/2023/09/eee3-300x260.jpg",
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 tracking-wider">
          施術案例與顧客評價
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {images.map((img, idx) => (
            <div key={idx} className="aspect-w-3 aspect-h-4 md:aspect-w-1 md:aspect-h-1 overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <img
                src={img}
                alt={`施術案例 ${idx + 1}`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://silk-beauty.shop/customer/"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-gold text-gold font-semibold rounded-full hover:bg-gold hover:text-white transition-colors duration-300"
          >
            觀看更多施術案例與評價
          </a>
        </div>
      </div>
    </section>
  );
}
