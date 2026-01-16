import Image from "next/image";

const AboutPage = () => {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">About Our Library</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A place where knowledge grows, imagination expands, and readers
            connect with the power of books.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="relative h-[380px] rounded-xl overflow-hidden shadow">
            <Image
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
              alt="Library"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Why Choose Our Library?
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Our library is built for readers who love learning and exploring
              new ideas. We offer a wide range of books including technology,
              history, fiction, and self-development.
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Whether you are a student, developer, or casual reader, our goal
              is to provide easy access to quality books that inspire growth and
              creativity.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li>📚 Large collection of books</li>
              <li>🌍 Knowledge from different fields</li>
              <li>🚀 Easy and modern reading experience</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
