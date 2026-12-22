

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  fadeUp,
  staggerContainer,
} from './animations/motionVariants'
import './FAQ.css'

const faqs = [
  {
    question: 'How do I place an order?',
    answer:
      'Choose your favourite treats or create a curated box, fill in your delivery details and send your order through WhatsApp. We will get back to you to confirm availability.',
  },
  {
    question: 'Can I customise my boxes?',
    answer:
      'Absolutely! Our Box of 2 lets you choose between one brownie and one cupcake, or two brownies. Our Box of 4 includes four cupcakes, which can be a single flavour or a mix of our three cupcake flavours.',
  },
  {
    question: 'Can I order individual treats?',
    answer:
      'Yes! You can order individual brownies and cupcakes in addition to our curated boxes.',
  },
  {
    question: 'How early should I place my order?',
    answer:
      'For next-day delivery, please place your order before 8 PM. Orders are subject to availability confirmation.',
  },
  {
    question: 'Do you charge for delivery?',
    answer:
      'Delivery charges depend on your location and will be communicated when we confirm your order.',
  },
  {
    question: 'How do I make the payment?',
    answer:
      'Once your order and availability are confirmed, we will share the payment details with you on WhatsApp.',
  },
  {
    question: 'Where do you deliver?',
    answer:
      'We currently deliver to select areas in Kolkata. Share your PIN code with us on WhatsApp and we will confirm whether delivery is available.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="faq-section" id="faq">
      <div className="container">

        <motion.div
          className="faq-heading"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span className="eyebrow" variants={fadeUp}>
            A FEW LITTLE DETAILS
          </motion.span>

          <motion.h2 variants={fadeUp}>
            Curious? We've got <em>answers.</em>
          </motion.h2>

          <motion.p variants={fadeUp}>
            Everything you might want to know before your
            next little indulgence.
          </motion.p>
        </motion.div>

        <motion.div
          className="faq-list"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              key={index}
              variants={fadeUp}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>

                <motion.span
                  className="faq-icon"
                  animate={{
                    rotate: openIndex === index ? 180 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {openIndex === index ? '−' : '+'}
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: {
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: {
                        duration: 0.25,
                      },
                    }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default FAQ
