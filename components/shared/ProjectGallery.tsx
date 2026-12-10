"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Zoom, Fullscreen } from "yet-another-react-lightbox/plugins";
import type { ProjectShot } from "@/types";

interface ProjectGalleryProps {
  shots: ProjectShot[];
  title: string;
}

// Captures d'écran (format téléphone) d'une étude de cas : chaque vignette
// ouvre la visionneuse sur sa capture, les autres restent accessibles.
export default function ProjectGallery({ shots, title }: ProjectGalleryProps) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {shots.map((shot, i) => (
          <li key={shot.src}>
            {/* Vrai bouton : agrandissement accessible au clavier et annoncé aux lecteurs d'écran */}
            <button
              type="button"
              aria-label={`Agrandir l'image : ${shot.alt}`}
              className="group relative block aspect-[9/16] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border/50 bg-surface/30 shadow-xl outline-none transition-all hover:border-secondary/30 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              onClick={() => setIndex(i)}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                // Trois colonnes dans la colonne principale (8/12) d'un conteneur de 1024 px
                sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 50vw"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        open={index >= 0}
        index={Math.max(index, 0)}
        close={() => setIndex(-1)}
        slides={shots.map((shot) => ({ src: shot.src, title, description: shot.alt }))}
        plugins={[Zoom, Fullscreen]}
        carousel={{ finite: true }}
        styles={{
          container: { backgroundColor: "rgba(0, 0, 0, .9)" },
          slide: { padding: "40px" },
        }}
      />
    </>
  );
}
