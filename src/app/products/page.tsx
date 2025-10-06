import ProductCard from "@/components/ProductCard";

const products = [
  { name: "iPhone 17 Pro Max", price: "PKR 549,999", image: "/17.jpg" },
  { name: "iPhone 16", price: "PKR 429,999", image: "/16.jpg" },
  { name: "iPhone 15 Pro", price: "PKR 369,999", image: "/15.jpg" },
];

export default function ProductsPage() {
  return (
    <section className="p-10 text-center">
      <h1 className="text-4xl font-bold text-orange-500 mb-8">Our iPhone Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}