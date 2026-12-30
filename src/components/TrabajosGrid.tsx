"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Disc3, ExternalLink, Pause, Play } from "lucide-react";
/** Sirve tanto para canciones como para episodios de podcast */
export type Ficha = {
  spotifyId: string;
  title: string;
  artists: string[];
  cover: string;
  preview: string;
  /** Un disco entero enlaza al album en vez de al tema */
  tipo?: "track" | "album";
  /** Certificacion de Promusicae */
  premio?: "platino" | "oro";
  /** En un disco, la cancion que tiene el premio */
  premioDe?: string;
};
import { pausarRadio } from "./RadioPlayer";

type Dict = { showMore: string; showLess: string; showAll?: string };
type Ui = { play: string; pause: string; cover: string; onSpotify: string; platinum: string; gold: string };

export default function TrabajosGrid({
  trabajos,
  dict,
  ui,
  visibles: VISIBLES = 18,
  visiblesMovil: VISIBLES_MOVIL = 10,
  spotifyPath = "track",
  columnas = 3,
  maximo,
  verTodo,
}: {
  trabajos: Ficha[];
  dict: Dict;
  ui: Ui;
  /** Cuantas fichas se ven antes del boton */
  visibles?: number;
  /** Y cuantas en movil */
  visiblesMovil?: number;
  spotifyPath?: "track" | "episode";
  /** Cuantas fichas por fila en escritorio */
  columnas?: 2 | 3;
  /** Tope de fichas al desplegar; el resto se ve en Spotify */
  maximo?: number;
  /** Enlace del boton final, p. ej. la lista del estudio en Spotify */
  verTodo?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    const onTime = () => setProgress(audio.duration ? audio.currentTime / audio.duration : 0);
    const onEnded = () => {
      setPlayingId(null);
      setProgress(0);
    };
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const toggle = async (trabajo: Ficha) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playingId === trabajo.spotifyId) {
      audio.pause();
      setPlayingId(null);
      return;
    }

    pausarRadio();
    audio.pause();
    audio.src = trabajo.preview;
    setProgress(0);
    setPlayingId(trabajo.spotifyId);
    try {
      await audio.play();
    } catch {
      setPlayingId(null);
    }
  };

  const tope = maximo ?? trabajos.length;
  // se pintan todas las que caben y las que todavia no tocan se ocultan con
  // CSS: asi Google ve los titulos y los artistas de todos los trabajos
  const mostradas = trabajos.slice(0, tope);
  const oculta = (index: number) => {
    if (expanded) return "";
    if (index >= VISIBLES) return "hidden";
    if (index >= VISIBLES_MOVIL) return "hidden sm:block";
    return "";
  };
  const ocultos = trabajos.length - VISIBLES_MOVIL;

  return (
    <>
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 ${
          columnas === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
        }`}
      >
      {mostradas.map((trabajo, index) => {
        const isPlaying = playingId === trabajo.spotifyId;
        const artists = trabajo.artists.join(", ");
        return (
          <article
            key={trabajo.spotifyId}
            className={`group ${oculta(index)}`}
          >
            <div
              className={`relative aspect-square overflow-hidden rounded-xl border transition-colors ${
                isPlaying ? "border-amber-500" : "border-neutral-800 group-hover:border-amber-500/50"
              }`}
            >
              <Image
                src={trabajo.cover}
                alt={`${ui.cover} ${trabajo.title} - ${artists}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`object-cover transition-transform duration-700 ${isPlaying ? "scale-105" : "group-hover:scale-105"}`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity ${
                  isPlaying ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />

              <button
                type="button"
                onClick={() => toggle(trabajo)}
                aria-label={`${isPlaying ? ui.pause : ui.play} ${trabajo.title}`}
                aria-pressed={isPlaying}
                className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-neutral-950 shadow-lg transition-transform hover:scale-110 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="ml-0.5 h-6 w-6 fill-current" />}
              </button>

              {isPlaying && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                  <div className="h-full bg-amber-500" style={{ width: `${progress * 100}%` }} />
                </div>
              )}
            </div>

            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-xl font-bold leading-tight text-white">{trabajo.title}</h3>
                <p className="mt-1 text-amber-500">{artists}</p>
                {trabajo.premio && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-300">
                    <Disc3
                      className={`h-4 w-4 shrink-0 ${trabajo.premio === "oro" ? "text-amber-400" : ""}`}
                      aria-hidden="true"
                    />
                    {trabajo.premio === "oro" ? ui.gold : ui.platinum}
                    {trabajo.premioDe && `: ${trabajo.premioDe}`}
                  </p>
                )}
              </div>
              <a
                href={`https://open.spotify.com/${trabajo.tipo ?? spotifyPath}/${trabajo.spotifyId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-neutral-400 transition-colors hover:text-amber-500"
                aria-label={`${ui.onSpotify}: ${trabajo.title}`}
              >
                Spotify
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        );
      })}
      </div>

      {ocultos > 0 && (
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/50 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-amber-500 hover:text-amber-500"
          >
            {expanded ? dict.showLess : dict.showMore}
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {expanded && verTodo && dict.showAll && (
            <a
              href={verTodo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-amber-400"
            >
              {dict.showAll}
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </>
  );
}
