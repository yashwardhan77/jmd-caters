/** Simple header for inner pages: title and one line of context. */
export default function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="bg-[#F3ECE0] border-b border-black/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h1 className="font-royal text-3xl sm:text-4xl font-bold text-[#3F0B0B]">{title}</h1>
        <p className="mt-3 max-w-2xl text-[#5C4D45] text-base leading-relaxed">{intro}</p>
      </div>
    </div>
  );
}
