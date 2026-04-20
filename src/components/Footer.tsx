export default function Footer() {
  return (
    <footer className="bg-[#bba2a4] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div>
            <h4 className="font-nib text-xl text-[#485147] mb-4">Company</h4>
            <ul className="space-y-2 text-[#485147]">
              <li><a href="#" className="hover:underline">After Services, Inc.</a></li>
              <li><a href="#" className="hover:underline">About</a></li>
              <li><a href="#" className="hover:underline">Licenses</a></li>
              <li><a href="#" className="hover:underline">Send a message</a></li>
              <li><a href="#" className="hover:underline">support@after.com</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-nib text-xl text-[#485147] mb-4">Immediate Service</h4>
            <ul className="space-y-2 text-[#485147]">
              <li><a href="#" className="hover:underline">Service Areas</a></li>
              <li><a href="#" className="hover:underline">Pricing</a></li>
              <li><a href="#" className="hover:underline">FAQ</a></li>
              <li><a href="#" className="hover:underline">Hospice Care Resources</a></li>
              <li><a href="#" className="hover:underline">Local Funeral Homes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-nib text-xl text-[#485147] mb-4">Pre-plan Service</h4>
            <ul className="space-y-2 text-[#485147]">
              <li><a href="#" className="hover:underline">Service Areas</a></li>
              <li><a href="#" className="hover:underline">Pricing</a></li>
              <li><a href="#" className="hover:underline">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-nib text-xl text-[#485147] mb-4">See our Resources</h4>
            <ul className="space-y-2 text-[#485147]">
              <li><a href="#" className="hover:underline">Articles</a></li>
              <li><a href="#" className="hover:underline">Obituaries</a></li>
              <li><a href="#" className="hover:underline">Pre-planning Guide</a></li>
              <li><a href="#" className="hover:underline">Affiliate Partner Sign Up</a></li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-[#485147] rounded-3xl p-8 md:p-12 mb-12">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="text-white">
              <h3 className="font-nib text-3xl md:text-4xl italic">
                Get in<br />touch<br />with us
              </h3>
            </div>

            <div className="bg-[#f3efeb] rounded-2xl p-6 text-center">
              <h4 className="font-nib text-xl text-[#485147] mb-4">A loved one has passed</h4>
              <button className="bg-[#ffcaa4] hover:bg-[#f5bc92] text-[#485147] font-semibold px-6 py-3 rounded-full transition-colors">
                Arrange a cremation
              </button>
            </div>

            <div className="bg-[#f3efeb] rounded-2xl p-6 text-center">
              <h4 className="font-nib text-xl text-[#485147] mb-4">Plan for the future</h4>
              <button className="bg-white border-2 border-[#485147] text-[#485147] font-semibold px-6 py-3 rounded-full hover:bg-[#485147] hover:text-white transition-colors">
                Pre-plan a cremation
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-[#485147] text-sm">
          <p>
            Copyright © 2020-2026 · After Services, Inc. · {" "}
            <a href="#" className="hover:underline">Terms of Service</a> · {" "}
            <a href="#" className="hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
