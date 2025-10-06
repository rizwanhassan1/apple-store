export default function Testimonials() {
  const reviews = [
    { name: "M. Zain", comment: "Best Apple store! Got my iPhone 15 in 2 days." },
    { name: "Aliyan Hassan", comment: "Excellent service and genuine products." },
    { name: "Umar Waqas", comment: "Loved the packaging and fast response!" },
  ];

  return (
    <section className="bg-black py-16 text-center">
      <h2 className="text-3xl font-bold text-orange-500 mb-10">What Our Customers Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {reviews.map((r, i) => (
          <div key={i} className="bg-gray-900 p-6 rounded-xl border border-orange-500">
            <p className="text-gray-300 mb-3">“{r.comment}”</p>
            <h4 className="text-orange-400 font-semibold">{r.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}