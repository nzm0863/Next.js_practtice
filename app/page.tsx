"use client";
import Link from "next/link";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="text-center">
        <p className="mb-4 text-5xl font-bold">
          {count}
        </p>

        <button
          onClick={() => setCount(count + 1)}
          className="rounded bg-white px-4 py-2 text-black"
        >
          increment
        </button>
        <Link href="/about" className="ml-20 bg-gray-200 p-4 rounded text-black">
          Aboutへ
        </Link>
        <Link href="/card" className="ml-20">
          Cardへ
        </Link>
        <Link href="/dashboard" className="ml-20">
          Dashboardへ
        </Link>
      </div>
    </main>
  );
}