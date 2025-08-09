import { useState } from "react";

const ColorPicker=()=>{
    const [color,setColor]=useState('')
    const [bgColor,setBgColor]=useState('#ffffff')
    return(
        <>
        <div>
            <input type="text"
            placeholder="enter a color.."
            value={color} 
            onChange={e=>setColor(e.target.value)}/>
            <button onClick={()=>{
                if(color.trim()){
                    setBgColor(color)
                    setColor('')
                }
            }}>APPlY</button>
            <div
            style={{backgroundColor:bgColor}}>
              
              <h1>{bgColor}</h1>
            </div>
           
        </div>
        </>
    )
}
export default ColorPicker;