import { FAQ_ITEMS } from '@/constants/content'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function FAQSection() {
  return (
    <section id="faq" className="relative bg-deep-black py-32">
      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-neon-blue mb-4">
            FAQ
          </p>
          <h2 className="font-display text-4xl font-bold uppercase">
            Neural <span className="text-gradient-neon">Knowledge Base</span>
          </h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={item.question} value={`item-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
