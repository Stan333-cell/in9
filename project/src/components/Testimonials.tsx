import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'Capitol Hill',
      vehicle: '2021 Tesla Model 3',
      service: 'Premium Detail',
      rating: 5,
      text: 'Absolutely incredible service! They came to my office and my car looked brand new when they were done. Worth every penny.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'James Rodriguez',
      location: 'Ballard',
      vehicle: '2019 BMW X5',
      service: 'Ultimate Detail',
      rating: 5,
      text: 'I have tried three other detailing services in Seattle, but Innovative is hands down the best. Professional, thorough, and convenient.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Emily Chen',
      location: 'Queen Anne',
      vehicle: '2020 Honda CR-V',
      service: 'Interior Deep Clean',
      rating: 5,
      text: 'My car interior was a disaster with two kids. They transformed it completely. I cannot believe how clean it is now!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
  ];

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`text-center mb-16 sm:mb-20 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              Testimonials
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 leading-tight">
            Trusted by 500+ <span className="text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text">Seattle Drivers</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#e67500] to-[#ff7b00] mx-auto mb-8 rounded-full"></div>

          <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Real stories from real people who chose excellence for their vehicles.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-xl hover:shadow-2xl border-2 border-gray-100 hover:border-[#ff7b00] transition-all duration-500 transform hover:-translate-y-3 group ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#ff7b00] fill-[#ff7b00]" />
                ))}
              </div>

              <p className="text-gray-800 text-base leading-relaxed mb-8 italic font-medium">
                "{testimonial.text}"
              </p>

              <div className="border-t-2 border-gray-200 pt-6">
                <div className="flex items-center mb-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover mr-4 border-3 border-gray-200 group-hover:border-[#ff7b00] transition-all duration-300"
                  />
                  <div>
                    <div className="font-bold text-navy text-base group-hover:text-[#ff7b00] transition-colors duration-300">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </div>
                <div className="bg-gray-100 rounded-lg px-4 py-2 inline-block">
                  <p className="text-xs text-gray-600">
                    <span className="font-semibold text-gray-700">{testimonial.vehicle}</span> • {testimonial.service}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: '450ms' }}>
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl px-8 py-6 shadow-xl border-2 border-gray-200 hover:border-[#ff7b00] hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-6 h-6 mr-3"
              />
              <span className="font-bold text-navy text-base">Google Reviews</span>
            </div>
            <div className="hidden sm:block text-gray-300 font-bold">•</div>
            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#ff7b00] fill-[#ff7b00]" />
                ))}
              </div>
              <span className="font-bold text-navy text-lg">5.0</span>
              <span className="text-gray-600 text-sm font-medium">(500+ reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
