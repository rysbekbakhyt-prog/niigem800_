"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Тегін",
    price: "0",
    period: "әрқашан",
    desc: "Платформаны танысу үшін",
    features: ["1 бөлімге қолжетімділік", "Күніне 1 тест", "Негізгі флэшкарталар", "Жалпы рейтинг"],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "15,000",
    period: "айына, ₮",
    desc: "Толық дайындық үшін",
    features: ["Барлық 5 бөлімге қолжетімділік", "Шексіз тест және Mock Exam", "Толық аналитика", "PDF материалдар", "Жеке прогресс есебі"],
    highlighted: true,
  },
  {
    name: "Мектеп",
    price: "Келісімді",
    period: "жылдық",
    desc: "Мектептерге арналған",
    features: ["Директор және мұғалім панелі", "Шексіз оқушы саны", "Мектеп аналитикасы", "Кеңейтілген қолдау"],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">Баға</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Барлығына қолжетімді жоспар</h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative rounded-3xl border p-7",
                p.highlighted
                  ? "border-primary-300 bg-gradient-to-b from-primary-50 to-white shadow-soft"
                  : "border-border bg-white shadow-card"
              )}
            >
              {p.highlighted && (
                <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                  Ең танымал
                </span>
              )}
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-foreground/55">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold tracking-tight">{p.price}</span>
                <span className="text-sm text-foreground/55">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button className="mt-7 w-full" variant={p.highlighted ? "default" : "outline"} asChild>
                <Link href="/register">Таңдау</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
