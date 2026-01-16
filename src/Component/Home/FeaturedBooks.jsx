import Image from "next/image";
import Link from "next/link";


const FeaturedBooks = () => {

 const books = [
  {
    id: "1",
    name: "The Power of Knowledge",
    shortDescription:
      "An inspiring book that explores how knowledge can change your life.",
    longDescription:
      "The Power of Knowledge is a deep exploration of how learning, reading, and continuous self-improvement can transform your mindset and future. This book dives into real-life examples, philosophical ideas, and practical strategies to help readers grow intellectually and emotionally.",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c",
  },
  {
    id: "2",
    name: "Learning JavaScript",
    shortDescription:
      "A beginner-friendly guide to mastering modern JavaScript.",
    longDescription:
      "Learning JavaScript is a complete guide for beginners and intermediate developers. It covers core concepts, modern ES6+ features, and real-world examples to help you build strong foundations in web development.",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  },
  {
    id: "3",
    name: "History of the World",
    shortDescription:
      "Discover the most important events that shaped our world.",
    longDescription:
      "History of the World takes readers on a journey through ancient civilizations, major wars, cultural revolutions, and political changes that shaped human history. A must-read for history enthusiasts.",
    price: 17.5,
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66",
  },
];



  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Featured Books
          </h2>
          <p className="text-gray-600">
            Explore some of the most popular books from our library
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <div
  key={book.id}
  className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
>
  {/* Image */}
  <div className="relative h-60 w-full">
    <Image
      src={book.image}
      alt={book.name}
      fill
      className="object-cover"
    />
  </div>

  {/* Content */}
  <div className="p-5 flex flex-col flex-1">
    <h3 className="text-xl font-semibold mb-2">
      {book.name}
    </h3>

    <p className="text-gray-600 text-sm mb-4">
      {book.shortDescription}
    </p>

    {/* Footer */}
    <div className="mt-auto flex items-center justify-between">
      <span className="text-lg font-bold text-gray-500">
        ${book.price}
      </span>

     
    </div>
  </div>
</div>

          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBooks;
