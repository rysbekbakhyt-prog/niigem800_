"use client";

import { motion } from "framer-motion";
import {
  PlayCircle,
  Layers,
  ClipboardCheck,
  Timer,
  Flame,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: PlayCircle,
    title: "Видео сабақтар",
    desc: "Әр тақырып бойынша қысқа әрі түсінікті видео сабақтар мен толық конспект, PDF материалдар.",
    color: "primary",
  },
  {
    icon: Layers,
    title: "Flashcard жүйесі",
    desc: "Негізгі ұғымдарды жылдам есте сақтауға арналған интерактивті флэшкарталар.",
    color: "secondary",
  },
  {
    icon: ClipboardCheck,
    title: "Тақырыптық тесттер",
    desc: "10, 20, 30 немесе 50 сұрақтан тұратын тесттер, толық түсіндірмесімен бірге.",
    color: "primary",
  },
  {
    icon: Timer,
    title: "Mock Exam",
    desc: "Нағыз ЭЕШ форматындағы таймерлі сынақ емтихан, толық статистикамен.",
    color: "secondary",
  },
  {
    icon: Flame,
    title: "Gamification",
    desc: "XP, деңгей, жетістіктер, daily streak және рейтинг — оқу қызықты болады.",
    color: "primary",
  },
  {
    icon: BarChart3,
    title: "Терең аналитика",
    desc: "Әлсіз тақырыптарды анықтап, прогресіңізді апта/ай бойынша бақылаңыз.",
    color: "secondary",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">Мүмкіндіктер</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Дайындықтың әр қадамы ойластырылған
          </h2>
          <p className="mt-4 text-foreground/65">
            Niigem800 — оқу, жаттығу және нәтижені бақылауды бір экранға біріктірген платформа.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group rounded-2xl border border-border bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                  f.color === "primary" ? "bg-primary-50 text-primary-600" : "bg-secondary-50 text-secondary-600"
                } transition-transform group-hover:scale-110`}
              >
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
