export default function LocationsSection() {
  const locations = [
    {
      name: "Oregon",
      company: "AFTER OR1 LLC; DBA AFTER CREMATION",
      address: "6645 NE 78th CT., C-3\nPortland, Oregon 97218-2823",
      license: "FE-8952",
      counties: ["Clackamas", "Clark", "Marion", "Multnomah", "Washington"],
      map: "https://ext.same-assets.com/2610836253/993574608.svg",
    },
    {
      name: "Arizona",
      company: "AFTER AZ1 LLC",
      address: "3960 East Palm Street Building 5\nMesa, AZ 85215",
      license: "EST-00874",
      counties: ["Gila", "Maricopa", "Pima", "Pinal"],
      map: "https://ext.same-assets.com/2610836253/3983046191.svg",
    },
    {
      name: "California",
      company: "AFTER CREMATION CA1 INC",
      address: "999 Corporate Drive Suite 100,\nOffice 120,\nLadera Ranch, CA 92694",
      license: "FD 2487",
      counties: ["Los Angeles", "Orange County", "Riverside", "San Bernardino", "San Diego", "Ventura"],
      map: "https://ext.same-assets.com/2610836253/1840209222.svg",
    },
  ];

  return (
    <section className="py-20 bg-[#bba2a4]">
      {/* Large A decoration */}
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-8">
          <span className="font-nib text-[180px] text-[#785e53]/30 leading-none">A</span>
          <div className="w-full h-px bg-[#785e53]/40 -mt-20 relative">
            <div className="absolute -right-2 -top-1 w-3 h-3 bg-[#785e53]/40 rounded-full" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-[#f3efeb] rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl text-center text-[#485147] mb-12">
            <span className="font-nib">Locations we </span>
            <strong className="text-[#485147]">serve</strong>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {locations.map((location) => (
              <div key={location.name} className="border-t border-[#485147]/20 pt-6">
                <img
                  src={location.map}
                  alt={`${location.name} map`}
                  className="w-full h-40 object-contain mb-4"
                />
                <h3 className="font-nib text-2xl text-[#485147] mb-2">{location.name}</h3>
                <p className="text-xs text-[#485147] uppercase tracking-wide mb-4">{location.company}</p>

                <div className="space-y-3 text-sm">
                  <div className="flex gap-4">
                    <span className="text-[#785e53] font-semibold w-20">Address</span>
                    <span className="text-[#485147] whitespace-pre-line">{location.address}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[#785e53] font-semibold w-20">License Number</span>
                    <span className="text-[#485147]">{location.license}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[#785e53] font-semibold w-20">Counties Served</span>
                    <span className="text-[#485147]">
                      {location.counties.map((county, i) => (
                        <span key={county}>
                          <a href="#" className="underline hover:no-underline">{county}</a>
                          {i < location.counties.length - 1 && ", "}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[#785e53] font-semibold w-20">General Price List</span>
                    <a href="#" className="text-[#485147] underline hover:no-underline">View</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
