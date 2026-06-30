"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BookOpenCheck, Sparkles, Check } from "lucide-react";

const roles = [
  {
    icon: ShieldCheck,
    title: "Директор панелі",
    desc: "Барлық платформаны бақылау және басқару.",
    points: ["Мұғалім қосу / бекіту", "Жалпы статистика мен аналитика", "Курс пен тесттерді басқару", "Хабарландыру жариялау"],
    color: "primary",
  },
  {
    icon: BookOpenCheck,
    title: "Мұғалім панелі",
    desc: "Өз курстарын толық басқару құралдары.",
    points: ["Видео сабақ, PDF қосу", "Тест және Mock Exam жасау", "Оқушы нәтижесін бақылау", "Әлсіз тақырыптарды талдау"],
    color: "secondary",
  },
  {
    icon: Sparkles,
    title: "Оқушы панелі",
    desc: "Жеке оқу прогресі мен ынталандыру жүйесі.",
    points: ["XP, Level, Daily Streak", "Жеке прогресс пен аналитика", "Flashcard және тест жаттығулары", "Рейтинг кестесі"],
    color: "primary",
  },
];

export function Roles() {
  return (
    <section className="bg-muted/40 py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">Үш кабинет</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Әр пайдаланушыға — өз құралы
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {roles.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl border border-border bg-white p-7 shadow-card"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                  r.color === "primary" ? "bg-primary-50 text-primary-600" : "bg-secondary-50 text-secondary-600"
                }`}
              >
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{r.title}</h3>
              <p className="mt-1.5 text-sm text-foreground/60">{r.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {r.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
