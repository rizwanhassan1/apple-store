export default function ContactPage() {
  return (
    <section className="p-10 text-center">
      <h1 className="text-4xl font-bold text-orange-500 mb-6">Contact Us</h1>
      <form className="max-w-lg mx-auto space-y-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full p-3 rounded border border-orange-500 text-black"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded border border-orange-500 text-black"
        />
        <textarea
          placeholder="Message"
          className="w-full p-3 rounded border border-orange-500 text-black h-32"
        />
        <button className="bg-orange-500 text-black px-6 py-3 rounded-lg hover:bg-orange-400 font-semibold">
          Send Message
        </button>

        {/* 👇 Contact Info Added Below */}
        <div className="mt-6 text-orange-500">
          <p className="mb-2">
            📞 Mobile: <a href="tel:+923277276019" className="underline hover:text-orange-700">0️⃣3️⃣2️⃣7️⃣-7️⃣2️⃣7️⃣6️⃣0️⃣1️⃣9️⃣</a>
          </p>
          <p>
            📧 Email: <a href="mailto:rizwanhassan335@gmail.com" className="underline hover:text-orange-700">rizwanhassan335@gmail.com</a>
          </p>
        </div>
      </form>
    </section>
  );
}
