import React from 'react'
import { useState } from 'react'

export const Counter = () => {
    const [sent,setSent] = useState('')
    const [chal,setCharLength] = useState(0)
    const [text, setText] = useState(0);

    function handleCount(){
        setCharLength(sent.length)
        setText(sent.split(" ").length)
    }
  return (
    <>
    <div className='container project ' style={{marginTop:"50px"}}>
    <h2>live character counter</h2>
    <input type='text' placeholder='Enter your text to live counter characters...' onChange={((e)=>setSent(e.target.value))}/>
    
        <p>text : {sent}</p>
        <button onClick={()=>handleCount()}>submit</button>
        <p>Character count: {chal}</p>
        <p>Word count: {text}</p>
    </div>
    </>
  )
}

export default Counter