const services = [
  {
    title: "Weddings & receptions",
    text: "Full buffets with live counters for the wedding dinner, reception and family meals.",
  },
  {
    title: "Engagement, sangeet & mehendi",
    text: "Lighter menus with chaat, snacks and mocktail counters.",
  },
  {
    title: "Dal baati churma",
    text: "Our speciality: baati baked fresh, panchmel dal and three kinds of churma, in desi ghee.",
  },
  {
    title: "Griha pravesh & religious functions",
    text: "Prasad and bhandara-style meals for pujas and religious functions.",
  },
  {
    title: "Birthdays & anniversaries",
    text: "Smaller menus for family functions, from 50 guests.",
  },
  {
    title: "Office & corporate events",
    text: "Lunch, dinner and tea for meetings and annual functions.",
  },
];

export default function HomeServices() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-3 gap-10">
        <div>
          <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">What we cater</h2>
          <p className="mt-3 text-[#5C4D45] leading-relaxed">
            Tell us the occasion, the date and roughly how many guests. We plan the menu with you, cook, set
            up the counters and serve.
          </p>
        </div>
        <ul className="lg:col-span-2 grid sm:grid-cols-2 gap-x-10">
          {services.map((s) => (
            <li key={s.title} className="py-5 border-t border-black/10">
              <h3 className="font-sans text-base font-semibold text-[#1E1A1A]">{s.title}</h3>
              <p className="mt-1 text-sm text-[#5C4D45] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
