import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Are your donuts baked or fried?",
      answer: "Our donuts are fried to perfection using high-quality vegetable oil to achieve that signature light and fluffy texture."
    },
    {
      question: "Do you offer vegan or gluten-free options?",
      answer: "Currently, our standard donut recipes contain dairy, eggs, and gluten. We are always exploring new recipes and hope to introduce specialized options in the future."
    },
    {
      question: "Can I place a bulk order for an event?",
      answer: "Yes! We love catering for events. Please contact your local store at least 48 hours in advance for bulk orders of 5 dozen or more."
    },
    {
      question: "How long do the donuts stay fresh?",
      answer: "Our donuts are best enjoyed on the day they are made. If you need to store them, keep them at room temperature in their box. We do not recommend refrigerating them as it can dry out the dough."
    },
    {
      question: "Where do you source your coffee beans?",
      answer: "We source our premium Arabica coffee beans from various renowned coffee-growing regions around the world, including South America and Africa, to create our signature J.CO blends."
    }
  ];

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#2d241e] mb-6">Frequently Asked Questions</h1>
          <p className="text-[#6b5a4e] text-lg">
            Find answers to common questions about our products, ordering, and more.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-[#e6dfd8] rounded-2xl overflow-hidden shadow-sm transition-all"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-bold text-[#2d241e]">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-[#f97316] flex-shrink-0" />
                ) : (
                  <ChevronDown className="text-[#6b5a4e] flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-[#6b5a4e] leading-relaxed border-t border-[#e6dfd8] pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
