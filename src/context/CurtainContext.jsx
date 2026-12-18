import { createContext, useContext, useState } from 'react'

const CurtainContext = createContext(null)

export function CurtainProvider({ children }) {
  const [active, setActive] = useState(false)

  const trigger = () => {
    setActive(true)
    setTimeout(() => setActive(false), 7000)
  }

  return (
    <CurtainContext.Provider value={{ active, trigger }}>
      {children}
    </CurtainContext.Provider>
  )
}

export const useCurtain = () => useContext(CurtainContext)
