"use client"
import {useState} from "react";

export default function Button() {
  const [brightness,setBrightness]=useState<boolean>(false);

  const click=()=>{
    setBrightness(!brightness);
  }
  if(brightness){
    return <button onClick={click} className="min-h-screen bg-white text-black">black</button>
  }else{
    return <button onClick={click} className="min-h-screen bg-black">white</button>
  }
}