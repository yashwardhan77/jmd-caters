const points = [
  {
    title: "You deal with the owners",
    text: "One of the three of us handles your booking, from the first call to the last plate.",
  },
  {
    title: "Pure veg, cooked in desi ghee",
    text: "We cook only vegetarian food, with branded oil, desi ghee and RO water.",
  },
  {
    title: "A clear per-plate price",
    text: "Before you book, you get a per-plate price for your final menu, so there are no surprises later.",
  },
  {
    title: "Tasting for big bookings",
    text: "For 300 or more guests, come and taste the food at our kitchen before you decide.",
  },
];

export default function WhyChooseUs({ city }: { city: string }) {
  return (
    <section className="py-16 sm:py-20 bg-[#3F0B0B] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-royal text-3xl font-bold text-[#FBF3E0]">Why families in {city} book us</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((p, i) => (
            <div key={p.title} className="border-t border-white/20 pt-5">
              <span className="text-sm text-[#E7C970]">0{i + 1}</span>
              <h3 className="mt-2 font-sans text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
