/*
🎬 Karan Bhuvi — Actor Portfolio (Cinematic Edition)
-----------------------------------------------------
Built with React + TailwindCSS + Framer Motion
Crafted for elegance, clarity, and screen presence.
*/

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Instagram } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "home";
      sections.forEach((sec) => {
        const secTop = sec.offsetTop - 200;
        if (window.scrollY >= secTop) current = sec.getAttribute("id");
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const contact = {
    stageName: "KARAN BHUVI",
    handle: "@karan_bhuvi_",
    phone: "+91 95854 38354",
    tagline: "Actor | Writer | Director",
    about: `I’m a passionate actor with on-screen experience in web series, short films, and regional music albums.
    My craft blends humor, emotion, and authenticity — with over 1M+ YouTube views across multiple projects.`,
  };

  const personal = {
    name: "Karan Krishnamoorthy",
    age: "24",
    height: "5.4 ft",
    weight: "56 kg",
    gender: "Male",
    education: "MBA – Marketing Management",
    eye: "Dark Brown",
    skin: "Fair",
    hair: "Black (Medium Length)",
    hometown: "Ooty",
    location: "Coimbatore, Chennai",
    languages: "Tamil, English, Kannada",
    performanceVideo: "https://www.youtube.com/watch?v=i1bwYWUDoWY",
  };

  const projects = [
    {
      title: "Trending Couple (Comedy Short)",
      desc: "Writer | Director | Lead Actor — A fun Gen-Z love story exploring social media romance.",
      platform: "YouTube – Ottakasu Channel",
      img: "/images/karan-4.jpg",
      link: "https://www.youtube.com/watch?v=WIeQAM7kzUs",
    },
    {
      title: "Proposal Thillu Mullu (Comedy Short)",
      desc: "Writer | Director | Lead Actor — A lighthearted short showcasing humor and timing.",
      platform: "YouTube – Ottakasu Channel",
      img: "/images/karan-5.jpg",
      link: "https://www.youtube.com/watch?v=i1bwYWUDoWY",
    },
    {
      title: "Enthan Uyir Thozhiyae (Web Series)",
      desc: "Lead Artist — A romantic web series that connects deeply with today’s youth.",
      platform: "YouTube – Ottakasu Channel",
      img: "/images/karan-2.jpg",
      link: "https://www.youtube.com/watch?v=6AT59cWaMhc",
    },
    {
      title: "Mystery of My Story (Thriller Short)",
      desc: "Lead Actor & Director — A suspense-driven short that won Best Short Film.",
      platform: "YouTube",
      img: "/images/karan-3.jpg",
      link: "https://www.youtube.com/watch?v=EJfjiXShQ3w",
    },
    {
      title: "Baduga Album Series",
      desc: "Lead Actor — Starred in 5+ regional albums reaching 1M+ YouTube views.",
      platform: "YouTube – Baduga Music",
      img: "/images/karan-1.jpg",
      link: "https://youtube.com/your-album-link",
    },
    {
      title: "Baduga Album Series",
      desc: "Lead Actor — Starred in 5+ regional albums reaching 1M+ YouTube views.",
      platform: "YouTube – Baduga Music",
      img: "/images/karan-1.jpg",
      link: "https://youtube.com/your-album-link",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white font-[Poppins] relative">

      {/* 🌟 Floating Nav */}
      <nav className="fixed z-50 flex gap-6 px-6 py-3 text-sm font-medium -translate-x-1/2 border rounded-full shadow-lg top-5 left-1/2 bg-white/10 backdrop-blur-lg border-white/20">
        {["home", "about", "projects", "film", "gallery"].map((id) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`uppercase tracking-wider transition-all ${
              activeSection === id
                ? "text-black-400 border-b-2 border-indigo-400 pb-1"
                : "text-indigo-900 hover:text-white"
            }`}
          >
            {id}
          </button>
        ))}
      </nav>

      {/* 🎥 HERO */}
      <section id="home" className="relative h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden">
        <motion.img
          src="/images/karan-2.jpg"
          alt="Karan Bhuvi"
          className="absolute inset-0 object-cover w-full h-full opacity-90"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative z-10 px-6">
          <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl gradient-text drop-shadow-lg">
            {contact.stageName}
          </h1>
          <p className="mt-3 text-xl font-medium tracking-wide text-indigo-400 md:text-2xl">
            {contact.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a
              href={`tel:${contact.phone.replace("+", "")}`}
              className="flex items-center gap-2 px-8 py-3 font-semibold text-white transition-all bg-indigo-600 rounded-full shadow-lg hover:bg-indigo-700 hover:shadow-indigo-500/30"
            >
              <Phone size={18} /> {contact.phone}
            </a>
            <a
              href="https://instagram.com/karan_bhuvi_"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-8 py-3 font-medium text-indigo-200 transition-all rounded-full shadow-inner bg-white/10 hover:bg-white/20"
            >
              <Instagram size={18} /> {contact.handle}
            </a>
          </div>
        </motion.div>
      </section>

      {/* 🧩 ABOUT */}
      <motion.section
        id="about"
        className="px-6 py-24 border-t md:px-20 bg-black/80 backdrop-blur-xl border-white/10"
        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-6xl mx-auto space-y-10 text-center">
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text">
            About Me
          </h2>

          <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-300 md:text-xl">
            {contact.about}
          </p>

          {/* Personal Info Grid */}
          <motion.div
            variants={fadeUp}
            className="grid gap-8 p-8 mx-auto mt-10 text-left border shadow-xl rounded-2xl bg-white/5 border-white/10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {Object.entries(personal)
              .filter(([key]) => key !== "performanceVideo")
              .map(([key, val]) => (
                <div key={key}>
                  <span className="text-gray-400 capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </span>
                  <p className="font-semibold">{val}</p>
                </div>
              ))}
          </motion.div>

          <a
            href={personal.performanceVideo}
            target="_blank"
            rel="noreferrer"
            className="inline-block px-6 py-3 mt-10 text-sm font-semibold text-indigo-200 rounded-full bg-white/10 hover:bg-white/20"
          >
            🎬 Watch Performance Video
          </a>
        </div>
      </motion.section>

      {/* 🎭 PROJECTS */}
      <motion.section
        id="projects"
        className="px-6 py-24 md:px-16 bg-gradient-to-b from-gray-950 to-black"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-transparent mb-14 bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text">
            Featured Projects
          </h2>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <motion.a
                key={i}
                href={p.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                className="relative overflow-hidden border shadow-lg group rounded-2xl border-white/10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="object-cover w-full transition-transform duration-700 h-72 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <h3 className="text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{p.desc}</p>
                  <p className="mt-1 text-xs italic text-indigo-300">{p.platform}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 🎬 FILM EXPERIENCE */}
      <motion.section
        id="film"
        className="px-6 py-24 bg-black border-t md:px-16 border-white/10"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-5xl mx-auto space-y-6 text-center">
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text">
            Film Experience
          </h2>
          <div className="max-w-3xl p-10 mx-auto border shadow-lg bg-white/5 rounded-2xl border-white/10">
            <h3 className="text-2xl font-semibold text-indigo-300">
              PARASAKTHI (2025)
            </h3>
            <p className="mt-2 text-gray-300">
              Role: Junior Artist | Lead Actor: Sivakarthikeyan
            </p>
            <p className="mt-4 text-sm text-gray-400">
              Worked under a major production house, gaining real-time exposure
              to professional cinematography, large-scale coordination, and
              screen discipline.
            </p>
          </div>
        </div>
      </motion.section>

      {/* 🖼️ GALLERY */}
      <motion.section
        id="gallery"
        className="px-6 py-24 border-t md:px-16 bg-gradient-to-t from-black to-gray-900 border-white/10"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-transparent mb-14 bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text">
            Gallery
          </h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {["karan-1.jpg", "karan-2.jpg", "karan-3.jpg", "karan-6.jpg", "karan-4.jpg", "karan-5.jpg" , "karan-7.jpg", "karan-8.jpg"].map(
              (img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="overflow-hidden border shadow-md rounded-xl border-white/10"
                >
                  <img
                    src={`/images/${img}`}
                    alt={`gallery-${i}`}
                    className="object-cover w-full h-56 transition-transform duration-500 hover:scale-110"
                  />
                </motion.div>
              )
            )}
          </div>
        </div>
      </motion.section>

      {/* 🩶 FOOTER */}
      <footer className="py-12 text-center border-t bg-black/80 border-white/10">
        <p className="text-gray-400">
          © {new Date().getFullYear()} {contact.stageName}. All Rights Reserved.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Designed by Mukeshkanna | React + Tailwind + Framer Motion
        </p>
      </footer>
    </div>
  );
}
