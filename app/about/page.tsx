"use client"
import { useState } from "react";
import { supabase } from "../../lib/supabase";



export default function About() {

  const [todo, setTodo] = useState<string[]>([]);

  const addTodo = async (text: string) => {
    await supabase.from("table").insert({
      text: text,
    });
    const { error } = await supabase
      .from("table")
      .insert({
        text,
      });
    if (error) {
      console.log(error);
      return;
    }
    setTodo([...todo, text]);
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addTodo(e.currentTarget.value);
      e.currentTarget.value = ("")
    }
  }

  return (
    <div>
      {todo.map((item, index) => (
        <h1 key={index}>{item}</h1>
      ))}
      <input type="text" placeholder="やりたいこと" autoFocus
        onKeyDown={handleKeyDown} />
    </div>
  )

}