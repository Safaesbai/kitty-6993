import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Cpu,
  Users2,
  MapPin,
  Phone,
  Printer,
  Building2,
  ChevronLeft,
  ChevronRight,
  Download,
  Send,
  ArrowUpRight,
} from "lucide-react";

const slides = [
  {
    img: "/images/actualite1.png",
    title: "Réunion du ministre avec les partenaires du secteur",
    date: "09/06/2026",
  },
  {
    img: "/images/actualite2.png",
    title: "Lancement de la nouvelle plateforme de pilotage numérique",
    date: "22/06/2026",
  },
  {
    img: "/images/actualite3.png",
    title: "Formation des équipes sur les nouveaux outils métiers",
    date: "01/07/2026",
  },
];

const objectifs = [
  { icon: Cpu, text: "Moderniser les infrastructures numériques du ministère" },
  { icon: ShieldCheck, text: "Assurer la sécurité et la fiabilité des systèmes d'information" },
  { icon: Users2, text: "Développer des services numériques au profit des citoyens" },
  { icon: Building2, text: "Accompagner la transformation digitale des directions" },
];

const projets = [
  {
    n: "01",
    titre: "Projet d'amélioration des réseaux",
    desc: "Renforcement des infrastructures et modernisation des réseaux hydrauliques.",
  },
  {
    n: "02",
    titre: "Plateforme de services citoyens",
    desc: "Mise en place d'un portail pour suivre les demandes et projets en ligne.",
  },
];

const agenda = [
  { date: "12/07/2026", label: "Réunion de coordination nationale" },
  { date: "20/07/2026", label: "Lancement du projet pilote" },
  { date: "30/07/2026", label: "Atelier de formation interne" },
];

const employes = [
  {
    img: "/images/person1.png",
    nom: "Ahmed El Idrissi",
    role: "Chef de projet",
    contact: "ahmed.elid@exemple.ma",
    tel: "06 12 34 56 78",
  },
  {
    img: "/images/person2.png",
    nom: "Fatima Zahra",
    role: "Ingénieure Systèmes",
    contact: "fatima.zahra@exemple.ma",
    tel: "06 98 76 54 32",
  },
];

function SectionHeading({
  eyebrow,
  title,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-10">
      <span
        className={`text-xs font-semibold uppercase tracking-[0.25em] ${
          dark ? "text-[#E4C77A]" : "text-[#1F5A96]"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-serif text-3xl md:text-4xl font-bold ${
          dark ? "text-white" : "text-[#0B2A4A]"
        }`}
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      <span className="mt-4 block h-[3px] w-14 bg-[#C6972B]" />
    </div>
  );
}

export default function Index() {
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="min-h-screen bg-[#F7F5EF] text-[#16233A]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#0B2A4A]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <div className="flex items-center gap-4">
            <img src="/images/logo-ministere.png" alt="Logo Ministère de l'Équipement et de l'Eau" className="h-14 w-14 rounded-full object-cover ring-2 ring-[#C6972B]/40" />
            <img src="/images/logo-maroc.png" alt="Logo Royaume du Maroc" className="h-14 w-14 rounded-full object-cover ring-2 ring-[#C6972B]/40" />
          </div>
          <div className="flex flex-1 flex-col items-end text-right">
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#1F5A96]">
              Intranet Ministériel Sécurisé
            </span>
            <h1
              className="mt-1 text-lg font-bold leading-tight text-[#0B2A4A] md:text-2xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Direction des Systèmes d'Information du Numérique
            </h1>
          </div>
        </div>
        <div className="h-[3px] w-full bg-gradient-to-r from-[#0B2A4A] via-[#C6972B] to-[#0B2A4A]" />
      </header>

      {/* HERO */}
      <section
        id="description"
        className={`relative overflow-hidden bg-[#0B2A4A] transition-all duration-700 ${
          visible ? "opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(198,151,43,0.35), transparent 40%), radial-gradient(circle at 85% 80%, rgba(31,90,150,0.5), transparent 45%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E4C77A]">
              Notre mission
            </span>
            <h2
              className="mt-4 max-w-xl text-3xl font-bold leading-tight text-white md:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Piloter la transformation numérique du Ministère de l'Équipement et de l'Eau
            </h2>
            <span className="mt-5 block h-[3px] w-16 bg-[#C6972B]" />
            <p className="mt-6 max-w-xl text-[15px] leading-8 text-white/80">
              La Direction des Systèmes d'Information du Numérique est chargée de concevoir,
              développer et maintenir les systèmes d'information au sein du Ministère de
              l'Équipement et de l'Eau, en vue de moderniser les infrastructures numériques et
              d'accompagner la transformation digitale du secteur.
            </p>

            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {objectifs.map((o, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-4"
                >
                  <o.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#E4C77A]" />
                  <span className="text-sm leading-6 text-white/90">{o.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid content-start gap-5">
            <div className="rounded-xl border border-[#C6972B]/30 bg-white p-7 shadow-xl">
              <span className="inline-flex rounded-full bg-[#0B2A4A]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2A4A]">
                DSIN
              </span>
              <h3
                className="mt-4 text-lg font-bold text-[#0B2A4A]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Page de profil de la direction
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#5B6B84]">
                Un espace structuré pour présenter l'identité, les missions et les projets de la
                DSIN.
              </p>
            </div>
            <div className="rounded-xl border border-[#C6972B]/50 bg-gradient-to-br from-[#123A63] to-[#0B2A4A] p-7 shadow-xl">
              <span className="inline-flex rounded-full bg-[#C6972B]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E4C77A]">
                Intranet
              </span>
              <h3
                className="mt-4 text-lg font-bold text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Communication interne
              </h3>
              <p className="mt-2 text-sm leading-7 text-white/75">
                Renforcez l'accès aux services, la collaboration et le partage d'information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACTUALITES */}
      <section id="actualites" className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading eyebrow="Vie institutionnelle" title="Les actualités" />

        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          <div className="relative h-[420px] w-full">
            {slides.map((s, i) => (
              <img
                key={i}
                src={s.img}
                alt={s.title}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  i === slide ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-8">
              <div>
                <p className="text-lg font-bold text-white">{slides[slide].title}</p>
                <span className="text-sm text-[#E4C77A]">{slides[slide].date}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-[#0B2A4A] shadow-lg transition hover:bg-[#C6972B] hover:text-white"
            aria-label="Précédent"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => setSlide((slide + 1) % slides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-[#0B2A4A] shadow-lg transition hover:bg-[#C6972B] hover:text-white"
            aria-label="Suivant"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === slide ? "w-8 bg-[#C6972B]" : "w-2.5 bg-[#0B2A4A]/20"
              }`}
              aria-label={`Aller à la diapositive ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* PROJETS + AGENDA */}
      <section id="projets-agenda" className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="En cours" title="Nos projets" />
            <div className="grid gap-5">
              {projets.map((p) => (
                <div
                  key={p.n}
                  className="group flex gap-5 rounded-xl border border-[#0B2A4A]/10 bg-[#F7F5EF] p-6 transition hover:border-[#C6972B]/50 hover:shadow-lg"
                >
                  <span
                    className="text-3xl font-bold text-[#C6972B]/50"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {p.n}
                  </span>
                  <div>
                    <h4 className="font-bold text-[#0B2A4A]">{p.titre}</h4>
                    <p className="mt-2 text-sm leading-7 text-[#5B6B84]">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="À venir" title="Agenda" />
            <ul className="grid gap-4">
              {agenda.map((a, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-xl border border-[#0B2A4A]/10 bg-[#F7F5EF] px-6 py-5"
                >
                  <span className="text-sm font-medium text-[#16233A]">{a.label}</span>
                  <span className="rounded-full bg-[#0B2A4A] px-3 py-1 text-xs font-bold text-[#E4C77A]">
                    {a.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* EMPLOYES */}
      <section id="employes" className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading eyebrow="L'équipe" title="Nos employés" />
        <div className="grid gap-8 sm:grid-cols-2">
          {employes.map((e, i) => (
            <div
              key={i}
              className="flex flex-col items-center rounded-2xl border border-[#0B2A4A]/10 bg-white p-8 text-center shadow-sm transition hover:shadow-xl"
            >
              <img
                src={e.img}
                alt={e.nom}
                className="h-28 w-28 rounded-full border-4 border-[#C6972B]/40 object-cover"
              />
              <h4
                className="mt-5 text-lg font-bold text-[#0B2A4A]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {e.nom}
              </h4>
              <p className="mt-1 text-sm font-medium uppercase tracking-wide text-[#1F5A96]">
                {e.role}
              </p>
              <p className="mt-3 text-sm text-[#5B6B84]">
                {e.contact} — {e.tel}
              </p>
              <a
                href="#"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C6972B] hover:text-[#0B2A4A]"
              >
                <Download className="h-4 w-4" /> Télécharger le CV
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#0B2A4A] py-20">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Nous joindre" title="Contact" dark />
            <div className="grid gap-5">
              <p className="flex items-start gap-3 text-sm leading-7 text-white/85">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E4C77A]" />
                Av. El Hadi, Rabat, Maroc
              </p>
              <p className="flex items-start gap-3 text-sm leading-7 text-white/85">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E4C77A]" />
                +212 5 37 00 00 00
              </p>
              <p className="flex items-start gap-3 text-sm leading-7 text-white/85">
                <Printer className="mt-0.5 h-5 w-5 shrink-0 text-[#E4C77A]" />
                +212 5 37 00 00 01
              </p>
              <p className="flex items-start gap-3 text-sm leading-7 text-white/85">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E4C77A]" />
                Direction des Systèmes d'Information
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-2xl">
            <h3
              className="mb-6 text-lg font-bold text-[#0B2A4A]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Formulaire de contact
            </h3>
            <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0B2A4A]">
                    Nom *
                  </label>
                  <input
                    required
                    className="w-full rounded-lg border border-[#0B2A4A]/15 bg-[#F7F5EF] px-4 py-3 text-sm outline-none focus:border-[#1F5A96] focus:ring-2 focus:ring-[#1F5A96]/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0B2A4A]">
                    Prénom *
                  </label>
                  <input
                    required
                    className="w-full rounded-lg border border-[#0B2A4A]/15 bg-[#F7F5EF] px-4 py-3 text-sm outline-none focus:border-[#1F5A96] focus:ring-2 focus:ring-[#1F5A96]/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0B2A4A]">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="w-full rounded-lg border border-[#0B2A4A]/15 bg-[#F7F5EF] px-4 py-3 text-sm outline-none focus:border-[#1F5A96] focus:ring-2 focus:ring-[#1F5A96]/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0B2A4A]">
                  Objet *
                </label>
                <input
                  required
                  className="w-full rounded-lg border border-[#0B2A4A]/15 bg-[#F7F5EF] px-4 py-3 text-sm outline-none focus:border-[#1F5A96] focus:ring-2 focus:ring-[#1F5A96]/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0B2A4A]">
                  Télécharger (CV ou fichier)
                </label>
                <input
                  type="file"
                  className="w-full rounded-lg border border-dashed border-[#0B2A4A]/25 bg-[#F7F5EF] px-4 py-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0B2A4A]">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full rounded-lg border border-[#0B2A4A]/15 bg-[#F7F5EF] px-4 py-3 text-sm outline-none focus:border-[#1F5A96] focus:ring-2 focus:ring-[#1F5A96]/20"
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 rounded-lg border border-dashed border-[#0B2A4A]/25 bg-[#F7F5EF] px-4 py-3 text-center text-xs text-[#5B6B84]">
                  [ CAPTCHA ]
                </div>
                <input
                  placeholder="Entrez les caractères"
                  required
                  className="flex-[1.3] rounded-lg border border-[#0B2A4A]/15 bg-[#F7F5EF] px-4 py-3 text-sm outline-none focus:border-[#1F5A96] focus:ring-2 focus:ring-[#1F5A96]/20"
                />
              </div>
              <button
                type="submit"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#0B2A4A] py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#C6972B]"
              >
                <Send className="h-4 w-4" /> Envoyer
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#C6972B]/30 bg-[#071B33] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
          <div className="flex items-center gap-4">
            <img src="/images/logo-ministere.png" alt="Logo Ministère" className="h-10 w-10 rounded-full object-cover opacity-90" />
            <img src="/images/logo-maroc.png" alt="Logo Royaume du Maroc" className="h-10 w-10 rounded-full object-cover opacity-90" />
          </div>
          <p className="text-sm text-white/60">
            © 2026 Ministère de l'Équipement et de l'Eau — Direction des Systèmes d'Information du
            Numérique
          </p>
          <a
            href="#header"
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#E4C77A] hover:text-white"
          >
            Retour en haut <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
