"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useMotionPreference } from "@/components/interactive/MotionPreference";
import { Menu, X, Play, Pause } from "lucide-react";
import { dictionaryPtBR } from "@/data/dictionary";

const { author, navigation } = dictionaryPtBR;
const navLinks = [
  { href: "#drive-audit", label: navigation.projects },
  { href: "#experiencia", label: navigation.experience },
  { href: "#competencias", label: navigation.skills },
  { href: "#tech-lab", label: navigation.techLab },
  { href: "#contato", label: navigation.contact },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bcebd2]";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { enabled, toggle } = useMotionPreference();
  const MotionIcon = enabled ? Pause : Play;
  const navId = useId();

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      menuButton.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#3b4b42] bg-[#18201c] text-[#f3efe5]">
      <div className="mx-auto flex h-16 max-w-[75rem] items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href="#top"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex min-h-[2.75rem] items-center gap-2.5 rounded-sm text-sm font-semibold hover:text-[#bcebd2] motion-safe:transition-colors ${focusRing}`}
          aria-label={`${author.name}, início`}
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center font-serif text-2xl italic tracking-tighter text-[#bcebd2]"
          >
            TA
          </span>
          <span className="hidden min-[480px]:inline">{author.name}</span>
        </Link>

        <button
          type="button"
          onClick={toggle}
          className={`ml-auto inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm px-2 text-xs font-medium text-[#bcebd2] hover:text-white lg:order-last lg:ml-2 lg:pl-4 lg:border-l lg:border-[#506459] ${focusRing}`}
        >
          <MotionIcon aria-hidden="true" className="size-3.5 fill-current" />
          {enabled ? "Pausar animações" : "Ativar animações"}
        </button>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-[#506459] hover:bg-[#293b32] motion-safe:transition-colors lg:hidden ${focusRing}`}
          aria-controls={navId}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <nav
          id={navId}
          aria-label="Navegação principal"
          className={`${mobileMenuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh_-_4rem)] flex-col gap-1 overflow-y-auto border-y border-[#3b4b42] bg-[#18201c] px-6 py-3 lg:static lg:ml-auto lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-1.5 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 xl:gap-3`}
        >
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className={`inline-flex min-h-[2.75rem] items-center rounded-sm px-2.5 text-sm font-medium motion-safe:transition-colors lg:whitespace-nowrap ${focusRing} ${
                href === "#contato"
                  ? "underline underline-offset-4 text-[#bcebd2] hover:text-white"
                  : "text-[#d8ded8] hover:bg-[#293b32] hover:text-[#f3efe5]"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
