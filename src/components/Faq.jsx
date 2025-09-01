import * as React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";

const faqs = [
  {
    question: "What is AISAÚDE and how does it work?",
    answer:
      "AISAÚDE is a platform that allows you to manage health-related services efficiently.",
  },
  {
    question: "Do I need to pay to use the platform?",
    answer:
      "No, the basic features are free. Premium features require subscription.",
  },
  {
    question: "Is there customer support if I have problems or questions?",
    answer: "Yes, AISAÚDE offers support via chat and email for all users.",
  },
  {
    question: "Is the AISAÚDE platform regularly updated with new features?",
    answer:
      "Yes, the platform receives regular updates with new features and improvements.",
  },
  {
    question: "What are the benefits of becoming a premium user?",
    answer:
      "Understand the wide range of benefits offered to premium users of AISAÚDE: full and unlimited access to all platform tools and advanced features, priority support with faster response times and personalized assistance, exclusive premium content, and much more!",
  },
];

export default function Faq() {
  return (
    <div className="flex flex-col lg:flex-row items-start max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20 gap-10 lg:gap-20">
      {/* Title */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <h2 className="font-bold text-white text-3xl sm:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h2>
        <p className="text-base sm:text-lg lg:text-xl font-light text-gray-300 mt-4">
          Clear your main doubts and embark on the AISAÚDE journey with
          confidence.
        </p>
      </div>

      {/* FAQ */}
      <div className="w-full lg:w-1/2">
        <Accordion.Root
          type="single"
          defaultValue="item-0"
          collapsible
          className="space-y-3"
        >
          {faqs.map((faq, index) => (
            <Accordion.Item
              key={index}
              value={`item-${index}`}
              className="border border-gray-700 rounded-lg overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex justify-between items-center w-full px-4 py-3 text-left text-white font-medium bg-gray-900 hover:bg-gray-800 transition rounded-lg">
                  {faq.question}
                  <span className="text-white text-xl font-bold">
                    <span className="group-data-[state=open]:hidden">+</span>
                    <span className="hidden group-data-[state=open]:inline">
                      −
                    </span>
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-4 py-3 text-gray-400 text-sm">
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </div>
  );
}
