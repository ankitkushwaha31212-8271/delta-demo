import React, { useEffect, useState } from 'react'

export default function UseEffectExample() {
    let [num1, setNum1] = useState(1)
    let [num2, setNum2] = useState(1)
    let [num3, setNum3] = useState(1)

    useEffect(() =>{
      console.log("useEffect Without Dependency Array is Called")
    })  //call Setup Function Every Time When Component is Mounted

    useEffect(() =>{
      console.log("useEffect With Empty Dependency Array is Called")
    }, []) //Call Setup Function only One Time When Component is Mounted

    useEffect(() =>{
      console.log("useEffect With Dependency Array is Called")
    }, [num2]) // Call Setup Function Every one Time When num is Canged 
  return (
       <>
          <h1>useEffect Hook Example</h1>
          <h2>num1 = {num1} | num2 = {num2} | num3 = {num3}</h2>
          <button onClick={() =>setNum1(num1+1)}>Increment num1</button>
          <button onClick={() =>setNum2(num2+1)}>Increment num2</button>
          <button onClick={() =>setNum3(num3+1)}>Increment num3</button>
       </>
  )
}
