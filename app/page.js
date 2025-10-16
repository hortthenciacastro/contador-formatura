"use client";
import React, { useEffect, useState } from "react";

export default function Home() {
  const fullName = "Hortthencia Castro";
  const turma = "Informática 6A";
  const graduationDate = new Date("2025-12-15T00:00:00");

  const calculateTimeLeft = () => {
    const now = new Date();
    const diff = graduationDate.getTime() - now.getTime();
    if (diff <= 0) return null;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const t = calculateTimeLeft();
      setTimeLeft(t);
      if (!t) setArrived(true);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Chapéus de formatura animados
  useEffect(() => {
    const hats = [];
    for (let i = 0; i < 20; i++) {
      const hat = document.createElement("div");
      hat.className = "hat absolute text-3xl animate-fall";
      hat.textContent = "🎓";
      hat.style.left = `${Math.random() * 100}%`;
      hat.style.animationDelay = `${Math.random() * 5}s`;
      document.body.appendChild(hat);
      hats.push(hat);
    }
    return () => hats.forEach((h) => h.remove());
  }, []);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
        {fullName} — Turma {turma}
      </h1>

      {arrived ? (
        <div className="text-center p-6">
          <h2 className="text-3xl font-bold text-green-400">
            🎉 Parabéns, chegou o grande dia da nossa formatura! 🎓
          </h2>
          <p className="mt-4 text-gray-300">
            Aproveiteamos cada momento, hoje celebramos toda a caminhada.
          </p>
        </div>
      ) : (
        <div className="flex gap-4 text-3xl md:text-5xl font-mono text-white/90 backdrop-blur-sm">
          <TimeUnit label="Dias" value={timeLeft?.days || 0} />
          <TimeUnit label="Horas" value={timeLeft?.hours || 0} />
          <TimeUnit label="Minutos" value={timeLeft?.minutes || 0} />
          <TimeUnit label="Segundos" value={timeLeft?.seconds || 0} />
        </div>
      )}

      <p className="mt-8 text-gray-400 text-center max-w-md">
        Depois da formatura, pretendo estudar e me formar em direito! Além de conhecer as melhores coisas que a vida tem a proporcionar. 
      </p>

      <footer className="absolute bottom-4 text-xs text-gray-500 text-center">
        Feito por {fullName} • Turma {turma} • Formatura 15/12/2025
      </footer>
<style jsx global>{`
  html, body {
    margin: 0;
    padding: 0;
    overflow: hidden; /* remove a barra de rolagem */
    height: 100%;
  }

  @keyframes fall {
    0% {
      transform: translateY(-10vh) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(110vh) rotate(360deg);
      opacity: 0.5;
    }
  }
  .animate-fall {
    animation: fall 6s linear infinite;
    position: absolute;
    top: -10vh;
    pointer-events: none;
  }
`}</style>

    </main>
  );
}

function TimeUnit({ label, value }) {
  return (
    <div className="flex flex-col items-center">
      <span
        className="px-4 py-2 rounded-xl border border-white/20 shadow-md bg-white/10 backdrop-blur-md text-white font-mono text-4xl md:text-5xl"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-sm text-gray-300 mt-1">{label}</span>
    </div>
  );
}
