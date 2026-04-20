export default function WhyPrePlan() {
  return (
    <section className="py-20 bg-[#f3efeb]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-[#485147]">
            <span className="font-nib">Why should I </span>
            <strong className="text-[#485147]">pre-plan?</strong>
          </h2>
          <p className="mt-6 text-[#785e53] max-w-2xl mx-auto text-lg">
            Pre-planning provides you with peace of mind, comfort for you and your family and your last wishes to be recorded and honored without the hassle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative">
          {/* Card 1 */}
          <div className="bg-[#485147] rounded-3xl p-10 text-white relative overflow-hidden">
            <h3 className="text-3xl md:text-4xl mb-6">
              <span className="font-nib italic">For</span>
              <br />
              <strong>peace</strong> <span className="font-nib">of</span>
              <br />
              <span className="font-nib">mind</span>
            </h3>
            <p className="text-white/90 mb-6">
              Recording after life wishes and organizing personal information will give you and your loved ones peace of mind. The conversation about after-life planning can be therapeutic and empowering. When it's time, you'll be ready.
            </p>
            <div className="border-t border-white/20 pt-6">
              <h4 className="font-nib text-xl mb-3">We're here to help you.</h4>
              <p className="text-white/90 text-sm">
                We've created a step-by-step Funeral Pre-Planning Guide to ensure your affairs are in order.{" "}
                <a href="#" className="underline hover:no-underline">Create Your Plan Today</a> for peace of mind tomorrow.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#485147] rounded-3xl p-10 text-white relative overflow-hidden">
            <h3 className="text-3xl md:text-4xl mb-6">
              <span className="font-nib italic">So you can</span>
              <br />
              <span className="font-nib">be</span>
              <br />
              <strong className="text-[#b4944d]">remembered</strong>
            </h3>
            <p className="text-white/90 mb-6">
              When we pass, we continue to live on through memories. Make it easier for your family by putting your wishes in writing of how you would like your life to be honored and celebrated. Do you want a service? A simple cremation?
            </p>
            <div className="border-t border-white/20 pt-6">
              <h4 className="font-nib text-xl mb-3">How would you like to be remembered?</h4>
              <p className="text-white/90 text-sm">
                Our Funeral Pre-Planning Guide allows you to record your final wishes and share them with loved ones of your choice—
                <a href="#" className="underline hover:no-underline">Create Your Plan Today</a>
              </p>
            </div>

            {/* Decorative flowers */}
            <div className="absolute -right-8 -bottom-8 opacity-30">
              <img
                src="https://ext.same-assets.com/2610836253/134350737.webp"
                alt=""
                className="w-48"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#485147] text-white px-8 py-4 rounded-full hover:opacity-90 transition-opacity font-semibold">
            See Our Pre-planning FAQs
          </button>
        </div>
      </div>
    </section>
  );
}
