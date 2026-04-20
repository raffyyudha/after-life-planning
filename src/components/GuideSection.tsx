export default function GuideSection() {
  return (
    <section className="py-20 bg-[#f3efeb] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl text-[#485147] mb-6">
          <span className="font-nib">We're here to guide,</span>
          <br />
          <strong className="text-[#485147]">not direct</strong>
        </h2>

        <button className="mt-8 bg-[#ffcaa4] hover:bg-[#f5bc92] text-[#485147] font-semibold px-8 py-4 rounded-full transition-colors">
          We're here to help 24/7
        </button>
      </div>

      {/* Landscape illustration */}
      <div className="mt-12 relative h-64 bg-gradient-to-b from-[#f3efeb] via-[#d4c4a8] to-[#b89692] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://ext.same-assets.com/2610836253/50086979.webp')] bg-cover bg-center opacity-80" />
      </div>
    </section>
  );
}
