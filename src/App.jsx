
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Story from './components/Story'
import Order from './components/Order'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Story />
        <Order />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

export default App
