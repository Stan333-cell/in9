import { CheckCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    'Premium products for exceptional results',
    'Team of specialists with vast experience',
    'Advanced detailing techniques',
    '100% satisfaction guarantee',
    'Excellence in every detail',
    'We transform vehicles with precision and dedication',
  ];

  const statistics = [
    {
      number: '5+',
      label: 'Years Experience',
    },
    {
      number: '500+',
      label: 'Happy Clients',
    },
    {
      number: '100%',
      label: 'Satisfaction',
    },
  ];

  const handleLearnMore = () => {
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="why-choose-us" className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <div className="relative z-10">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-6 sm:mb-8 lg:mb-10 group">
              <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[600px] bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src="/videos/hero.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-500"></div>
              </div>

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 lg:top-6 lg:left-6 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-2 shadow-lg">
                <span className="font-semibold text-navy text-xs sm:text-sm">
                  Our Process
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {statistics.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 text-center shadow-lg hover:shadow-2xl border border-gray-200 hover:border-[#ff7b00]/60 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="font-bold text-lg sm:text-xl lg:text-2xl text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted text-xs sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="inline-block bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
              <p className="text-xs sm:text-sm uppercase tracking-widest text-navy font-bold">
                Why Choose Us
              </p>
            </div>

            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 sm:mb-8 leading-tight text-navy">
              It's not just detailing.{' '}
              <span className="text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text">
                It's automotive artistry.
              </span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-gray-700 mb-8 sm:mb-10 lg:mb-12 leading-relaxed">
              Innovative Mobile Detailing was born from a passion for automobiles and a desire to
              provide detailing services that exceed expectations. With a team of dedicated
              specialists using the most advanced techniques in the industry, we transform
              every vehicle into a work of art.
            </p>

            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 lg:mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start transition-all duration-300 hover:translate-x-2"
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#ff7b00] mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleLearnMore}
              className="w-full sm:w-auto bg-gradient-to-r from-[#e67500] to-[#ff7b00] hover:from-yellow-500 hover:to-orange-600 text-navy font-bold px-10 py-5 rounded-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-1 text-sm sm:text-base"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
