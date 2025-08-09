import { useState } from "react"
import React from "react"
const Counter = () => {
    const [count,setCount] = useState(0);
    return (
        <>
        <div>
            <h2>THE COUNT:{count}</h2>
            <button onClick={()=>setCount(count + 1)}>+</button>
            <button onClick={()=>setCount(count - 1)}>-</button>
        </div>
        </>
    )
}

export default Counter;


