import React, { useState } from 'react'

const Color = () => {
    const[co,setco] = useState('Red')
    return (
        <>
            <div className='container project' style={{marginTop:"50px"}}>
            <div><h2>color</h2></div>
            <div className='change text-center'
             style={{
                height:"200px",
                width:"500px",
                border:"1px solid black",
                color:"white",
                background:co,
                fontSize:"40px"
                }}
                >
                {co}
            </div>
            <button onClick={()=>setco("Red")}>Red</button>
            <button onClick={()=>setco("Green")}>Green</button>
            <button onClick={()=>setco("Blue")}>Blue</button>
            <button onClick={()=>setco("Yellow")} style={{color:"black"}}>Yellow</button>
            </div>
        </>
    )
}

export default Color