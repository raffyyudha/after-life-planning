export default function Hero() {
  return (
    <section className="pt-24 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[500px]">
          <div className="z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
              <span className="font-nib italic text-[#485147]">It's good</span>
              <br />
              <span className="text-[#485147]">to <strong>have a plan.</strong></span>
              <br />
              <span className="text-[#485147]">We make it </span>
              <span className="font-nib italic text-[#485147]">easy</span>
              <span className="text-[#485147]">.</span>
            </h1>
            <p className="mt-6 text-[#485147] text-lg max-w-md">
              Our free guide allows you to create a custom end-of-life plan on your own terms.
            </p>
            <button className="mt-8 bg-[#ffcaa4] hover:bg-[#f5bc92] text-[#485147] font-semibold px-8 py-4 rounded-full transition-colors">
              Create My Plan
            </button>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#ffcaa4] rounded-full opacity-80" />
            <img
              src="https://ext.same-assets.com/2610836253/2255309591.png"
              alt="Funeral Pre-Planning Guide"
              className="relative z-10 w-72 md:w-80 shadow-xl rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Decorative landscape */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#d4c4a8] to-transparent" />
    </section>
  );
}
