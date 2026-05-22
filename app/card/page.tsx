"use client"
import {useState} from "react";
import Input from "./components/input"

export default function About() {
  const [count,setCount]=useState<number>(0);
  
  const increment=()=>{
    setCount(prev=>prev+1);
  }  
  const decrement=()=>{
    setCount(prev=>prev-1);
  }
  const reset=()=>{
    setCount(0);
  }



  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>
      <Input count={count}></Input>
    </div>
  )

}