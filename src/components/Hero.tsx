export default function Hero() {
  return (
    <section className="relative bg-[url('/assets/images/banner.jpg')] bg-cover bg-center h-[80vh] flex flex-col items-center justify-center text-center bg-pink-100">
      <div className="bg- p-10 rounded-2xl backdrop-blur-sm">
        <h2 className="text-5xl font-bold text-black-500 mb-4">Welcome to iStore Pro</h2>
        <p className="text-orange-300 max-w-lg">
          Discover the newest Apple iPhones with premium support and best prices.
        </p>
      </div>
    </section>
  );
}