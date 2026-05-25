import { useTheme } from '@/contexts/ThemeContext'

export default function Footer() {
  const { dominantColor } = useTheme()

  return (
    <footer className="py-10 bg-cream border-t border-warm-fog/30">
      <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div className="font-essonnes text-2xl text-coffee">SEWIATH</div>
        <div className="flex gap-6">
          <a href="https://www.instagram.com/sewiathofficiel" target="_blank" rel="noopener noreferrer"
            className="text-xl text-coffee/40 transition-all duration-300 hover:scale-125"
            onMouseEnter={e => e.currentTarget.style.color = dominantColor}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(92,64,51,0.4)'}
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://www.tiktok.com/@sewiathofficiel" target="_blank" rel="noopener noreferrer"
            className="text-xl text-coffee/40 transition-all duration-300 hover:scale-125"
            onMouseEnter={e => e.currentTarget.style.color = dominantColor}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(92,64,51,0.4)'}
          >
            <i className="fab fa-tiktok"></i>
          </a>
          <a href="https://wa.me/241076481946" target="_blank" rel="noopener noreferrer"
            className="text-xl text-coffee/40 transition-all duration-300 hover:scale-125"
            onMouseEnter={e => e.currentTarget.style.color = dominantColor}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(92,64,51,0.4)'}
          >
            <i className="fab fa-whatsapp"></i>
          </a>
          <a href="mailto:adissasofia445@gmail.com"
            className="text-xl text-coffee/40 transition-all duration-300 hover:scale-125"
            onMouseEnter={e => e.currentTarget.style.color = dominantColor}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(92,64,51,0.4)'}
          >
            <i className="fas fa-envelope"></i>
          </a>
        </div>
        <div className="font-parlare text-coffee/40 text-sm">© 2026 — fait main, pour toujours</div>
      </div>
    </footer>
  )
}