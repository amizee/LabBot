import { createContext, useContext, useState, useEffect } from "react"
import useSWR from "swr"
import fetcher from "../utility/fetcher"
import { useUserId, withUserId } from "../utility/userId"

const AvatarsContext = createContext(undefined)

const useAvatars = () => useContext(AvatarsContext)

const AvatarsProvider = ({ children }) => {
  const userId = useUserId()
  const { data: avatarsData } = useSWR(withUserId('/api/avatars', userId), fetcher)
  const [avatars, setAvatars] = useState([])

  useEffect(() => {
    if (avatarsData) {
      setAvatars(avatarsData)
    }
  }, [avatarsData])

  return (
    <AvatarsContext.Provider value={avatars}>
      {children}
    </AvatarsContext.Provider>
  )
}

export default AvatarsProvider
export { useAvatars }
