"use client"
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";



export default function About() {

  const [todo, setTodo] = useState<string[]>([]);



  const addTodo = async (text: string) => {
    const { error } = await supabase
      .from("table")
      .insert({
        text,
      });

    if (error) {
      console.log(error);
      return;
    }

    setTodo((prev) => [...prev, text]);
  }



  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addTodo(e.currentTarget.value);
      e.currentTarget.value = ("")
    }
  }

  useEffect(() => {
    const selectTodo = async () => {
      const { data, error } = await supabase
        .from("table")
        .select("*");

      if (error) {
        console.log(error);
        return;
      }
      setTodo(data.map((prev) => prev.text));
    }
    selectTodo();
  }, []);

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