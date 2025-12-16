import { useState } from 'react'
import './App.css'
import Header from './componnets/Header'
import SearchBox from './componnets/SearchBox'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <SearchBox />
    </>
  )
}

export default App
