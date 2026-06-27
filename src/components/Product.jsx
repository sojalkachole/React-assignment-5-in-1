import React from 'react'
import { useState } from 'react'

const Product = () => {
    const [qua,setQua] = useState(0)
    const ProdName= "Chocolate";
    const Price= 5000;
    const totalAmount = qua * Price
    const handleDecrement = ()=>{
        if(qua > 0){
            setQua(pr => pr-1)
        }
    }
    return (
        <>
            <div className='container project' style={{marginTop:"50px"}}>
                <h2>product</h2>
                <h3>Chocolate : 5000</h3>
                <button className='btn btn-success me-2' onClick={handleDecrement}>-</button>
                {qua}
                <button className='btn btn-success me-2' onClick={()=>setQua(prev => prev+1)}>+</button>
                <p>total price : {totalAmount}</p>
            </div>

        </>
    )
}

export default Product