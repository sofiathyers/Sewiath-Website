import Navbar from './Navbar'
import Footer from './Footer'
import CartSidebar from './CartSidebar'

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <CartSidebar />
    </>
  )
}