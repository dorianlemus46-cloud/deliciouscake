"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cake,
  UtensilsCrossed,
  Slice,
  Truck,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const WA_LINK =
  "https://wa.me/524433560183?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido";

const GALLERY = [
  { src: "/images/pastel1.jpg", alt: "Pastel de fondant personalizado" },
  { src: "/images/pastel2.jpg", alt: "Pastel para XV años" },
  { src: "/images/pastel3.jpg", alt: "Pastel de bodas" },
  { src: "/images/pastel4.jpg", alt: "Pastel de cumpleaños" },
  { src: "/images/pastel5.jpg", alt: "Pastel artesanal de fondant" },
  { src: "/images/pastel6.jpg", alt: "Cupcakes y postres" },
  { src: "/images/pastel7.jpg", alt: "Pastel personalizado" },
  { src: "/images/pastel8.jpg", alt: "Mesa de postres" },
  { src: "/images/pastel9.jpg", alt: "Pastel de celebración" },
  { src: "/images/pastel11.jpg", alt: "Pastel de fondant detallado" },
  { src: "/images/pastel12.jpg", alt: "Pastel especial" },
  { src: "/images/pastel13.jpg", alt: "Pastel artístico" },
  { src: "/images/pastel14.jpg", alt: "Pastel hecho en casa" },
];

const FEATURES = [
  {
    Icon: Cake,
    title: "Pasteles de fondant",
    desc: "Cada diseño es único. Cuéntanos tu idea y lo hacemos realidad — desde el boceto hasta la entrega.",
  },
  {
    Icon: UtensilsCrossed,
    title: "Mesas de postres",
    desc: "Cupcakes, galletas, donas y más. Todo coordinado para que tu evento se vea increíble.",
  },
  {
    Icon: Slice,
    title: "Rebanadas y porciones",
    desc: "Cuando quieres el sabor sin la fiesta. Perfectas para antojos o para compartir en la oficina.",
  },
  {
    Icon: Truck,
    title: "Envío a domicilio",
    desc: "Te lo llevamos directo. Sin excusas para no tener pastel en tu celebración.",
  },
];

const OCCASIONS = ["Bodas", "XV Años", "Cumpleaños", "Baby Shower", "Bautizo"];

const TESTIMONIALS = [
  {
    name: "Ana García",
    occasion: "Boda",
    text: "El pastel de mi boda fue perfecto. Todos me preguntaron de dónde era. Llegó a tiempo, impecable, y el sabor no tiene comparación.",
    initial: "A",
  },
  {
    name: "Carlos Martínez",
    occasion: "XV Años",
    text: "Pedí la mesa de postres para los XV de mi hija y quedamos encantados. El fondant perfectamente ejecutado y los cupcakes desaparecieron en minutos.",
    initial: "C",
  },
  {
    name: "Sofía Ramírez",
    occasion: "Cumpleaños",
    text: "Llevo tres cumpleaños seguidos pidiendo aquí. La calidad es siempre la misma: excelente. Y la atención es rapidísima por WhatsApp.",
    initial: "S",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFF9FC" }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#FECDD3]">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <span
            className="text-2xl font-semibold text-[#F472B6]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Delicious Cake
          </span>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#1A0A14]/70">
            <a href="#especialidades" className="hover:text-[#F472B6] transition-colors">
              Especialidades
            </a>
            <a href="#galeria" className="hover:text-[#F472B6] transition-colors">
              Galería
            </a>
            <a href="#contacto" className="hover:text-[#F472B6] transition-colors">
              Contacto
            </a>
          </div>

          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-[#F472B6] hover:bg-[#ec4899] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:shadow-[0_4px_20px_rgba(244,114,182,0.4)] active:scale-95"
          >
            <MessageCircle size={16} />
            Haz tu pedido
          </a>

          <button
            className="md:hidden p-2 text-[#1A0A14] rounded-lg"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden bg-white border-b border-[#FECDD3]"
            >
              <div className="px-5 py-4 flex flex-col gap-4">
                {["especialidades", "galeria", "contacto"].map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className="capitalize text-[#1A0A14]/70 font-medium py-1 hover:text-[#F472B6] transition-colors"
                  >
                    {id}
                  </a>
                ))}
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#F472B6] text-white font-semibold py-3 rounded-full mt-1"
                >
                  <MessageCircle size={16} />
                  Haz tu pedido
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* HERO */}
        <section className="pt-28 pb-16 px-5 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="flex flex-col gap-5"
            >
              <motion.div variants={fadeUp}>
                <Badge className="bg-[#FB923C]/15 text-[#c2410c] border-[#FB923C]/30 font-medium px-4 py-1 text-sm rounded-full">
                  🚗 Envío a domicilio disponible
                </Badge>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-6xl font-bold leading-tight text-[#1A0A14]"
                style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}
              >
                Pasteles que se roban el show
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg text-[#1A0A14]/65 leading-relaxed"
              >
                Fondant personalizado, mesas de postres y todo lo que hace especial tu
                celebración. Hecho en casa, en Michoacán — con el cuidado que se nota.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-3 pt-2"
              >
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#F472B6] hover:bg-[#ec4899] text-white font-semibold text-base px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-[0_6px_24px_rgba(244,114,182,0.45)] active:scale-95"
                >
                  <MessageCircle size={18} />
                  Haz tu pedido por WhatsApp
                </a>
                <a
                  href="#galeria"
                  className="inline-flex items-center justify-center text-[#F472B6] font-semibold text-base px-7 py-3.5 rounded-full border border-[#FECDD3] hover:bg-[#FECDD3]/30 transition-colors"
                >
                  Ver galería
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
                <Image
                  src="/images/pastel1.jpg"
                  alt="Pastel de fondant personalizado de Delicious Cake"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F472B6]/30 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-[0_8px_32px_rgba(244,114,182,0.2)] px-5 py-3 border border-[#FECDD3]">
                <p className="text-xs text-[#1A0A14]/50 font-medium">
                  Fondant 100% personalizado
                </p>
                <p
                  className="text-[#F472B6] font-bold text-lg"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  ¡Tu diseño, tu pastel!
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ESPECIALIDADES */}
        <section id="especialidades" className="py-20 px-5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="flex flex-col items-center text-center mb-14 gap-3"
            >
              <motion.span
                variants={fadeUp}
                className="text-[#FB923C] font-semibold text-sm uppercase tracking-widest"
              >
                Lo que hacemos
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-4xl font-bold text-[#1A0A14]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Más que pasteles
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-[#1A0A14]/60 max-w-lg text-base leading-relaxed"
              >
                Cada pedido es diferente porque cada celebración es diferente. Aquí no hay
                plantillas — solo lo que tú imaginas.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {FEATURES.map((f) => (
                <motion.div
                  key={f.title}
                  variants={fadeUp}
                  className="bg-white rounded-3xl p-6 border border-[#FECDD3] hover:border-[#F472B6]/40 hover:shadow-[0_8px_32px_rgba(244,114,182,0.12)] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#F472B6]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#F472B6]/20 transition-colors">
                    <f.Icon size={22} className="text-[#F472B6]" />
                  </div>
                  <h3
                    className="text-lg font-semibold text-[#1A0A14] mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm text-[#1A0A14]/60 leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* OCASIONES */}
        <section className="py-12 px-5 bg-[#F472B6]">
          <div className="max-w-6xl mx-auto flex flex-col items-center gap-6 text-center">
            <p className="text-white/80 text-sm font-semibold uppercase tracking-widest">
              Para cada ocasión
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {OCCASIONS.map((o) => (
                <span
                  key={o}
                  className="bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-default"
                >
                  {o}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* GALERÍA */}
        <section id="galeria" className="py-20 px-5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="flex flex-col items-center text-center mb-12 gap-3"
            >
              <motion.span
                variants={fadeUp}
                className="text-[#FB923C] font-semibold text-sm uppercase tracking-widest"
              >
                Nuestro trabajo
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-4xl font-bold text-[#1A0A14]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cada pastel, una historia
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="columns-2 md:columns-3 gap-4 space-y-4"
            >
              {GALLERY.map((img, i) => (
                <motion.div
                  key={img.src}
                  variants={fadeUp}
                  className="relative overflow-hidden rounded-2xl break-inside-avoid group"
                  style={{ aspectRatio: i % 3 === 1 ? "3/4" : "4/5" }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A14]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section className="py-20 px-5" style={{ backgroundColor: "#fff5f9" }}>
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="flex flex-col items-center text-center mb-14 gap-3"
            >
              <motion.span
                variants={fadeUp}
                className="text-[#FB923C] font-semibold text-sm uppercase tracking-widest"
              >
                Lo que dicen
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-4xl font-bold text-[#1A0A14]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Clientes que vuelven
              </motion.h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {TESTIMONIALS.map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeUp}
                  className="bg-white rounded-3xl p-7 border border-[#FECDD3] hover:shadow-[0_8px_32px_rgba(244,114,182,0.12)] transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#F472B6] rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {t.initial}
                    </div>
                    <div>
                      <p className="font-semibold text-[#1A0A14] text-sm">{t.name}</p>
                      <p className="text-xs text-[#1A0A14]/50">{t.occasion}</p>
                    </div>
                  </div>
                  <p className="text-[#1A0A14]/70 text-sm leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-4 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-[#FB923C] text-sm">
                        ★
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CONTACTO CTA */}
        <section id="contacto" className="py-24 px-5">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="bg-[#F472B6] rounded-3xl px-8 py-14 flex flex-col items-center gap-6"
            >
              <motion.span
                variants={fadeUp}
                className="text-white/80 font-semibold text-sm uppercase tracking-widest"
              >
                ¿Lista tu celebración?
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-5xl font-bold text-white leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Escríbenos y te cotizamos en minutos
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-white/80 text-base leading-relaxed max-w-md"
              >
                Sin formularios complicados. Cuéntanos qué necesitas por WhatsApp y te
                damos precio, disponibilidad y tiempo de entrega.
              </motion.p>
              <motion.a
                variants={fadeUp}
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-white text-[#F472B6] font-bold text-lg px-8 py-4 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.18)] transition-shadow"
              >
                <MessageCircle size={22} />
                Haz tu pedido por WhatsApp
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1A0A14] text-white/60 py-10 px-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span
              className="text-xl font-semibold text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Delicious Cake
            </span>
            <p className="text-xs">Michoacán, México · Hecho en casa con amor</p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/delicious5600/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Delicious Cake"
              className="text-white/50 hover:text-[#F472B6] transition-colors"
            >
              {/* Instagram SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100071112347053"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Delicious Cake"
              className="text-white/50 hover:text-[#F472B6] transition-colors"
            >
              {/* Facebook SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@deliciouscake696"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de Delicious Cake"
              className="text-white/50 hover:text-[#F472B6] transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.42a8.16 8.16 0 004.77 1.52V7.49a4.85 4.85 0 01-1.01-.8z" />
              </svg>
            </a>
          </div>

          <p className="text-xs text-center md:text-right">
            © 2025 Delicious Cake · Michoacán, México
          </p>
        </div>
      </footer>
    </div>
  );
}
