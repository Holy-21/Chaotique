

import { motion } from 'motion/react'
import {
  fadeUp,
  staggerContainer,
} from './animations/motionVariants'

const products = [
  {
    id: 1,
    name: 'Cacao Reverie',
    category: 'Brownie',
    description: 'A fudgy chocolate brownie scattered with delicious chocolate chips.',
    image: '/images/cacao-reverie.jpg',
    number: '01',
  },
  {
    id: 2,
    name: 'Midnight Éclat',
    category: 'Brownie',
    description: 'Deep, decadent chocolate meets a dreamy Oreo frosting.',
    image: '/images/midnight-eclat.jpg',
    number: '02',
  },
  {
    id: 3,
    name: 'Vanilla Daydream',
    category: 'Cupcake',
    description: 'A soft vanilla sponge with little pockets of chocolate chips.',
    image: '/images/vanilla-daydream.jpg',
    number: '03',
  },
  {
    id: 4,
    name: 'Sugar Confetti',
    category: 'Cupcake',
    description: 'Fluffy vanilla goodness with a playful sprinkle of colour.',
    image: '/images/sugar-confetti.jpg',
    number: '04',
  },
  {
    id: 5,
    name: 'The Cocoa Classic',
    category: 'Cupcake',
    description: 'A timeless chocolate cupcake made for true chocolate lovers.',
    image: '/images/the-cocoa-classic.jpg',
    number: '05',
  },
]

function ProductCard({ product }) {
  return (
    <motion.article
      className="product-card"
      variants={fadeUp}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
    >

      <div className="product-image-wrap">

        <motion.img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
          whileHover={{ scale: 1.07 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        <span className="product-number">
          {product.number}
        </span>

        <span className="product-category">
          {product.category}
        </span>

      </div>

      <div className="product-info">

        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>

        <a
          href="#order"
          className="product-link"
          aria-label={`Order ${product.name}`}
        >
          ↗
        </a>

      </div>

    </motion.article>
  )
}

export default function Menu() {
  const brownies = products.filter(
    (product) => product.category === 'Brownie'
  )

  const cupcakes = products.filter(
    (product) => product.category === 'Cupcake'
  )

  return (
    <section className="menu-section section-padding" id="menu">

      <div className="container">

        <motion.div
          className="menu-heading"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >

          <motion.div variants={fadeUp}>
            <span className="eyebrow">
              A little something for your sweet tooth
            </span>

            <h2>
              The art of
              <br />
              <em>indulgence.</em>
            </h2>
          </motion.div>

          <motion.p variants={fadeUp}>
            Five little reasons to make today sweeter.
            Handcrafted treats, made to turn ordinary
            moments into something lovely.
          </motion.p>

        </motion.div>

        {/* BROWNIE COLLECTION */}

        <motion.div
          className="menu-category-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <span>01 / THE BROWNIE COLLECTION</span>
          <span>Rich. Fudgy. Irresistible.</span>
        </motion.div>

        <motion.div
          className="product-grid brownie-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {brownies.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {/* CUPCAKE COLLECTION */}

        <motion.div
          className="menu-category-heading cupcake-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <span>02 / THE CUPCAKE COLLECTION</span>
          <span>Soft little bites of happiness.</span>
        </motion.div>

        <motion.div
          className="product-grid cupcake-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {cupcakes.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        <motion.div
          className="menu-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <p>
            Can't decide? That's the sweetest problem to have.
          </p>

          <a href="#order" className="button button-dark">
            Find your favourites <span>↗</span>
          </a>
        </motion.div>

      </div>

    </section>
  )
}
