"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";

const Network3D = dynamic(() => import("./Network3D"), { ssr: false });

export default function Hero() {
  const reduced = !!useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((x) => (x + 1) % site.rotatingTitles.length), 2600);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <section id="home" className="relative overflow-hidden">
      <Network3D reduced={reduced} />
      <div className="relative mx-auto grid min-h-[600px] max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="text-mu">Hello, I’m</p>
          <h1 className="my-1 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">{site.name}</h1>
          <p className="text-lg font-bold text-a">{site.title}</p>
          <div className="mt-1 h-7 text-mu" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                {site.rotatingTitles[i]}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="mt-5 max-w-xl text-mu">{site.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-p">Explore My Projects</a>
            {site.links.resume && <a href={site.links.resume} download className="btn">Download Resume</a>}
            {site.links.linkedin && <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn">Connect on LinkedIn</a>}
            <a href="#contact" className="btn">Hire Me</a>
          </div>
        </div>
        <Image src="/images/riya.jpg" alt="Portrait of Riya Singla" width={900} height={900} priority sizes="(max-width: 768px) 260px, 340px" className="mx-auto aspect-square w-full max-w-[260px] rounded-2xl border border-line object-cover md:max-w-[340px]" style={{ objectPosition: "50% 25%" }} />
      </div>
    </section>
  );
}
