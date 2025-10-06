export default function Features() {
  const features = [
    { title: "Original Apple Products", desc: "100% authentic Apple devices with warranty." },
    { title: "Fast Delivery", desc: "Get your phone delivered within 3 days anywhere in Pakistan." },
    { title: "Customer Support", desc: "We’re available 24/7 for your assistance." },
  ];

  return (
    <section className="bg-blue-300 py-16">
      <h2 className="text-3xl font-bold text-center mb-10 text-black-500">Why Choose iStore Pro?</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {features.map((f, i) => (
          <div key={i} className="bg-black p-6 rounded-2xl shadow-md hover:shadow-lg border border-orange-500 transition">
            <h3 className="text-xl font-semibold mb-2 text-orange-400">{f.title}</h3>
            <p className="text-gray-300">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}