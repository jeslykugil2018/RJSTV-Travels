import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What types of vehicles do you offer?',
    answer:
      'We offer a wide range of vehicles to suit your needs, including sedans, SUVs, luxury cars, and vans for group travel. All our vehicles are modern, well-maintained, and equipped with A/C.',
  },
  {
    question: 'Are your drivers licensed and experienced?',
    answer:
      'Yes, all our chauffeurs are professionally trained, licensed, and have extensive experience in providing safe and courteous service. They undergo regular background checks and training.',
  },
  {
    question: 'What is included in the tour packages?',
    answer:
      'Our tour packages typically include the vehicle, a professional driver/guide, fuel, and parking fees. Specific inclusions may vary by package, so please check the details of your chosen tour.',
  },
  {
    question: 'How do I book a service?',
    answer:
      'You can book a service easily through our online booking form on the website. You can also call us or send us an email with your requirements, and our team will assist you.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We have a flexible cancellation policy. You can cancel free of charge up to 24 hours before your scheduled pickup time. Cancellations made within 24 hours may be subject to a fee. Please refer to our terms and conditions for full details.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-background py-20 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Have questions? We've got answers. Here are some of the most common
            inquiries we receive.
          </p>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-bold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
