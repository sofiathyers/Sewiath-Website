import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useCart } from '@/contexts/CartContext'
import { useTheme } from '@/contexts/ThemeContext'

export default function Navbar() {
  const router = useRouter()
  const { toggleCart, cartCount } = useCart()
  const { dominantColor } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const colorGlow = dominantColor.replace('rgb(', 'rgba(').replace(')', ',0.15)')

  const navLinks = [
    { name: 'Bestsellers', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav
      className="fixed top-0 left-0 w-full backdrop-blur-xl z-50 py-4 px-6"
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.85) 0%, ${dominantColor.replace('rgb(','rgba(').replace(')',',0.12)')} 100%)`,
        borderBottom: `1px solid ${colorGlow}`,
      }}
    >
      <div className="container-custom flex justify-between items-center">
        <Link href="/"
          className="font-essonnes text-2xl md:text-3xl"
          style={{ color: dominantColor }}
        >
          SEWIATH
        </Link>

        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-parlare pb-1 border-b-2 transition-all duration-300 text-coffee/70 hover:text-coffee"
              style={{
                borderColor: router.pathname === link.href ? dominantColor : 'transparent',
                color: router.pathname === link.href ? dominantColor : undefined,
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5 text-xl text-coffee/70">
          <button className="transition hover:scale-110" style={{ color: dominantColor }}>
            <i className="fas fa-search"></i>
          </button>
          <button onClick={toggleCart} className="relative transition hover:scale-110" style={{ color: dominantColor }}>
            <i className="fas fa-shopping-bag"></i>
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-3 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                style={{ backgroundColor: dominantColor }}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: dominantColor }}>
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full backdrop-blur-xl py-4 px-6"
          style={{
            background: `linear-gradient(135deg, rgba(255,255,255,0.95) 0%, ${dominantColor.replace('rgb(','rgba(').replace(')',',0.08)')} 100%)`,
            borderBottom: `1px solid ${colorGlow}`,
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block py-3 font-parlare text-coffee/70"
              style={{ color: router.pathname === link.href ? dominantColor : undefined }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}