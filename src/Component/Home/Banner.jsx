const Banner = () => {
  return (
    <section
      className="relative h-[70vh] w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Explore a World of Knowledge
        </h1>

        <p className="text-base md:text-lg text-gray-200 mb-6">
          Read thousands of books online. Learn, grow, and expand your imagination
          with our digital library.
        </p>

        <button className="px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 transition font-semibold">
          Browse Books
        </button>
      </div>
    </section>
  );
};

export default Banner;
