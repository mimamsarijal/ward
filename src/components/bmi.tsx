import { useState } from "react"

 export default function Bmi( weight:number, height:number) {
   var bmi = weight/(height * height)
   const [count, setCount ]=useState<number>(0)
    return (
        <>
   <h1> {weight }</h1>
   <p> {height * 2}</p>
   <p> {bmi}</p>
</>

    )
}
