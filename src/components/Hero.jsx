

import { motion } from 'motion/react'
import {
  fadeUp,
  staggerContainer,
  imageReveal,
} from './animations/motionVariants'

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-inner container">

        {/* HERO TEXT */}

        <motion.div
          className="hero-copy"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >

          <motion.span
            className="eyebrow hero-eyebrow"
            variants={fadeUp}
          >
            A little bakery with a lot of personality
          </motion.span>

          <motion.h1 variants={fadeUp}>
            Life is sweet.
            <br />
            <em>Make it</em> a little
            <br />
            chaotic<span>.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            variants={fadeUp}
          >
            Handcrafted brownies, delightful cupcakes,
            and little moments of happiness.
            Made to be savoured, shared, and remembered.
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={fadeUp}
          >
            <a href="#menu" className="button button-dark">
              Explore the menu <span>↗</span>
            </a>

            <a href="#story" className="hero-secondary-link">
              A little about us <span>↓</span>
            </a>
          </motion.div>

          <motion.div
            className="hero-note"
            variants={fadeUp}
          >
            <span className="hero-note-star">✳</span>
            <span>Made with love. A little out of the ordinary.</span>
          </motion.div>

        </motion.div>

        {/* HERO IMAGES */}

        <div className="hero-visual">

          <motion.div
            className="hero-image-main"
            variants={imageReveal}
            initial="hidden"
            animate="visible"
          >
            <motion.img
              src="/images/cacao-reverie.jpg"
              alt="Chaotique's rich chocolate chip brownie"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 1.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </motion.div>

          <motion.div
            className="hero-image-small"
            initial={{ opacity: 0, x: 35, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{
              duration: 1,
              delay: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src="/images/vanilla-daydream.jpg"
              alt="Vanilla chocolate chip cupcake"
            />
          </motion.div>

          <motion.div
            className="hero-sticker"
            animate={{ y: [0, -9, 0], rotate: [0, 4, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <span>BAKED</span>
            <span>WITH</span>
            <span>BLISS ✳</span>
          </motion.div>

          <motion.div
            className="hero-image-caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            A little indulgence goes a long way.
          </motion.div>

        </div>

      </div>

      <div className="hero-bottom">
        <span>FRESHLY BAKED HAPPINESS</span>
        <span>SCROLL TO DISCOVER ↓</span>
      </div>

    </section>
  )
}
