const Banner = () => {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10">
        {/* Text Side */}
        <div className="flex-1">
          <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
            🚀 Best in Class Digital Assets
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mt-2 mb-4">
            Supercharge Your <br />
            <span className="text-primary">Digital Workflow</span>
          </h1>
          <p className="text-gray-500 text-sm md:text-base max-w-md mb-3 leading-relaxed">
            Access premium tools, design assets, automation software — all in one place. Stop switching between apps and start creating faster today.
          </p>
          <p className="text-gray-700 font-semibold text-sm mb-8">10,000+ Products Available</p>
          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary text-white px-8 rounded-full shadow-md hover:scale-105 transition-transform">
              Explore Products
            </button>
            <button className="btn btn-outline border-gray-300 text-gray-700 rounded-full px-8 hover:scale-105 transition-transform">
              ▶ Watch Demo
            </button>
          </div>
        </div>

        {/* Image Side */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="w-72 h-64 md:w-[420px] md:h-72 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&auto=format&fit=crop"
              alt="Digital Workflow"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;