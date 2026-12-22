
import { motion } from 'motion/react'
import {
  fadeUp,
  staggerContainer,
} from './animations/motionVariants'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <motion.div
          className="footer-main"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >

          <motion.div
            className="footer-brand"
            variants={fadeUp}
          >
            <motion.a
              href="#"
              className="footer-logo"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
            >
              chaotique.
            </motion.a>

            <p className="footer-tagline">
              A little chaos. A lot of bliss.
            </p>

            <p className="footer-description">
              Little indulgences, lovingly made.
              Because life's too short for ordinary desserts.
            </p>
          </motion.div>

          <motion.div
            className="footer-links"
            variants={fadeUp}
          >
            <span className="footer-heading">EXPLORE</span>

            {[
              { label: 'The Menu', href: '#menu' },
              { label: 'Our Story', href: '#story' },
              { label: 'Place an Order', href: '#order' },
              { label: 'FAQs', href: '#faq' },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            className="footer-contact"
            variants={fadeUp}
          >
            <span className="footer-heading">A LITTLE HELLO</span>

            <p>
              Have something sweet in mind?
              We'd love to hear from you.
            </p>

            <motion.a
              href="#order"
              className="footer-order-link"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              Let's make it happen →
            </motion.a>
          </motion.div>

        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p>
            © {new Date().getFullYear()} Chaotique. All rights reserved.
          </p>

          <p>Made with love, and a little chaos.</p>
        </motion.div>

      </div>
    </footer>
  )
}

export default Footer
