
import { useState } from 'react'
import "./common/i18n";
import './App.css'
import Api_test from './test/Api_test';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <Api_test />
    </>
  )
}

export default App
