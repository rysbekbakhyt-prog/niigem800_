"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Trophy, Zap, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const EXAM_DATE = new Date("2027-06-14T09:00:00");

function useCountdown(target: Date) {
  const [days, setDays] = React.useState<number | null>(null);
  React.useEffect(() => {
    const diff = target.getTime() - Date.now();
    setDays(Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24))));
  }, [target]);
  return days;
}

const floatUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.6, ease: "easeOut" as const },
  }),
};

export function Hero() {
  const days = useCountdown(EXAM_DATE);

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-16 lg:pb-28 lg:pt-20">
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-primary-100 blur-3xl" />
      <div className="absolute -top-10 left-0 -z-10 h-72 w-72 rounded-full bg-secondary-100 blur-3xl" />

      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <motion.div initial="hidden" animate="show" custom={0} variants={floatUp}>
          <motion.div
            custom={0}
            variants={floatUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
            </span>
            Баян-Өлгий аймағында 1800+ оқушы қолданады
          </motion.div>

          <motion.h1
            custom={1}
            variants={floatUp}
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">Niigem800</span>
            <br />
            ЭЕШ-ке нақты дайындалыңыз
          </motion.h1>

          <motion.p custom={2} variants={floatUp} className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70">
            Моңғолиядағы Нийгэм судлал пәні бойынша ЭЕШ-ке дайындалуға арналған заманауи онлайн платформа.
            Видео сабақтар, флэшкарталар, тақырыптық тесттер және нағыз форматтағы Mock Exam — бәрі бір жерде.
          </motion.p>

          <motion.div custom={3} variants={floatUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/register">
                Оқуды бастау <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Кіру</Link>
            </Button>
          </motion.div>

          <motion.div custom={4} variants={floatUp} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-foreground/60">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Тегін бастау</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Қазақша интерфейс</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Нағыз ЭЕШ форматы</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-md rounded-3xl border border-border bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/40">ЭЕШ-ке дейін</p>
                <p className="mt-1 text-3xl font-extrabold text-foreground tabular-nums">
                  {days ?? "—"} <span className="text-base font-medium text-foreground/50">күн</span>
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                <Zap className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-muted p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground/70">Жалпы дайындық</span>
                  <span className="font-semibold text-primary-700">64%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "64%" }}
                    transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-2xl border border-border p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                    <Flame className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-none">18</p>
                    <p className="text-xs text-foreground/50">күн streak</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-border p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-none">#7</p>
                    <p className="text-xs text-foreground/50">рейтингте</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="absolute -right-6 -top-6 hidden rotate-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-soft sm:block"
          >
            <p className="text-xs text-foreground/50">Соңғы тест</p>
            <p className="text-lg font-bold text-primary-600">85%</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
