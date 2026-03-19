import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import SetMenu from './components/SetMenu'
import Testimonials from './components/Testimonials'
import Staff from './components/Staff'
import Reservation from './components/Reservation'
import StoreInfo from './components/StoreInfo'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="flex flex-col min-h-screen text-gray-800 bg-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <SetMenu />
        <Testimonials />
        <Staff />
        <Reservation />
        <StoreInfo />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
