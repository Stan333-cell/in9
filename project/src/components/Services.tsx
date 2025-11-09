import { Droplet, Wind, Shield, Paintbrush, Sparkles, Wrench } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Droplet,
      title: 'Exterior Wash & Wax',
      subtitle: 'Shine & Protection',
      description: 'Restore that showroom glow and protect your paint for weeks with our hand wash and premium wax.',
      image: 'images/exterior.jpg',
    },
    {
      icon: Wind,
      title: 'Interior Deep Clean',
      subtitle: 'Fresh & Pristine',
      description: 'Eliminate dirt, stains, and odors—enjoy a cabin that feels brand new every time you drive.',
      image: 'images/interior.jpg',
    },
    {
      icon: Shield,
      title: 'Paint Protection',
      subtitle: 'Long-Lasting Defense',
      description: 'Keep your paint flawless for months with advanced protection against scratches, UV damage, and contaminants.',
      image: 'images/paint.jpg',
    },
    {
      icon: Paintbrush,
      title: 'Leather Steaming',
      subtitle: 'Disinfect & Refresh',
      description: 'Professional steam treatment that sanitizes and revitalizes your leather, removing bacteria and odors.',
      image: 'images/steam.jpg',
    },
    {
      icon: Sparkles,
      title: 'Headlight Restoration',
      subtitle: 'Enhanced Visibility',
      description: 'Drive safer at night with crystal-clear headlights that look great and improve road visibility.',
      image: 'images/headlight.jpg',
    },
    {
      icon: Wrench,
      title: 'Engine Bay Detailing',
      subtitle: 'Under-the-Hood Perfection',
      description: 'Impress at inspections and maintain resale value with a spotless, well-maintained engine compartment.',
      image: 'images/engine.jpg',
    },
  ];

  return (
    <section id="services" className="relative py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              Our Services
            </p>
          </div>

          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 px-4 text-navy leading-tight">
            Premium Detailing <span className="text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text">Excellence</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#e67500] to-[#ff7b00] mx-auto mb-8 rounded-full"></div>

          <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto px-4 leading-relaxed">
            Comprehensive solutions that restore, protect, and maintain your vehicle's beauty
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="relative h-48 sm:h-56 md:h-64 lg:h-72 rounded-2xl overflow-hidden group cursor-pointer hover:shadow-2xl hover:shadow-orange-500/15 transition-all duration-700 hover:scale-105 hover:-translate-y-3"
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/60 to-slate-900/20 group-hover:from-slate-900/75 group-hover:via-slate-900/40 group-hover:to-slate-900/10 transition-all duration-500"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent"></div>
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#e67500] to-[#ff7b00] rounded-xl shadow-lg">
                      <IconComponent className="w-7 h-7 text-white" strokeWidth={2.5} />
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="font-semibold text-[#ff7b00] text-sm mb-1">
                      {service.subtitle}
                    </p>
                    <h3 className="font-bold text-2xl text-white leading-tight">
                      {service.title}
                    </h3>
                  </div>

                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="text-gray-200 text-sm leading-relaxed mb-3">
                      {service.description}
                    </p>
                    <div className="inline-flex items-center text-[#ff7b00] font-semibold text-sm">
                      Learn More
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#ff7b00]/60 rounded-2xl transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-16">
          <a
            href="#packages"
            className="gloss-effect inline-flex items-center px-10 py-5 bg-gradient-to-r from-[#e67500] to-[#ff7b00] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#ff7b00]/30 hover:-translate-y-1 transition-all duration-300"
          >
            View Packages & Pricing
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
