export default function GalleryPage() {
  const images = ["117.jpg", "116.jpg", "115.jpg"];
  return (
    <section className="p-10 text-center">
      <h1 className="text-4xl font-bold text-orange-500 mb-8">Gallery</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {images.map((src, i) => (
          <img key={i} src={src} alt="iPhone" className="rounded-xl shadow-lg hover:scale-105 transition" />
        ))}
      </div>
    </section>
  );
}