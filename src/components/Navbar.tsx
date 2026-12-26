"use client";

import { useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import RadioPlayer, { type RadioTrack } from "./RadioPlayer";
import DynamicLogo from "./DynamicLogo";
import Link from "next/link";
import { Locale } from "@/i18n";
import { GEAR_ACTIVO } from "@/config";

export default function Navbar({ dict, ui, lang, radio }: { dict: any, ui: any, lang: Locale, radio: RadioTrack[] }) {
  const [isOpen, setIsOpen] = useState(false);

  // Rutas completas para que el menu tambien funcione desde /galeria
  const navLinks = [
    { name: dict.trabajos, href: `/${lang}#trabajos` },
    { name: <><span className="text-amber-500">Z</span>Estudio</>, href: `/${lang}#estudio` },
    // Gear se enciende y se apaga desde GEAR_ACTIVO, en src/config.ts
    ...(GEAR_ACTIVO ? [{ name: dict.gear, href: `/${lang}/gear` }] : []),
    { name: dict.nosotros, href: `/${lang}#sobre-nosotros` },
    { name: dict.contacto, href: `/${lang}#contacto` },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href={`/${lang}#inicio`} className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
              <DynamicLogo />
            </Link>
          </div>
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-neutral-300 hover:text-amber-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="ml-4 pl-4 border-l border-neutral-800 self-center">
                <RadioPlayer tracks={radio} labels={{ on: ui.radioOn, off: ui.radioOff }} />
              </div>

              {/* Language Switcher */}
              <div className="flex items-center gap-2">
                <Link href="/es" className={`text-sm font-medium hover:text-amber-500 transition-colors ${lang === 'es' ? 'text-amber-500' : 'text-neutral-500'}`}>ES</Link>
                <Link href="/en" className={`text-sm font-medium hover:text-amber-500 transition-colors ${lang === 'en' ? 'text-amber-500' : 'text-neutral-500'}`}>EN</Link>
                <Link href="/ca" className={`text-sm font-medium hover:text-amber-500 transition-colors ${lang === 'ca' ? 'text-amber-500' : 'text-neutral-500'}`}>CA</Link>
              </div>

              <a
                href="https://instagram.com/zestudiobcn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ui.instagram}
                className="self-center text-neutral-400 hover:text-amber-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>

            </div>
          </div>
          <div className="-mr-2 flex items-center gap-4 lg:hidden">
            <a
              href="https://instagram.com/zestudiobcn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.instagram}
              className="text-neutral-400 hover:text-amber-500 transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <RadioPlayer tracks={radio} labels={{ on: ui.radioOn, off: ui.radioOff }} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">{ui.openMenu}</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-neutral-900 border-b border-neutral-800" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-neutral-300 hover:text-amber-500 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Mobile Language Switcher */}
            <div className="flex items-center gap-4 px-3 py-4 mt-2 border-t border-neutral-800">
              <Link href="/es" className={`text-base font-medium ${lang === 'es' ? 'text-amber-500' : 'text-neutral-500'}`}>ES</Link>
              <Link href="/en" className={`text-base font-medium ${lang === 'en' ? 'text-amber-500' : 'text-neutral-500'}`}>EN</Link>
              <Link href="/ca" className={`text-base font-medium ${lang === 'ca' ? 'text-amber-500' : 'text-neutral-500'}`}>CA</Link>
              <a
                href="https://instagram.com/zestudiobcn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ui.instagram}
                className="ml-auto text-neutral-400 hover:text-amber-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
