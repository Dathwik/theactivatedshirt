import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Lookbook from './components/Lookbook'
import Shop from './components/Shop'
import About from './components/About'
import Press from './components/Press'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Lookbook />
        <Shop />
        <About />
        <Press />
      </main>
      <Footer />
    </>
  )
}
