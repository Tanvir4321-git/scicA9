import Image from "next/image";
import Link from "next/link";

const BooksDetails = async ({ params }) => {
  const { id } =await params;

  const res = await fetch("https://scica9.vercel.app/data.json", {
    cache: "no-store",
  });
  const books = await res.json();

  const book = books.find((bk) => bk.id === id);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold text-red-600">
          Book not found!
        </h2>
      </div>
    );
  }

  return (
    <section className="px-6 md:px-12 lg:px-20 py-12">
      {/* Back Button */}
      <Link
        href="/allbooks"
        className="inline-block mb-6 text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back to All Books
      </Link>

      {/* Main Content */}
      <div className="grid gap-10 md:grid-cols-2 items-start">
        {/* Image */}
        <div className="relative w-full h-[420px] rounded-xl overflow-hidden shadow">
          <Image
            src={book.image}
            alt={book.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {book.name}
          </h1>

          <p className="text-gray-600 leading-relaxed mb-6">
            {book.longDescription}
          </p>

          <div className="flex items-center justify-between mb-6">
            <span className="text-2xl font-bold text-indigo-600">
              ${book.price}
            </span>

            <span className="text-sm px-3 py-1 bg-gray-100 rounded-full text-gray-600">
              Available
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
              Add to Cart
            </button>

            <button className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BooksDetails;
