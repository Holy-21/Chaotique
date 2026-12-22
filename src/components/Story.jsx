
import { motion } from 'motion/react'
import {
  fadeUp,
  staggerContainer,
  imageReveal,
} from './animations/motionVariants'

import './Story.css'

function Story() {
  return (
    <section className="story-section" id="story">

      <div className="container story-container">

        {/* STORY IMAGE */}

        <motion.div
          className="story-image-wrap"
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >

          <motion.img
            src="/images/cacao-reverie.jpg"
            alt="A little moment of chocolate indulgence"
            className="story-image"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.8 }}
          />

          <motion.div
            className="story-image-note"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span>MADE WITH LOVE</span>
            <span>AND A LITTLE CHAOS.</span>
          </motion.div>

        </motion.div>

        {/* STORY CONTENT */}

        <motion.div
          className="story-content"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >

          <motion.span
            className="eyebrow"
            variants={fadeUp}
          >
            A LITTLE ABOUT US
          </motion.span>

          <motion.h2 variants={fadeUp}>
            Not just baked.
            <br />
            <em>Made to mean something.</em>
          </motion.h2>

          <motion.p variants={fadeUp}>
            We believe the best moments are often the simplest ones.
            A brownie shared over a conversation, a cupcake saved for
            later, or a little something sweet after a long day.
          </motion.p>

          <motion.p variants={fadeUp}>
            Chaotique was born from a love for all things indulgent,
            thoughtful, and unapologetically joyful. Every treat is
            made to bring a little happiness into your everyday.
          </motion.p>

          <motion.div
            className="story-signature"
            variants={fadeUp}
          >
            <span>With love,</span>
            <strong>Chaotique.</strong>
          </motion.div>

          <motion.div variants={fadeUp}>
            <a href="#order" className="button button-dark">
              Come find your bliss
            </a>
          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}

export default Story
