import Link from "next/link";
import {
  FaBook,
  FaCode,
  FaLandmark,
  FaFlask,
  FaBriefcase,
  FaChild,
} from "react-icons/fa";

const categories = [
  {
    name: "Fiction",
    icon: <FaBook size={26} />,
    link: "/categories/fiction",
  },
  {
    name: "Programming",
    icon: <FaCode size={26} />,
    link: "/categories/programming",
  },
  {
    name: "History",
    icon: <FaLandmark size={26} />,
    link: "/categories/history",
  },
  {
    name: "Science",
    icon: <FaFlask size={26} />,
    link: "/categories/science",
  },
  {
    name: "Business",
    icon: <FaBriefcase size={26} />,
    link: "/categories/business",
  },
  {
    name: "Children",
    icon: <FaChild size={26} />,
    link: "/categories/children",
  },
];

const BookCategories = () => {
  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Browse by Categories
          </h2>
          <p className="text-gray-600">
            Find books based on your interests
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat, index) => (
            <Link
              key={index}
              href={cat.link}
              className="group bg-white rounded-xl p-6 text-center shadow hover:shadow-md transition"
            >
              <div className="text-blue-600 mb-3 flex justify-center group-hover:scale-110 transition">
                {cat.icon}
              </div>
              <h3 className="font-semibold">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookCategories;
