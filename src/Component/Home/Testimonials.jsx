const testimonials = [
  {
    name: "John Doe",
    role: "Student",
    quote:
      "This online library completely changed the way I read books. Clean UI and great collection!",
  },
  {
    name: "Sarah Smith",
    role: "Developer",
    quote:
      "I love how easy it is to find programming books here. Highly recommended!",
  },
  {
    name: "Michael Lee",
    role: "Researcher",
    quote:
      "A perfect place for readers who want quality books and smooth experience.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            What Our Readers Say
          </h2>
          <p className="text-gray-600">
            Trusted by thousands of readers worldwide
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
            >
              <p className="text-gray-600 mb-4">
                “{item.quote}”
              </p>
              <h4 className="font-semibold">{item.name}</h4>
              <span className="text-sm text-gray-500">
                {item.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
