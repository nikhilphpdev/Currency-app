import { useState } from 'react'
import useCurrencyInfo from './hooks/useCurrencyinfo'
import './App.css'
function App() {
  //const [count, setCount] = useState(0)
  const currencyData = useCurrencyInfo("usd");
  console.log(currencyData, null, 2);
  return (
    <>
     <h1 className="bg-green-50">
    Hello world!
  </h1>  
    </>
  )
}

export default App
