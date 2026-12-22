
import { useState } from 'react'
import { motion } from 'motion/react'
import {
  fadeUp,
  staggerContainer,
} from './animations/motionVariants'

import { menuItems, boxPrices, whatsappNumber } from '../data/pricing'
import './Order.css'

function Order() {
  const [quantities, setQuantities] = useState({})
  const [boxType, setBoxType] = useState('boxOf2')
  const [boxCount, setBoxCount] = useState(0)

  const [box2Option, setBox2Option] = useState('brownie-cupcake')

  const [brownieOne, setBrownieOne] = useState('cacao-reverie')
  const [brownieTwo, setBrownieTwo] = useState('midnight-eclat')
  const [cupcakeOne, setCupcakeOne] = useState('vanilla-daydream')

  const [cupcakeMix, setCupcakeMix] = useState({
    'vanilla-daydream': 2,
    'sugar-confetti': 1,
    'the-cocoa-classic': 1,
  })

  // CUSTOMER DETAILS

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [pinCode, setPinCode] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [orderNotes, setOrderNotes] = useState('')

  // PRODUCT COLLECTIONS

  const cupcakeItems = menuItems.filter(
    (item) => item.category === 'cupcake'
  )

  const brownieItems = menuItems.filter(
    (item) => item.category === 'brownie'
  )

  // QUANTITY HANDLERS

  const updateQuantity = (id, amount) => {
    setQuantities((previous) => ({
      ...previous,
      [id]: Math.max(0, (previous[id] || 0) + amount),
    }))
  }

  const updateCupcakeMix = (id, amount) => {
    setCupcakeMix((previous) => {
      const currentTotal = Object.values(previous).reduce(
        (sum, value) => sum + value,
        0
      )

      if (amount > 0 && currentTotal >= 4) return previous
      if (amount < 0 && previous[id] <= 0) return previous

      return {
        ...previous,
        [id]: previous[id] + amount,
      }
    })
  }

  const getProductName = (id) =>
    menuItems.find((item) => item.id === id)?.name || ''

  // ORDER CALCULATIONS

  const selectedSingles = menuItems.filter(
    (item) => quantities[item.id] > 0
  )

  const singleTotal = selectedSingles.reduce(
    (total, item) => total + item.price * quantities[item.id],
    0
  )

  const cupcakeSelectionTotal = Object.values(cupcakeMix).reduce(
    (sum, value) => sum + value,
    0
  )

  const canAddBox =
    boxType === 'boxOf2' || cupcakeSelectionTotal === 4

  const boxTotal = boxCount * boxPrices[boxType]
  const orderTotal = singleTotal + boxTotal

  // WHATSAPP CHECKOUT

  const handleWhatsAppOrder = () => {
    if (selectedSingles.length === 0 && boxCount === 0) {
      alert('Please select at least one treat or box.')
      return
    }

    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !deliveryAddress.trim() ||
      !pinCode ||
      !deliveryDate
    ) {
      alert('Please complete all required customer details.')
      return
    }

    const phoneDigits = customerPhone.replace(/\D/g, '')

    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      alert('Please enter a valid WhatsApp contact number.')
      return
    }

    if (!/^\d{6}$/.test(pinCode)) {
      alert('Please enter a valid 6-digit PIN code.')
      return
    }

    if (
      boxCount > 0 &&
      boxType === 'boxOf4' &&
      cupcakeSelectionTotal !== 4
    ) {
      alert('Please select exactly four cupcakes for each Box of 4.')
      return
    }

    let message = `Hello Chaotique! I'd love to place an order. 🍰

CUSTOMER DETAILS
Name: ${customerName}
Contact: ${customerPhone}

ORDER DETAILS
`

    selectedSingles.forEach((item) => {
      message += `\n${item.name} × ${quantities[item.id]} — ₹${item.price * quantities[item.id]}`
    })

    if (boxCount > 0) {
      message += `\n\n${boxType === 'boxOf2' ? 'BOX OF 2' : 'BOX OF 4'} × ${boxCount}`

      if (boxType === 'boxOf2') {
        if (box2Option === 'brownie-cupcake') {
          message += `\n• Brownie: ${getProductName(brownieOne)}`
          message += `\n• Cupcake: ${getProductName(cupcakeOne)}`
        } else {
          message += `\n• First brownie: ${getProductName(brownieOne)}`
          message += `\n• Second brownie: ${getProductName(brownieTwo)}`
        }
      }

      if (boxType === 'boxOf4') {
        cupcakeItems.forEach((item) => {
          if (cupcakeMix[item.id] > 0) {
            message += `\n• ${item.name} × ${cupcakeMix[item.id]}`
          }
        })
      }

      message += `\nBox subtotal: ₹${boxTotal}`
    }

    message += `

DELIVERY DETAILS
Address: ${deliveryAddress}
PIN Code: ${pinCode}
Preferred date: ${deliveryDate}

${
  orderNotes.trim()
    ? `SPECIAL REQUESTS / ALLERGIES\n${orderNotes}\n\n`
    : ''
}
ESTIMATED TOTAL: ₹${orderTotal}

Please confirm availability and delivery charges.
I understand that my order is not confirmed until Chaotique confirms it.

Thank you!
`

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="order-section" id="order">
      <div className="container">

        {/* ORDER HEADING */}

        <motion.div
          className="order-heading"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span className="eyebrow" variants={fadeUp}>
            A LITTLE SOMETHING SWEET
          </motion.span>

          <motion.h2 variants={fadeUp}>
            Let's make it <em>yours.</em>
          </motion.h2>

          <motion.p variants={fadeUp}>
            Pick your favourites, create a little box of happiness,
            and let us take care of the rest.
          </motion.p>
        </motion.div>

        {/* INDIVIDUAL TREATS */}

        <div className="order-block">
          <div className="order-block-heading">
            <div>
              <span className="eyebrow">01 — PICK YOUR FAVOURITES</span>
              <h3>Individual treats</h3>
            </div>

            <span className="order-note">
              Choose as many as you like
            </span>
          </div>

          <motion.div
            className="individual-list"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {menuItems.map((item) => (
              <motion.div
                className="individual-item"
                key={item.id}
                variants={fadeUp}
              >
                <div>
                  <h4>{item.name}</h4>
                  <span>
                    {item.category === 'brownie' ? 'Brownie' : 'Cupcake'}
                  </span>
                </div>

                <div className="individual-price">
                  ₹{item.price}
                </div>

                <div className="quantity-control">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    aria-label={`Remove one ${item.name}`}
                  >
                    −
                  </button>

                  <span>{quantities[item.id] || 0}</span>

                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    aria-label={`Add one ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CUSTOM BOXES */}

        <motion.div
          className="order-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          <div className="order-block-heading">
            <div>
              <span className="eyebrow">02 — MAKE IT A BOX</span>
              <h3>Curated combos</h3>
            </div>

            <span className="order-note">
              A little box, a lot of bliss
            </span>
          </div>

          <div className="box-selector">
            <button
              type="button"
              className={boxType === 'boxOf2' ? 'box-option active' : 'box-option'}
              onClick={() => setBoxType('boxOf2')}
            >
              <span>BOX OF 2</span>
              <strong>₹280</strong>
              <small>Two delicious treats</small>
            </button>

            <button
              type="button"
              className={boxType === 'boxOf4' ? 'box-option active' : 'box-option'}
              onClick={() => setBoxType('boxOf4')}
            >
              <span>BOX OF 4</span>
              <strong>₹400</strong>
              <small>Four lovely cupcakes</small>
            </button>
          </div>

          {boxType === 'boxOf2' && (
            <div className="box-customization">
              <h4>Choose your combination</h4>

              <div className="choice-options">
                <label>
                  <input
                    type="radio"
                    name="box2"
                    checked={box2Option === 'brownie-cupcake'}
                    onChange={() => setBox2Option('brownie-cupcake')}
                  />
                  1 Brownie + 1 Cupcake
                </label>

                <label>
                  <input
                    type="radio"
                    name="box2"
                    checked={box2Option === 'two-brownies'}
                    onChange={() => setBox2Option('two-brownies')}
                  />
                  2 Brownies
                </label>
              </div>

              {box2Option === 'brownie-cupcake' && (
                <div className="flavour-grid">
                  <label>
                    Brownie flavour
                    <select
                      value={brownieOne}
                      onChange={(e) => setBrownieOne(e.target.value)}
                    >
                      {brownieItems.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Cupcake flavour
                    <select
                      value={cupcakeOne}
                      onChange={(e) => setCupcakeOne(e.target.value)}
                    >
                      {cupcakeItems.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}

              {box2Option === 'two-brownies' && (
                <div className="flavour-grid">
                  <label>
                    First brownie
                    <select
                      value={brownieOne}
                      onChange={(e) => setBrownieOne(e.target.value)}
                    >
                      {brownieItems.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Second brownie
                    <select
                      value={brownieTwo}
                      onChange={(e) => setBrownieTwo(e.target.value)}
                    >
                      {brownieItems.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
            </div>
          )}

          {boxType === 'boxOf4' && (
            <div className="box-customization">
              <h4>Choose your four cupcakes</h4>

              <p className="customization-hint">
                Mix flavours or choose all four in the same flavour.
              </p>

              {cupcakeItems.map((item) => (
                <div className="mix-row" key={item.id}>
                  <span>{item.name}</span>

                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => updateCupcakeMix(item.id, -1)}
                    >
                      −
                    </button>

                    <span>{cupcakeMix[item.id]}</span>

                    <button
                      type="button"
                      onClick={() => updateCupcakeMix(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              <p className="mix-total">
                {cupcakeSelectionTotal} / 4 cupcakes selected
              </p>
            </div>
          )}

          <div className="box-add">
            <div>
              <strong>
                {boxCount > 0
                  ? `${boxCount} box(es) added`
                  : 'Your curated box'}
              </strong>

              <span>₹{boxPrices[boxType]} per box</span>
            </div>

            <button
              type="button"
              className="button button-dark"
              disabled={!canAddBox}
              onClick={() => setBoxCount(boxCount + 1)}
            >
              Add box
            </button>

            {boxCount > 0 && (
              <div className="quantity-control">
                <button
                  type="button"
                  onClick={() => setBoxCount(Math.max(0, boxCount - 1))}
                >
                  −
                </button>

                <span>{boxCount}</span>

                <button
                  type="button"
                  onClick={() => setBoxCount(boxCount + 1)}
                >
                  +
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* CUSTOMER DETAILS */}

        <motion.div
          className="customer-details"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="order-block-heading">
            <div>
              <span className="eyebrow">03 — THE LITTLE DETAILS</span>
              <h3>Where should we send the happiness?</h3>
            </div>
          </div>

          <div className="customer-form">

            <div className="form-field">
              <label htmlFor="customerName">Your name *</label>
              <input
                id="customerName"
                type="text"
                placeholder="What should we call you?"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="customerPhone">WhatsApp number *</label>
              <input
                id="customerPhone"
                type="tel"
                placeholder="Your contact number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="deliveryAddress">Delivery address *</label>
              <textarea
                id="deliveryAddress"
                rows="3"
                placeholder="House number, street, area, landmark..."
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="pinCode">PIN code *</label>
              <input
                id="pinCode"
                type="text"
                inputMode="numeric"
                maxLength="6"
                placeholder="6-digit PIN code"
                value={pinCode}
                onChange={(e) =>
                  setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                }
              />
            </div>

            <div className="form-field">
              <label htmlFor="deliveryDate">Preferred delivery date *</label>
              <input
                id="deliveryDate"
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
              />
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="orderNotes">
                Special requests or allergies (optional)
              </label>

              <textarea
                id="orderNotes"
                rows="3"
                placeholder="Any little details we should know?"
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
              />
            </div>

          </div>

          <p className="delivery-notice">
            <span>A little note:</span> Orders for next-day delivery must be
            requested before 8 PM. All orders are subject to availability
            confirmation. Delivery charges will be communicated separately.
          </p>
        </motion.div>

        {/* ORDER SUMMARY */}

        <motion.div
          className="order-summary"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="eyebrow">YOUR LITTLE HAUL</span>
            <h3>Order summary</h3>
          </div>

          {selectedSingles.length === 0 && boxCount === 0 ? (
            <p className="empty-order">
              Your box of happiness is waiting to be filled.
            </p>
          ) : (
            <div className="summary-items">

              {selectedSingles.map((item) => (
                <p key={item.id}>
                  {item.name} × {quantities[item.id]}
                  <span>₹{item.price * quantities[item.id]}</span>
                </p>
              ))}

              {boxCount > 0 && (
                <p>
                  {boxType === 'boxOf2' ? 'Box of 2' : 'Box of 4'} × {boxCount}
                  <span>₹{boxTotal}</span>
                </p>
              )}

              <div className="summary-total">
                <strong>Estimated total</strong>
                <strong>₹{orderTotal}</strong>
              </div>

            </div>
          )}

          <p className="summary-disclaimer">
            Delivery charges, availability and final order confirmation
            will be shared with you on WhatsApp.
          </p>

          <button
            type="button"
            className="button button-dark whatsapp-checkout"
            onClick={handleWhatsAppOrder}
          >
            Place your order on WhatsApp
            <span>↗</span>
          </button>

        </motion.div>

      </div>
    </section>
  )
}

export default Order
