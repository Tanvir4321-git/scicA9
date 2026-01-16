import Link from "next/link";

const CTA = () => {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Start Reading Today
        </h2>
        <p className="text-blue-100 mb-8">
          Join our digital library and explore thousands of books anytime,
          anywhere.
        </p>

        <Link
          href="/signup"
          className="inline-block bg-white text-blue-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
};

export default CTA;
