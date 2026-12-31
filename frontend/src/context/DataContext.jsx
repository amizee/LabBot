import { createContext, useContext } from "react"
import useSWR from "swr"
import fetcher from "../utility/fetcher"
import { useUserId, withUserId } from "../utility/userId"

const DataContext = createContext(undefined)

const useData = () => useContext(DataContext)

const DataProvider = ({ children }) => {
  const userId = useUserId()
  const { data } = useSWR(withUserId('/api/data', userId), fetcher)

  return (
    <DataContext.Provider value={data}>
      {children}
    </DataContext.Provider>
  )
}

export default DataProvider
export { useData }
