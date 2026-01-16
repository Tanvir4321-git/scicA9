const stats = [
  {
    value: "10,000+",
    label: "Books Available",
  },
  {
    value: "5,000+",
    label: "Active Readers",
  },
  {
    value: "120+",
    label: "Authors",
  },
  {
    value: "24/7",
    label: "Access Anytime",
  },
];

const LibraryStats = () => {
  return (
    <section className="py-16 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-center">
          {stats.map((item, index) => (
            <div key={index}>
              <h3 className="text-4xl font-bold text-white mb-2">
                {item.value}
              </h3>
              <p className="text-blue-100">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LibraryStats;
