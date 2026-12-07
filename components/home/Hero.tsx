"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="cover" aria-labelledby="cover-title">
      <div className="cover-meta cover-meta-left">
        VERSION / 02
        <br />
        AI + BACKEND / 2026
      </div>
      <div className="cover-meta cover-meta-right">
        DELHI, IN
        <br />
        OPEN TO WORK
      </div>
      <motion.div
        className="cover-image"
        initial={reduced ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={reduced ? undefined : { clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1], delay: 0.18 }}
      >
        <Image
          src="/ashmeet.webp"
          alt="Portrait of Ashmeet Singh"
          fill
          priority
          sizes="(max-width: 700px) 88vw, 48vw"
          className="cover-photo"
        />
        <div className="cover-image-note">
          PORTRAIT / ASHMEET SINGH
          <br />
          ENGINEERED IN DELHI
        </div>
      </motion.div>
      <motion.h1
        id="cover-title"
        className="cover-title"
        initial={reduced ? false : { y: 90, opacity: 0 }}
        animate={reduced ? undefined : { y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
      >
        ASHMEET
        <br />
        <em>SINGH</em>
      </motion.h1>
      <div className="cover-role">
        <span>01</span> BACKEND &amp; AI ENGINEER
      </div>
      <p className="cover-statement">
        I build intelligent systems with a point of view — from conversational
        AI to the infrastructure that makes it dependable.
      </p>
      <nav className="cover-links" aria-label="Featured navigation">
        <Link href="/projects">
          Selected systems <ArrowUpRight size={14} />
        </Link>
        <Link href="/about">
          The short version <ArrowDownRight size={14} />
        </Link>
      </nav>
      <div className="cover-footer">
        <span>SCROLL TO EXPLORE</span>
        <span>{profile.email}</span>
        <span>01 / 04</span>
      </div>
    </section>
  );
}
