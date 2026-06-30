import Link from "next/link";
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";

const columns = [
  {
    title: "Платформа",
    links: [
      { label: "Мүмкіндіктер", href: "#features" },
      { label: "Курстар", href: "#courses" },
      { label: "Баға", href: "#pricing" },
    ],
  },
  {
    title: "Компания",
    links: [
      { label: "Біз туралы", href: "#about" },
      { label: "Байланыс", href: "#contact" },
      { label: "Мансап", href: "#" },
    ],
  },
  {
    title: "Қолдау",
    links: [
      { label: "Көмек орталығы", href: "#" },
      { label: "Құпиялылық саясаты", href: "#" },
      { label: "Қолдану шарттары", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="about" className="border-t border-border bg-white">
      <div className="container grid gap-10 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold">Niigem800</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/60">
            Моңғолиядағы Баян-Өлгий аймағындағы оқушыларға арналған Нийгэм судлал пәні бойынша ЭЕШ дайындық
            платформасы.
          </p>
          <div className="mt-5 space-y-2 text-sm text-foreground/60">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Өлгий қаласы, Баян-Өлгий аймағы, Моңғолия</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@niigem800.mn</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +976 7012 3456</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-foreground">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-foreground/60 hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border py-6">
        <p className="container text-center text-xs text-foreground/45">
          © 2026 Niigem800. Барлық құқықтар қорғалған.
        </p>
      </div>
    </footer>
  );
}
