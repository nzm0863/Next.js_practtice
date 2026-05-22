"use client"
import {useState} from "react";

export default function Input({count}:{count:number}) {
  const [color,setColor]=useState<string>("");
  // count>=5?setColor("text-green-500"):"text-red-500";
  return(
    <div>
      <h1 className={color}>{count}</h1>
    </div>
  )
}