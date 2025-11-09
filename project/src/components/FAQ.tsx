import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: 'Do I need to be around while you detail my car?',
      answer: "Nope! Most of our clients just leave their keys with us and go about their day. We'll text you as soon as we're finished. Easy as that.",
    },
    {
      question: 'How long will it take?',
      answer: 'It depends on what you choose! Express Details take about 1-2 hours, Premium runs 3-4 hours, and our Ultimate package is 5-6 hours. We’ll give you an exact time estimate when you book.',
    },
    {
      question: 'Where do you service?',
      answer: 'We cover all of Seattle and the surrounding areas—Bellevue, Redmond, Kirkland, Renton, you name it. Outside those zones? Just reach out and we’ll see what we can do!',
    },
    {
      question: 'What happens if it rains?',
      answer: 'We bring our own water tanks, so we’re pretty self-sufficient! We might need to plug into a standard outlet for some services, but if that’s not available, we can work around it. Rain or shine, we’ll make it happen.',
    },
    {
      question: 'What if I’m not happy with the results?',
      answer: 'We stand by our work 100%. If something’s not right, just let us know and we’ll come back to fix it—or give you a full refund. Your satisfaction is our guarantee.',
    },
    {
      question: 'Can you handle pet hair and stubborn smells?',
      answer: 'Absolutely! Pet hair removal and odor elimination are included in our Premium and Ultimate packages. We use professional-grade tools that tackle even the toughest messes—your car will smell and look fresh again.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-[#e67500] to-[#ff7b00] rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              FAQ
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 leading-tight">
            Questions? <span className="text-transparent bg-gradient-to-r from-[#e67500] to-[#ff7b00] bg-clip-text">Answers.</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#e67500] to-[#ff7b00] mx-auto mb-8 rounded-full"></div>

          <p className="text-gray-700 text-base sm:text-lg lg:text-xl leading-relaxed px-2">
            Everything you need to know about our mobile detailing service
          </p>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-[#ff7b00] transition-all duration-500 shadow-lg hover:shadow-2xl hover:-translate-y-2"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-base sm:text-lg font-bold text-navy pr-3 sm:pr-4 transition-colors duration-200">
                  {faq.question}
                </h3>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  openIndex === index ? 'bg-gradient-to-r from-[#e67500] to-[#ff7b00]' : 'bg-gray-100'
                }`}>
                  <ChevronDown
                    className={`w-5 h-5 transition-all duration-300 ${
                      openIndex === index ? 'text-white transform rotate-180' : 'text-[#ff7b00]'
                    }`}
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-gray-200">
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed pt-3 sm:pt-4">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-700 mb-8 text-xl font-medium">Still have questions?</p>
          <button
            onClick={() => scrollToSection('contact')}
            className="gloss-effect inline-flex items-center px-10 py-5 bg-gradient-to-r from-[#e67500] to-[#ff7b00] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#ff7b00]/30 hover:-translate-y-1 transition-all duration-300"
          >
            <span>Get in Touch</span>
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
