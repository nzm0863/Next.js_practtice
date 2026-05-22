"use client"
import { useState } from "react";

export default function About() {
  const [todo, setTodo] = useState<(string | number)[]>([]);

  const addTodo = (text: string) => {
    setTodo([...todo, text])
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