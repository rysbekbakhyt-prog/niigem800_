"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-secondary-600 px-8 py-16 text-center text-white sm:px-16"
        >
          <div className="absolute inset-0 bg-grid-pattern bg-[size:28px_28px] opacity-10" />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            ЭЕШ-ке бүгіннен бастап дайындалыңыз
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/85">
            Баян-Өлгий аймағындағы мыңдаған оқушы қосылған платформаға қазір тіркеліңіз — бірінші қадам тегін.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" variant="secondary" className="bg-white text-primary-700 hover:bg-white/90" asChild>
              <Link href="/register">
                Тегін тіркелу <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10" asChild>
              <Link href="#about">Көбірек білу</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
