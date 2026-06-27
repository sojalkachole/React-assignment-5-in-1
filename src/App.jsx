import { useState } from 'react'
import Counter from './components/Counter'
import Userprofile from './components/Usreprofile'
import Color from './components/Color'
import Product from './components/Product'
import Feedback from './components/Feedback'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Assignment 1</h1>
      <Counter/>
      <hr/>
      <h1>Assignment 2</h1>
      <Product/>
      <hr/>
      <h1>Assignment 3</h1>
      <Color/>
      <hr/>
      <h1>Assignment 4</h1>
      <Userprofile/>
      <hr/>
      <h1>Assignment 5</h1>
      <Feedback/>
    </>
  )
}

export default App
