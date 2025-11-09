import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const gallery = [
    {
      before: 'images/before.jpg',
      after: 'images/after.jpg',
      title: 'Exterior Complete Detail',
      description: 'Full wash, polish, and paint protection',
    },
    {
      before: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: 'Wheel & Tire Care',
      description: 'Professional degreasing and protection application',
    },
    {
      before: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: 'Premium Interior Clean',
      description: 'Deep cleaning, upholstery care, and leather conditioning',
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
    setSliderPosition(50);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    setSliderPosition(50);
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setSliderPosition(50);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const currentImage = gallery[activeIndex];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-gray-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-slate-800 font-bold">
              Our Projects
            </p>
          </div>

          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 px-4 text-navy leading-tight">
            See the <span className="text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text">Difference</span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-muted max-w-3xl mx-auto mt-6 px-4 leading-relaxed">
            Drag the slider to see the dramatic transformation our detailing services deliver
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-8">
          <div className="relative bg-card-bg rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
            <div
              ref={containerRef}
              className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] cursor-ew-resize select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="absolute inset-0">
                <img
                  src={currentImage.before}
                  alt="Before detailing"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                  <span className="font-bold text-white text-sm">BEFORE</span>
                </div>
              </div>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentImage.after}
                  alt="After detailing"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full px-4 py-2 shadow-lg">
                  <span className="font-bold text-navy text-sm">AFTER</span>
                </div>
              </div>

              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-10"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-ew-resize hover:scale-110 transition-transform duration-200">
                  <div className="w-6 h-6 bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full flex items-center justify-center">
                    <div className="flex space-x-0.5">
                      <div className="w-0.5 h-3 bg-white rounded-full"></div>
                      <div className="w-0.5 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-navy/80 backdrop-blur-sm rounded-full px-6 py-2 shadow-lg">
                <span className="text-white text-sm font-medium">← Drag to compare →</span>
              </div>

              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-navy rounded-full p-3 transition-all duration-200 z-20 shadow-lg hover:shadow-xl hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-navy rounded-full p-3 transition-all duration-200 z-20 shadow-lg hover:shadow-xl hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 text-center border-t border-gray-200">
              <h3 className="font-bold text-xl text-navy mb-2">
                {currentImage.title}
              </h3>
              <p className="text-muted">
                {currentImage.description}
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-6 space-x-3">
            {gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-200 rounded-full ${
                  index === activeIndex
                    ? 'w-8 h-3 bg-gradient-to-r from-[#e67500] to-[#ff7b00]'
                    : 'w-3 h-3 bg-gray-400 hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="#packages"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#e67500] to-[#ff7b00] text-navy font-bold text-lg rounded-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <span>View Gallery</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
