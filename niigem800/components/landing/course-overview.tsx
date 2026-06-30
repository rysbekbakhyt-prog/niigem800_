"use client";

import { motion } from "framer-motion";
import { Users, Palette, Scale, TrendingUp, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, any> = { Users, Palette, Scale, TrendingUp, Globe };

const courseSections = [
  { icon: "Users", title: "Нийгэм, Нийгмийн харилцаа", lessons: 14, color: "primary" },
  { icon: "Palette", title: "Соёл", lessons: 11, color: "secondary" },
  { icon: "Scale", title: "Эрх зүй", lessons: 16, color: "primary" },
  { icon: "TrendingUp", title: "Эдийн засаг", lessons: 13, color: "secondary" },
  { icon: "Globe", title: "Олон улсын харилцаа", lessons: 10, color: "primary" },
];

export function CourseOverview() {
  return (
    <section id="courses" className="py-20 lg:py-28">
      <div className="container">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">Курс</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Нийгэм судлал — толық бағдарлама
            </h2>
            <p className="mt-4 text-foreground/65">
              ЭЕШ бағдарламасына сай 5 негізгі бөлім, 64 тақырып. Әр бөлімде видео сабақ, конспект, PDF,
              флэшкарта және тақырыптық тест бар.
            </p>
            <Button className="mt-8" asChild>
              <Link href="/register">
                Курсты бастау <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {courseSections.map((s, i) => {
              const Icon = iconMap[s.icon];
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  className={`rounded-2xl border border-border bg-white p-5 shadow-card ${
                    i === 4 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${
                      s.color === "primary" ? "bg-primary-50 text-primary-600" : "bg-secondary-50 text-secondary-600"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-foreground/55">{s.lessons} сабақ</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
