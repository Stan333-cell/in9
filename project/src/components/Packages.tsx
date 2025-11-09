import { Check, Star } from 'lucide-react';

export default function Packages() {
  const packages = [
    {
      name: 'Express Detail',
      price: '$99',
      popular: false,
      cta: 'Book Quick Wash',
      features: [
        'Exterior hand wash with premium soap',
        'Professional wheel & tire cleaning',
        'Interior vacuum and surface wipe-down',
        'Streak-free window cleaning inside & out',
        'Fresh scent application',
      ],
    },
    {
      name: 'Premium Detail',
      price: '$199',
      popular: true,
      cta: 'Get Full Interior + Exterior',
      features: [
        'Everything in Express Detail',
        'Clay bar treatment removes contaminants',
        'Premium wax keeps your car shining for weeks',
        'Deep interior clean restores like-new feel',
        'Leather conditioning prevents cracking',
        'Engine bay cleaning for resale value',
      ],
    },
    {
      name: 'Ultimate Detail',
      price: '$349',
      popular: false,
      cta: 'Transform My Car',
      features: [
        'Everything in Premium Detail',
        'Paint correction removes swirls and scratches',
        'Ceramic coating protects paint for 6+ months',
        'Headlight restoration improves visibility',
        'Pet hair removal with specialized tools',
        'Odor elimination leaves cabin fresh',
        '6-month shine warranty included',
      ],
    },
  ];

  const handleContactClick = () => {
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="packages" className="relative py-32 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-block bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              Our Packages
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 leading-tight">
            Solutions For <span className="text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text">Every Vehicle</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#e67500] to-[#ff7b00] mx-auto mb-8 rounded-full"></div>

          <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Transparent pricing. No hidden fees. Choose the package that matches your needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 lg:p-10 transition-all duration-500 ${
                pkg.popular
                  ? 'bg-gradient-to-br from-[#ff7b00]/10 to-[#e67500]/5 border-3 border-[#ff7b00] shadow-2xl lg:scale-110 hover:shadow-2xl hover:shadow-[#ff7b00]/30'
                  : 'bg-white border-2 border-gray-200 shadow-lg hover:shadow-2xl hover:shadow-[#ff7b00]/20 hover:border-[#ff7b00]/50'
              } hover:-translate-y-3`}
            >
              {pkg.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 px-6 py-2.5 bg-gradient-to-r from-[#e67500] to-[#ff7b00] text-white font-bold rounded-full text-sm uppercase tracking-wider shadow-lg flex items-center space-x-2">
                  <Star className="w-4 h-4 fill-white" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-navy mb-4">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-5xl font-bold text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text">
                    {pkg.price}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-[#e67500] to-[#ff7b00] rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-gray-700 text-base leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleContactClick}
                className={`gloss-effect w-full py-5 rounded-xl font-bold text-base transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-[#e67500] to-[#ff7b00] text-white hover:shadow-2xl hover:shadow-[#ff7b00]/40 hover:scale-105'
                    : 'bg-navy text-white hover:bg-[#1a2942] hover:scale-105 hover:shadow-xl'
                }`}
              >
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-2xl p-8 lg:p-10 shadow-xl">
            <div className="flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-white mr-3" strokeWidth={3} />
              <h3 className="text-2xl font-bold text-white">Satisfaction Guaranteed or We'll Re-Detail for Free</h3>
            </div>
            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Every vehicle is unique. We offer fully customized care plans tailored to your specific needs and budget.
            </p>
            <button
              onClick={handleContactClick}
              className="inline-block bg-white text-[#ff7b00] px-12 py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Get a Custom Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
