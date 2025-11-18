"use client";

import { Button } from "@/components/ui/shadcn/button";
import { useState } from "react";

export default function App() {
  const [steregui, setSteregui] = useState(0);
  const [input, setInput] = useState("Nada");

  function Add() {
    setSteregui((prev) => prev + 1);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="font-serif font-semibold">
        Contador de beijo: <span className="text-pink-300">{steregui}</span>
      </div>
      <Button
        onClick={Add}
        variant="outline"
        className="border border-pink-200 bg-pink-200 hover:bg-pink-600/20"
      >
        Adicione
      </Button>
      <div className="h-px w-300 bg-pink-600 my-6" />
      <div className="font-serif font-semibold">
        O que você está digitando em tempo real no input:{" "}
        <span className="text-pink-300 font-serif">{input}</span>
      </div>
      <input
        placeholder="Digite algo "
        className="text-center border border-pink-200 rounded-lg py-2"
        onChange={(e) => setInput(e.target.value)}
      ></input>
    </div>
  );
}
