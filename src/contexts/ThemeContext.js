import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [dominantColor, setDominantColor] = useState('rgb(117,143,103)')
  return (
    <ThemeContext.Provider value={{ dominantColor, setDominantColor }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)