import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Download, 
  Send, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin, 
  Check, 
  Copy, 
  TrendingUp, 
  Users, 
  Cpu, 
  Target,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const compRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  // GSAP Animations Context Setup
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Navbar scroll effect
      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        onUpdate: (self) => {
          setScrolled(self.scroll() > 80);
        }
      });

      // Hero Entrance Stagger
      gsap.from('.hero-elem', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power3.out'
      });

      // About Section Fade Up
      gsap.from('.about-animate', {
        scrollTrigger: {
          trigger: '#about',
          start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });

      // Experience Cards Slide In
      const expCards = gsap.utils.toArray('.exp-card');
      expCards.forEach((card, index) => {
        const isEven = index % 2 === 0;
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
          },
          x: isEven ? -50 : 50,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out'
        });
      });

      // Timeline Dots Pulse Animation
      gsap.utils.toArray('.timeline-dot').forEach((dot) => {
        gsap.fromTo(dot, 
          { scale: 0.5, opacity: 0.3 },
          {
            scrollTrigger: {
              trigger: dot,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            },
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'back.out(2)'
          }
        );
      });

      // Skills Progress Bar Counters & SVG Circles
      gsap.utils.toArray('.skill-card').forEach((card) => {
        const targetPercent = parseInt(card.getAttribute('data-percent') || '0', 10);
        const percentNum = card.querySelector('.skill-percent-num');
        const circle = card.querySelector('.skill-circle-path');

        if (circle) {
          const circumference = 2 * Math.PI * 40;
          const strokeDashoffset = circumference - (targetPercent / 100) * circumference;

          gsap.fromTo(circle,
            { strokeDashoffset: circumference },
            {
              scrollTrigger: {
                trigger: card,
                start: 'top 85%'
              },
              strokeDashoffset: strokeDashoffset,
              duration: 1.8,
              ease: 'power3.out'
            }
          );
        }

        if (percentNum) {
          let counter = { val: 0 };
          gsap.to(counter, {
            scrollTrigger: {
              trigger: card,
              start: 'top 85%'
            },
            val: targetPercent,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: () => {
              percentNum.innerText = Math.floor(counter.val) + '%';
            }
          });
        }
      });

      // Education Cards Fade Up
      gsap.from('.edu-card', {
        scrollTrigger: {
          trigger: '#education',
          start: 'top 80%'
        },
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });

      // Contact Section Stagger
      gsap.from('.contact-animate', {
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 75%'
        },
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out'
      });

    }, compRef);

    return () => ctx.revert();
  }, []);

  // Bulletproof PDF Download Handler
  const handleDownloadCV = () => {
    const cvText = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kinds /Page /Count 1 /Kids [3 0 R] >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length 420 >> stream
BT
/F1 22 Tf
50 740 Td (BOUTCHOUANG MEPIN Brillant) Tj
/F1 12 Tf
0 -25 Td (Entrepreneur Digital | Specialist IA & Marketing | Yaounde) Tj
0 -30 Td (PARCOURS & MANIFESTE:) Tj
0 -18 Td (Diplome en Comptabilite, Controle et Audit (CCA), passionne par l'entrepreneuriat digital.) Tj
0 -15 Td (Specialise dans le marketing strategique, l'IA generative et la gestion de projets.) Tj
0 -30 Td (EXPERIENCES PRINCIPALES:) Tj
0 -18 Td (1. Fondateur & Directeur General - Digital Growth Lab (Douala / Yaounde)) Tj
0 -18 Td (2. Responsable de Gestion Hospitaliere - Center Sante Plus (Gabon)) Tj
0 -18 Td (3. Spécialiste en Comptabilite, Controle et Audit - Cabinet Conseil (Yaounde)) Tj
0 -30 Td (COMPETENCES CLES:) Tj
0 -18 Td (- Publicite Facebook & Acquisition: 95%) Tj
0 -18 Td (- Entrepreneuriat Digital & Strategie: 94%) Tj
0 -18 Td (- Gestion de Projets & Operations: 92%) Tj
0 -18 Td (- Vibe Coding & Integration IA: 90%) Tj
0 -18 Td (- Management & Leadership du Personnel: 88%) Tj
ET
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000062 00000 n 
0000000135 00000 n 
0000000270 00000 n 
0000000740 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
815
%%EOF`;

    const blob = new Blob([cvText], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_BOUTCHOUANG_MEPIN_Brillant.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("b.mepin@digitallab.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const experiencesData = [
    {
      period: "2023 — PRÉSENT",
      role: "Fondateur & Directeur Général",
      company: "Digital Growth Lab • Douala & Yaoundé, Cameroun",
      icon: <TrendingUp className="w-5 h-5 text-accent" />,
      description: "Conception, lancement et passage à l'échelle d'activités digitales à forte rentabilité. Pilotage de campagnes d'acquisition Facebook Ads à fort ROAS, implémentation de workflows automatisés par l'IA et management des équipes créatives."
    },
    {
      period: "2021 — 2023",
      role: "Responsable de Gestion Hospitalière",
      company: "Center Santé Plus • Libreville, Gabon",
      icon: <Users className="w-5 h-5 text-accent" />,
      description: "Supervision complète des flux administratifs, financiers et humains au sein d'une infrastructure médicale de référence. Restructuration des processus budgétaires, gestion du personnel soignant et optimisation du parcours patient."
    },
    {
      period: "2020 — 2021",
      role: "Spécialiste en Comptabilité, Contrôle & Audit",
      company: "Cabinet Conseil Finance • Yaoundé, Cameroun",
      icon: <Briefcase className="w-5 h-5 text-accent" />,
      description: "Analyse des états financiers, contrôle de gestion, tenue de livres comptables réglementaires et audit d'entreprises. Élaboration de plans de trésorerie stratégiques pour sécuriser la croissance des PME."
    }
  ];

  const skillsData = [
    {
      name: "Publicité Facebook & Acquisition",
      category: "Marketing",
      percent: 95,
      icon: <Target className="w-5 h-5 text-accent" />,
      desc: "Création de tunnels de vente, scaling de campagnes ad-spend et ciblage prédictif."
    },
    {
      name: "Entrepreneuriat Digital & Stratégie",
      category: "Business",
      percent: 94,
      icon: <TrendingUp className="w-5 h-5 text-accent" />,
      desc: "Lancement de business, modélisation financière et roadmap de croissance."
    },
    {
      name: "Gestion de Projets & Opérations",
      category: "Management",
      percent: 92,
      icon: <Briefcase className="w-5 h-5 text-accent" />,
      desc: "Méthodologies agiles, optimisation des process et tenue des jalons critiques."
    },
    {
      name: "Vibe Coding & Intégration IA",
      category: "Tech",
      percent: 90,
      icon: <Cpu className="w-5 h-5 text-accent" />,
      desc: "Développement assisté par IA, prompts avancés et prototypage rapide d'applications."
    },
    {
      name: "Management & Direction du Personnel",
      category: "Leadership",
      percent: 88,
      icon: <Users className="w-5 h-5 text-accent" />,
      desc: "Mobilisation des équipes, recrutement des talents et culture de performance."
    }
  ];

  const educationData = [
    {
      year: "2024",
      degree: "Spécialisation Vibe Coding & Ingénierie des Prompts IA",
      school: "Académie de Technologie Digitale Avançée",
      desc: "Mastery des outils d'IA générative pour le développement web rapide et l'automatisation d'affaires."
    },
    {
      year: "2022",
      degree: "Certification Supérieure en Marketing & Publicité Digitale",
      school: "Growth Marketing Institute",
      desc: "Expertise en acquisition multicanale, Facebook Blueprint et analytique de données."
    },
    {
      year: "2020",
      degree: "Diplôme Supérieur en Comptabilité, Contrôle et Audit (CCA)",
      school: "Université de Yaoundé / Douala • Faculté de Gestion",
      desc: "Spécialité Comptabilité, Contrôle & Audit : analyse financière, contrôle de gestion d'entreprise, audit comptable et fiscalité."
    }
  ];

  return (
    <div ref={compRef} className="min-h-screen bg-background text-graphite font-sans relative selection:bg-accent selection:text-white">
      
      {/* A. NAVBAR — La Signature Flottante */}
      <header className="fixed top-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav className={`pointer-events-auto transition-all duration-500 rounded-full px-6 py-3 flex items-center justify-between gap-8 max-w-4xl w-full ${
          scrolled ? 'nav-glass shadow-cinematic border border-border-subtle/80' : 'bg-primary/90 text-white border border-white/10 backdrop-blur-md shadow-2xl'
        }`}>
          {/* Logo / Initiales */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-accent text-white font-mono font-bold flex items-center justify-center text-sm shadow-md transition-transform group-hover:scale-105">
              BM
            </div>
            <span className={`font-semibold tracking-tight text-sm hidden sm:inline ${scrolled ? 'text-primary' : 'text-white'}`}>
              Brillant <span className="text-accent">MEPIN</span>
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wider uppercase">
            <a href="#about" className={`interactive-lift hover:text-accent ${scrolled ? 'text-graphite' : 'text-gray-300'}`}>À propos</a>
            <a href="#experience" className={`interactive-lift hover:text-accent ${scrolled ? 'text-graphite' : 'text-gray-300'}`}>Expérience</a>
            <a href="#skills" className={`interactive-lift hover:text-accent ${scrolled ? 'text-graphite' : 'text-gray-300'}`}>Compétences</a>
            <a href="#education" className={`interactive-lift hover:text-accent ${scrolled ? 'text-graphite' : 'text-gray-300'}`}>Formation</a>
            <a href="#contact" className={`interactive-lift hover:text-accent ${scrolled ? 'text-graphite' : 'text-gray-300'}`}>Contact</a>
          </div>

          {/* CTA Download Button */}
          <button 
            onClick={handleDownloadCV}
            className="btn-magnetic px-4 py-2 rounded-full bg-accent text-white font-medium text-xs flex items-center gap-2 shadow-lg shadow-accent/25 hover:bg-accent-dark transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Télécharger CV</span>
          </button>
        </nav>
      </header>

      {/* B. HERO SECTION — La Première Impression */}
      <section id="hero" className="relative min-h-[100dvh] bg-primary text-white flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
        {/* Architectural Image Texture with Dark Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/95 to-primary pointer-events-none" />

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          
          {/* Profile Photo / Avatar Circle */}
          <div className="hero-elem relative mb-8 group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-accent/80 p-1.5 bg-card-dark/60 backdrop-blur-sm shadow-dark-glow transition-transform duration-500 group-hover:scale-105">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-graphite via-primary to-accent/30 flex flex-col items-center justify-center text-white overflow-hidden relative border border-white/10">
                <span className="font-mono text-3xl md:text-4xl font-extrabold tracking-widest text-white">BM</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-accent mt-1">PRO</span>
              </div>
            </div>
            {/* Status Pulse */}
            <div className="absolute bottom-2 right-2 bg-emerald-500 text-white p-1.5 rounded-full border-2 border-primary shadow-lg flex items-center gap-1.5 px-2.5">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span className="text-[10px] font-mono font-medium tracking-tight">Disponible</span>
            </div>
          </div>

          {/* Massive Name */}
          <h1 className="hero-elem font-bold tracking-tight text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-4 leading-tight">
            BOUTCHOUANG <br className="hidden sm:inline" />
            <span className="text-white">MEPIN </span>
            <span className="text-accent">Brillant</span>
          </h1>

          {/* Professional Title in Cormorant Garamond Italic */}
          <p className="hero-elem font-serif italic text-2xl sm:text-3xl md:text-4xl text-gray-300 mb-8 max-w-2xl font-normal">
            Entrepreneur Digital & Stratégiste IA / Marketing
          </p>

          {/* Stats Bar in Monospace */}
          <div className="hero-elem font-mono text-xs sm:text-sm text-gray-400 bg-white/5 border border-white/10 rounded-full px-6 py-3 mb-10 flex flex-wrap items-center justify-center gap-4 sm:gap-8 backdrop-blur-md">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <strong className="text-white">3 ans</strong> d'expérience
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <strong className="text-white">4 projets</strong> gérés
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <strong className="text-white">Yaoundé, Cameroun</strong>
            </span>
          </div>

          {/* Hero CTAs */}
          <div className="hero-elem flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={handleDownloadCV}
              className="btn-magnetic px-8 py-4 rounded-full bg-accent text-white font-medium text-sm flex items-center gap-3 shadow-xl shadow-accent/30 hover:bg-accent-dark transition-all w-full sm:w-auto justify-center"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger mon CV</span>
            </button>

            <a 
              href="#contact"
              className="btn-magnetic px-8 py-4 rounded-full bg-transparent border border-white/20 hover:border-accent text-white font-medium text-sm flex items-center gap-3 backdrop-blur-sm transition-all w-full sm:w-auto justify-center"
            >
              <Mail className="w-4 h-4 text-accent" />
              <span>Me contacter</span>
            </a>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 inset-x-0 flex justify-center pointer-events-none">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1">
            <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* C. À PROPOS — Le Manifeste Personnel */}
      <section id="about" className="py-28 px-6 bg-background relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Dramatic Title */}
            <div className="lg:col-span-5 about-animate">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent uppercase tracking-widest mb-3 bg-accent-light px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Le Manifeste</span>
              </div>
              <h2 className="font-serif italic text-4xl sm:text-5xl md:text-6xl text-primary font-normal leading-tight">
                Du contrôle <br className="hidden lg:inline" />
                à l'impact digital.
              </h2>
              
              {/* Subtle Vertical Line */}
              <div className="mt-8 w-16 h-1 bg-accent rounded-full" />
            </div>

            {/* Right Column: User Presentation Text */}
            <div className="lg:col-span-7 space-y-6 about-animate text-graphite/90 text-lg md:text-xl leading-relaxed">
              <p className="font-medium text-primary text-xl md:text-2xl">
                "Spécialiste à la base en <strong className="text-accent font-semibold">Comptabilité, Contrôle et Audit</strong>, c'est la passion d'entreprendre qui m'a ouvert les portes du marketing digital, de l'IA et du Vibe Coding."
              </p>
              
              <p className="text-gray-600 font-normal text-base md:text-lg leading-relaxed">
                Basé à Yaoundé, mon parcours s'enrichit d'expériences intenses entre le Cameroun (Douala et Yaoundé) et la gestion hospitalière au Gabon. Chaque projet est mené avec la rigueur d'un auditeur financier et l'agilité d'un créateur digital.
              </p>

              <p className="text-gray-600 font-normal text-base md:text-lg leading-relaxed">
                Aujourd'hui, fort de <strong className="text-primary font-semibold">3 ans d'expérience</strong> et de <strong className="text-primary font-semibold">4 projets d'envergure gérés</strong>, j'allie la maîtrise de la publicité Facebook, du leadership d'équipe et de l'intelligence artificielle pour construire des business d'avenir.
              </p>

              {/* Highlight Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                <div className="bg-white p-5 rounded-2xl border border-border-subtle shadow-sm card-hover">
                  <div className="font-mono text-xs text-accent font-bold mb-1">01. DOMAINE CLÉ</div>
                  <div className="font-bold text-primary text-sm">Comptabilité, Contrôle & Audit</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-border-subtle shadow-sm card-hover">
                  <div className="font-mono text-xs text-accent font-bold mb-1">02. ACQUISITION</div>
                  <div className="font-bold text-primary text-sm">Growth & Facebook Ads</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-border-subtle shadow-sm card-hover">
                  <div className="font-mono text-xs text-accent font-bold mb-1">03. INNOVATION</div>
                  <div className="font-bold text-primary text-sm">Vibe Coding & IA</div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* D. EXPÉRIENCE — La Timeline Vivante */}
      <section id="experience" className="py-28 px-6 bg-surface relative">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="font-mono text-xs font-semibold text-accent uppercase tracking-widest bg-accent-light px-3 py-1 rounded-full">
              Parcours Professionnel
            </span>
            <h2 className="font-serif italic text-4xl sm:text-5xl text-primary mt-4 font-normal">
              La Timeline Vivante
            </h2>
            <p className="text-gray-500 text-sm mt-3">
              3 ans d'expérience au service de la gestion stratégique, du leadership et de l'entrepreneuriat digital.
            </p>
          </div>

          {/* Timeline Container */}
          <div className="relative">
            
            {/* Center Timeline Vertical Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-accent/30 -translate-x-1/2" />

            <div className="space-y-12 md:space-y-20">
              {experiencesData.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="relative flex flex-col md:flex-row items-center">
                    
                    {/* Left or Right Card Placement */}
                    <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto md:text-left'}`}>
                      <div className="exp-card bg-white p-8 rounded-3xl border border-border-subtle shadow-cinematic card-hover relative group">
                        
                        {/* Period Badge */}
                        <div className={`inline-flex items-center gap-2 font-mono text-xs font-bold text-accent bg-accent-light px-3.5 py-1.5 rounded-full mb-4 ${isEven ? 'md:ml-auto' : ''}`}>
                          {item.icon}
                          <span>{item.period}</span>
                        </div>

                        {/* Job Title */}
                        <h3 className="font-bold text-xl sm:text-2xl text-primary mb-1 group-hover:text-accent transition-colors">
                          {item.role}
                        </h3>

                        {/* Company Name */}
                        <p className="font-medium text-sm text-text-muted mb-4">
                          {item.company}
                        </p>

                        {/* Description */}
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Center Timeline Dot */}
                    <div className="timeline-dot hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-accent shadow-md z-10 items-center justify-center" />

                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* E. COMPÉTENCES — Le Tableau de Bord */}
      <section id="skills" className="py-28 px-6 bg-background relative">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs font-semibold text-accent uppercase tracking-widest bg-accent-light px-3 py-1 rounded-full">
              Savoir-Faire & Maîtrise
            </span>
            <h2 className="font-serif italic text-4xl sm:text-5xl text-primary mt-4 font-normal">
              Le Tableau de Bord
            </h2>
            <p className="text-gray-500 text-sm mt-3">
              Indicateurs de compétences clés en marketing, gestion, audit et ingénierie IA.
            </p>
          </div>

          {/* Grid of Mastery (Pattern 2) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsData.map((skill, idx) => (
              <div 
                key={idx}
                data-percent={skill.percent}
                className="skill-card bg-white p-7 rounded-3xl border border-border-subtle shadow-cinematic card-hover flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Category and Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[11px] font-bold text-accent uppercase tracking-wider bg-accent-light px-3 py-1 rounded-full">
                      {skill.category}
                    </span>
                    <div className="p-2.5 rounded-2xl bg-surface">
                      {skill.icon}
                    </div>
                  </div>

                  {/* Skill Name */}
                  <h3 className="font-bold text-lg text-primary mb-2">
                    {skill.name}
                  </h3>

                  <p className="text-gray-500 text-xs leading-relaxed mb-6">
                    {skill.desc}
                  </p>
                </div>

                {/* SVG Progress Circle & Counter */}
                <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                  <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      {/* Background Track */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="stroke-gray-100"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      {/* Animated Circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="skill-circle-path stroke-accent"
                        strokeWidth="8"
                        strokeLinecap="round"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 40}
                        strokeDashoffset={2 * Math.PI * 40}
                      />
                    </svg>
                    <span className="skill-percent-num absolute font-mono font-extrabold text-sm text-primary">
                      0%
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">Niveau</span>
                    <div className="font-bold text-xs text-primary">Niveau Avancé / Expert</div>
                    <div className="w-16 h-1 bg-accent/20 rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-accent rounded-full" style={{ width: `${skill.percent}%` }} />
                    </div>
                  </div>
                </div>

              </div>
            ))}

            {/* Extra Card: Vibe Coding Mindset */}
            <div className="bg-primary text-white p-7 rounded-3xl border border-primary shadow-2xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-accent font-bold uppercase tracking-wider mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span>Vibe Coding Philosophy</span>
                </div>
                <h3 className="font-serif italic text-2xl font-normal text-white mb-3">
                  Créer plus vite, penser plus haut.
                </h3>
                <p className="text-gray-300 text-xs leading-relaxed">
                  L'alliance parfaite entre Comptabilité, Contrôle & Audit, modélisation d'affaires et génération de code assistée par IA.
                </p>
              </div>
              
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">Stack & IA</span>
                <span className="text-accent font-bold">React • GSAP • LLMs</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* F. FORMATION — Les Fondations */}
      <section id="education" className="py-28 px-6 bg-primary text-white relative">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs font-semibold text-accent uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full">
              Cursus & Diplômes
            </span>
            <h2 className="font-serif italic text-4xl sm:text-5xl text-white mt-4 font-normal">
              Les Fondations
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              Un socle académique spécialisé en Comptabilité, Contrôle et Audit, consolidé par des spécialisations technologiques.
            </p>
          </div>

          {/* Stacked Education Cards */}
          <div className="space-y-6">
            {educationData.map((edu, idx) => (
              <div 
                key={idx}
                className="edu-card bg-card-dark/80 p-8 rounded-3xl border border-white/10 hover:border-accent/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-accent tracking-wider">
                      {edu.year}
                    </span>
                    <h3 className="font-bold text-lg md:text-xl text-white mt-1">
                      {edu.degree}
                    </h3>
                    <p className="text-gray-400 text-sm font-medium">
                      {edu.school}
                    </p>
                    <p className="text-gray-500 text-xs mt-2 max-w-2xl">
                      {edu.desc}
                    </p>
                  </div>
                </div>

                <div className="hidden md:block">
                  <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* G. CONTACT — Le Pont */}
      <section id="contact" className="py-28 px-6 bg-background relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          
          <div className="bg-primary text-white rounded-[3rem] p-10 md:p-16 border border-primary shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-7 contact-animate">
                <span className="font-mono text-xs font-semibold text-accent uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full inline-block mb-4">
                  Parlons Projets
                </span>
                <h2 className="font-serif italic text-4xl sm:text-6xl text-white font-normal leading-tight mb-6">
                  Travaillons <br /> ensemble.
                </h2>
                <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
                  Basé à Yaoundé, je reste disponible pour le lancement de projets digitaux, le scaling d'acquisition ou la direction opérationnelle.
                </p>

                {/* Contact Direct Links */}
                <div className="space-y-4 font-mono text-xs md:text-sm">
                  
                  {/* Email */}
                  <div 
                    onClick={copyEmail}
                    className="flex items-center gap-4 text-gray-300 hover:text-white cursor-pointer group transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span>b.mepin@digitallab.com</span>
                    <button className="text-gray-500 group-hover:text-accent ml-2">
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    {copied && <span className="text-[10px] text-emerald-400 font-sans">Copié !</span>}
                  </div>

                  {/* Phone */}
                  <a href="tel:+237690000000" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span>+237 6 90 00 00 00 (WhatsApp)</span>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span>Yaoundé, Cameroun</span>
                  </div>

                </div>
              </div>

              {/* Right Column: CTA Box */}
              <div className="lg:col-span-5 contact-animate">
                <div className="bg-card-dark p-8 rounded-3xl border border-white/10 shadow-2xl text-center space-y-6">
                  <div className="w-14 h-14 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-2">
                    <Send className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-xl text-white">
                    Un projet en tête ?
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    Téléchargez mon CV complet pour consulter mes références détaillées ou envoyez directement un message.
                  </p>

                  <button 
                    onClick={handleDownloadCV}
                    className="btn-magnetic w-full py-4 rounded-full bg-accent text-white font-medium text-sm flex items-center justify-center gap-2 shadow-xl shadow-accent/30 hover:bg-accent-dark transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Télécharger le CV complet</span>
                  </button>

                  <a 
                    href="https://wa.me/237690000000" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-magnetic w-full py-3.5 rounded-full bg-white/10 text-white font-medium text-xs flex items-center justify-center gap-2 border border-white/10 hover:bg-white/20 transition-all"
                  >
                    <span>Démarrer sur WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 text-accent" />
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* H. PIED DE PAGE */}
      <footer className="bg-primary text-gray-400 py-12 px-6 rounded-t-[3.5rem] border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          
          {/* Identity & Vibe Coding Tag */}
          <div className="flex items-center gap-4">
            <span className="font-bold text-white font-mono text-sm tracking-tight">
              BOUTCHOUANG MEPIN Brillant
            </span>
            <span className="text-white/20">•</span>
            <span className="font-mono text-gray-400">
              Fait avec le <strong className="text-accent font-medium">vibe coding</strong> © {new Date().getFullYear()}
            </span>
          </div>

          {/* Status Indicator */}
          <div className="font-mono text-xs flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-300">Basé à Yaoundé • Disponible</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
