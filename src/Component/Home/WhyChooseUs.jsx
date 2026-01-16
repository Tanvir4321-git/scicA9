import { FaBookOpen, FaSearch, FaGlobe, FaWallet } from "react-icons/fa";

const features = [
  {
    title: "Huge Book Collection",
    desc: "Thousands of books across different categories and genres.",
    icon: <FaBookOpen size={28} />,
  },
  {
    title: "Access Anywhere",
    desc: "Read books anytime, anywhere on any device.",
    icon: <FaGlobe size={28} />,
  },
  {
    title: "Smart Search",
    desc: "Find your favorite books quickly with powerful search.",
    icon: <FaSearch size={28} />,
  },
  {
    title: "Affordable Prices",
    desc: "Get quality books at prices everyone can afford.",
    icon: <FaWallet size={28} />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Why Choose Our Library
          </h2>
          <p className="text-gray-600">
            Everything you need to enjoy reading in one place
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-xl text-center shadow hover:shadow-md transition"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
