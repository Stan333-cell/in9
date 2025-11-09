import { ArrowRight, CheckCircle, Clock, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="videos/hero.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-black/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-navy/40 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Your Car. Showroom Shine.
            <span className="block bg-gradient-to-r from-[#D4AF37] to-[#ff7b00] bg-clip-text text-transparent mt-2">
              Delivered to Your Driveway.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            Premium mobile detailing that brings professional-grade results to your location—convenience meets craftsmanship.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-white">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-[#ff7b00]" />
              <span className="text-sm font-medium">Same-Day Appointments</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-[#ff7b00]" />
              <span className="text-sm font-medium">Licensed Professionals</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-[#ff7b00]" />
              <span className="text-sm font-medium">100% Satisfaction</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="gloss-effect inline-flex items-center justify-center space-x-2 px-10 py-5 bg-gradient-to-r from-[#e67500] to-[#ff7b00] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#ff7b00]/30 transition-all transform hover:scale-105"
            >
              <span>Get Your Free Quote</span>
              <ArrowRight size={22} />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center space-x-2 px-10 py-5 bg-white/10 backdrop-blur-md text-white font-semibold text-lg rounded-xl border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all"
            >
              <span>See Our Work</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
