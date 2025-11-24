'use client'
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("")
  const eventRef = useRef<EventSource | null>(null);

  // useEffect(() => {
  //   eventRef.current = new EventSource("/api/sse");
    
  //   eventRef.current.onmessage = function (event) {
  //     console.log("New message:", event.data);
  //   }

  //   return () => {
  //     eventRef.current?.close();
  //   }
  // }, [])

  async function handleSaveMessage(){
    eventRef.current?.close();

    const response = await fetch('/api/save', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    console.log('Message saved:', await response.json());

  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-6 bg-white dark:bg-black sm:items-start">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Digite um mensagem</h1>

        {/* Container vertical para input + botão */}
        <div className="mt-6 w-full max-w-sm flex flex-col items-stretch gap-4">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Digite sua mensagem"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-shadow dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
          />

          <button
            type="button"
            onClick={handleSaveMessage}
            className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors disabled:opacity-60"
          >
            Salvar mensagem
          </button>
        </div>
      </main>
    </div>
  );
}
