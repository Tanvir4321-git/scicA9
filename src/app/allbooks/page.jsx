import Image from "next/image";
import Link from "next/link";

const AllBooks = async () => {
  const res = await fetch("https://scica9.vercel.app/data.json", {
    cache: "no-store",
  });
  const books = await res.json();

  return (
    <section className="px-6 md:px-12 lg:px-20 py-12">
      {/* Page Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          All Books Collection
        </h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Explore our complete library collection. Find books that inspire,
          educate, and entertain you.
        </p>
      </div>

      {/* Books Grid */}
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
          >
            {/* Image */}
            <div className="relative h-56 w-full">
              <Image
                src={book.image}
                alt={book.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold text-gray-900">
                {book.name}
              </h3>

              <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {book.shortDescription}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-indigo-600 font-bold">
                  ${book.price}
                </span>

                <Link
                  href={`/allbooks/${book.id}`}
                  className="text-sm font-medium text-indigo-600 hover:underline"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllBooks;
