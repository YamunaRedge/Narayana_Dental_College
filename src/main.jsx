import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import "./styles.css";

const BASE = "https://narayanadentalcollege.com";
const LOCAL_IMAGES = "/images/institutional";
const DENTAL_IMAGES = "/dental-images/optimized";
const DentalCanvas = lazy(() => import("./DentalExperience.jsx").then(module => ({ default: module.DentalCanvas })));
const DentalTourModal = lazy(() => import("./DentalExperience.jsx").then(module => ({ default: module.DentalTourModal })));
const dentalImage = filename => `${DENTAL_IMAGES}/${encodeURIComponent(filename)}.webp`;

const dentalArt = {
  diagnostics: {
    src: dentalImage("Gemini_Generated_Image_fd80ae98b3c5d7fe (2)"),
    alt: "Blue-toned illustration of a full dental arch for diagnostic imaging education.",
    label: "Oral imaging"
  },
  surgery: {
    src: dentalImage("Gemini_Generated_Image_016ea06100a85e96"),
    alt: "Illustrated molar and root anatomy for oral surgery education.",
    label: "Surgical dentistry"
  },
  implant: {
    src: dentalImage("Gemini_Generated_Image_1be7bde0a6680cfa (2)"),
    alt: "Illustration of a dental implant and crown.",
    label: "Implantology"
  },
  endodontics: {
    src: dentalImage("Gemini_Generated_Image_fd80ae98b3c5d7fe (1)"),
    alt: "Illustrated molar cross-section showing internal root and pulp anatomy.",
    label: "Endodontics"
  },
  periodontics: {
    src: dentalImage("Gemini_Generated_Image_fd80ae98b3c5d7fe"),
    alt: "Illustrated tooth, gingiva and supporting bone cross-section.",
    label: "Periodontics"
  },
  orthodontics: {
    src: dentalImage("Gemini_Generated_Image_1be7bde0a6680cfa (3)"),
    alt: "Illustration of clear orthodontic aligners and dental arches.",
    label: "Orthodontics"
  },
  pathology: {
    src: "dental-images/Gemini_Generated_Image_0b0250e847fbcae8.png",
    alt: "Dental molar illustration with its blue background removed and tooth wireframe detail retained.",
    label: "Tooth anatomy"
  },
  community: {
    src: dentalImage("Gemini_Generated_Image_1be7bde0a6680cfa (1)"),
    alt: "Illustration of upper and lower teeth with a clear aligner tray.",
    label: "Oral health education"
  },
  whitening: {
    src: dentalImage("Gemini_Generated_Image_1be7bde0a6680cfa (1)"),
    alt: "Blue-toned illustration of upper and lower teeth with a clear aligner tray.",
    label: "Smile-care illustration"
  },
  aesthetics: {
    src: dentalImage("Gemini_Generated_Image_1be7bde0a6680cfa (4)"),
    alt: "Illustrated molar with translucent enamel and internal anatomy.",
    label: "Aesthetic dentistry"
  }
};

const departments = [
  ["Oral Medicine and Radiology", "OMR.php", "OMR", dentalArt.diagnostics.src, dentalArt.diagnostics.alt, dentalArt.diagnostics.label],
  ["Oral & Maxillofacial Surgery", "OMS.php", "OMS", dentalArt.surgery.src, dentalArt.surgery.alt, dentalArt.surgery.label],
  ["Prosthodontics and Crown & Bridge", "P.php", "P", dentalArt.implant.src, dentalArt.implant.alt, dentalArt.implant.label],
  ["Conservative Dentistry & Endodontics", "department-of-conservative-dentistry-and-endodonotisc.php", "ENDO", dentalArt.endodontics.src, dentalArt.endodontics.alt, dentalArt.endodontics.label],
  ["Periodontology", "PHD.php", "PERIO", dentalArt.periodontics.src, dentalArt.periodontics.alt, dentalArt.periodontics.label],
  ["Orthodontics & Dentofacial Orthopaedics", "ODO.php", "ORTHO", dentalArt.orthodontics.src, dentalArt.orthodontics.alt, dentalArt.orthodontics.label],
  ["Pediatric Dentistry", "PPD.php", "PEDO", `${LOCAL_IMAGES}/dental1.png`, "Clinical dental care at Narayana Dental College & Hospital.", "Clinical learning"],
  ["Oral & Maxillofacial Pathology and Oral Microbiology", "OPM.php", "PATH", dentalArt.pathology.src, dentalArt.pathology.alt, dentalArt.pathology.label, "department-visual--anatomy"],
  ["Public Health Dentistry", "PCB.php", "PHD", dentalArt.community.src, dentalArt.community.alt, dentalArt.community.label, "department-visual--arch"]
];
const departmentFocuses = ["radiology", "jaw", "implant", "endo", "periodontal", "orthodontics", "pediatric", "pathology", "community"];
const careTopics = [
  { title: "Oral diagnosis & imaging", description: "Explore the academic and clinical information published by Oral Medicine and Radiology.", departmentIndex: 0 },
  { title: "Oral surgery", description: "Learn about the scope of Oral and Maxillofacial Surgery through the department's official information.", departmentIndex: 1 },
  { title: "Crowns, bridges & prosthodontics", description: "Explore Prosthodontics and Crown & Bridge department information and related learning resources.", departmentIndex: 2 },
  { title: "Root-canal education", description: "View educational information about endodontics from Conservative Dentistry and Endodontics.", departmentIndex: 3 },
  { title: "Gum health", description: "Explore periodontal anatomy and the academic information published by Periodontology.", departmentIndex: 4 },
  { title: "Orthodontics", description: "Learn about orthodontic education and dentofacial orthopaedics through the department page.", departmentIndex: 5 },
  { title: "Pediatric dentistry", description: "Explore child-focused dental education and the Pediatric Dentistry department information.", departmentIndex: 6 },
  { title: "Oral pathology", description: "View the academic scope of Oral Pathology and Oral Microbiology.", departmentIndex: 7 },
  { title: "Community oral health", description: "Explore community-focused oral health education through Public Health Dentistry.", departmentIndex: 8 }
];

const navGroups = [
  { title: "About Us", items: [["Profile","profile.php"],["Founder","founder.php"],["Principal","headoftheinstitution.php"],["Dean (Academics)","dean-academics.php"],["Sponsoring Body","sponsoring-body.php"],["Policies","policy-statements.php"],["Mandatory Disclosure","mandatory_disclosure.php"],["Annual Reports","annual-reports.php"],["Vision & Mission","/naac.php"]] },
  { title: "Academics", items: [["UG Program Outcome","academic-ug.php"],["PG Program Outcome","academic-pg.php"],["E-Learning","CDE.php"],["Committee","committee.php"],["Academic Calendar","academic-calendar.php"],["UG Courses","undergraduate.php"],["PG Courses","postgraduate.php"]] },
  { title: "Departments", items: departments.map(([name, route]) => [name, route]) },
  { title: "Hospital", items: [["Patient Care","college&hospital.php"],["Online Fee Payment","https://www.narayanagroup.co.in/onlinefeepay/"],["Contact Us","contactus.php"],["Feedback","feedback.php"],["FAQs","faq.php"]] },
  { title: "Campus", items: [["Campus Life","campus.php"],["Events","events.php"],["Gallery","gallery.php"],["Student Centre","student-center.php"],["Alumni","alumni.php"],["Announcements","announcements.php"]] },
  { title: "Admissions", items: [["Admission Policy","https://drntr.uhsap.in/index/Admission_counselling"],["UG Courses","undergraduate.php"],["PG Courses","postgraduate.php"],["Fee Refund Policy","fee-refund-policy.php"],["Scholarships","scholarships.php"]] },
  { title: "Research", items: [["List of Projects","research-terminology.php"],["Publications","publications.php"],["Research Policy","bio-ethics-and-research-ethics.php"],["IQAC","iqac.php"],["AISHE","aishe.php"],["Patents","https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/PATENTS-ALL.pdf"],["NAAC","naac.php"],["NIRF","https://narayanadentalcollege.com/pdf/NIRF-Narayana.pdf"],["Grievances","antiragging.php"]] }
];

function ExternalLink({ href, children, className = "", ...props }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>;
}

function DepartmentGallery({ departments: items }) {
  return <div className="department-gallery">
    <div className="department-grid">
      {items.map(([name, route, code, image, alt, label, visualClass], index) => <Link className="department-card" to={`/${route}`} key={name}>
        <div className={`department-visual ${visualClass || ""}`}>
          <img src={image} alt={alt} loading="lazy" decoding="async"/>
          <span className="department-visual-label">{label}</span>
        </div>
        <div className="department-card-content">
          <span className="department-code">{code} · {String(index + 1).padStart(2, "0")}</span>
          <h3>{name}</h3>
          <span className="department-link-label">Explore department <b>→</b></span>
        </div>
      </Link>)}
    </div>
  </div>;
}

const showcaseDepartments = [
  { id:"omr", index:"01", name:"Oral Medicine and Radiology", code:"OMR-01", description:"Advanced diagnostic evaluation, oral medicine and imaging for evidence-led clinical care.", route:"OMR.php", image:"/dental-images/optimized/Gemini_Generated_Image_fd80ae98b3c5d7fe%20(2).webp", fallback:"/dental-images/Gemini_Generated_Image_fd80ae98b3c5d7fe (2).png", alt:"Dental diagnostic arch illustration" },
  { id:"oms", index:"02", name:"Oral & Maxillofacial Surgery", code:"OMS-02", description:"Specialized surgical care spanning oral pathology, trauma, reconstruction and maxillofacial procedures.", route:"OMS.php", image:"/dental-images/optimized/Gemini_Generated_Image_016ea06100a85e96.webp", fallback:"/dental-images/Gemini_Generated_Image_016ea06100a85e96.png", alt:"Molar and root anatomy illustration for oral surgery" },
  { id:"prostho", index:"03", name:"Prosthodontics and Crown & Bridge", code:"P-03", description:"Restorative and prosthetic solutions that support function, comfort and natural aesthetics.", route:"P.php", image:"/dental-images/optimized/Gemini_Generated_Image_1be7bde0a6680cfa%20(2).webp", fallback:"/dental-images/Gemini_Generated_Image_1be7bde0a6680cfa (2).png", alt:"Dental implant and crown illustration" },
  { id:"endo", index:"04", name:"Conservative Dentistry & Endodontics", code:"ENDO-04", description:"Preservation-focused care with restorative dentistry and endodontic treatment principles.", route:"department-of-conservative-dentistry-and-endodonotisc.php", image:"/dental-images/optimized/Gemini_Generated_Image_fd80ae98b3c5d7fe%20(1).webp", fallback:"/dental-images/Gemini_Generated_Image_fd80ae98b3c5d7fe (1).png", alt:"Root canal and pulp anatomy illustration" },
  { id:"perio", index:"05", name:"Periodontology", code:"PERIO-05", description:"Academic and clinical focus on gum health, periodontal tissues and supporting bone.", route:"PHD.php", image:"/dental-images/optimized/Gemini_Generated_Image_fd80ae98b3c5d7fe.webp", fallback:"/dental-images/Gemini_Generated_Image_fd80ae98b3c5d7fe.png", alt:"Gum, tooth and supporting bone illustration" },
  { id:"ortho", index:"06", name:"Orthodontics & Dentofacial Orthopaedics", code:"ORTHO-06", description:"Aligned, personalized orthodontic education for tooth and dentofacial harmony.", route:"ODO.php", image:"/dental-images/optimized/Gemini_Generated_Image_1be7bde0a6680cfa%20(3).webp", fallback:"/dental-images/Gemini_Generated_Image_1be7bde0a6680cfa (1).png", alt:"Clear dental aligner illustration" },
  { id:"pedo", index:"07", name:"Pediatric Dentistry", code:"PEDO-07", description:"A gentle, prevention-led approach to dental care and education for children and adolescents.", route:"PPD.php", image:"/images/institutional/dental1.png", fallback:"/images/institutional/dental1.png", alt:"Narayana Dental College clinical dental care illustration" },
  { id:"path", index:"08", name:"Oral & Maxillofacial Pathology and Oral Microbiology", code:"PATH-08", description:"Scientific insight into oral disease, tissue pathology and microbiology.", route:"OPM.php", image:"/dental-images/optimized/Gemini_Generated_Image_2b9485f083c513e9.webp", fallback:"/dental-images/Gemini_Generated_Image_2b9485f083c513e9.png", alt:"Dental anatomy pathology cross-section illustration" },
  { id:"phd", index:"09", name:"Public Health Dentistry", code:"PHD-09", description:"Community-focused prevention, oral health promotion and population-level dental education.", route:"PCB.php", image:"/dental-images/optimized/Gemini_Generated_Image_1be7bde0a6680cfa%20(1).webp", fallback:"/dental-images/Gemini_Generated_Image_1be7bde0a6680cfa (1).png", alt:"Dental arch illustration for oral health education" }
];

function DepartmentShowcase() {
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [autoCycle, setAutoCycle] = useState(true);
  const [pulse, setPulse] = useState(false);
  const [hovered, setHovered] = useState(null);
  const idleRef = useRef(null);
  const intervalRef = useRef(null);
  const pulseRef = useRef(null);
  const frameRef = useRef(null);
  const stageRef = useRef(null);
  const navRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const department = showcaseDepartments[selected];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  useEffect(() => {
    showcaseDepartments.forEach(item => {
      const image = new Image();
      image.src = item.image;
    });
  }, []);

  const clearTimers = () => {
    if (idleRef.current) clearTimeout(idleRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    idleRef.current = null;
    intervalRef.current = null;
  };
  const startIdleCycle = () => {
    clearTimers();
    if (!autoCycle || reducedMotion) return;
    idleRef.current = setTimeout(() => {
      setSelected(current => (current + 1) % showcaseDepartments.length);
      intervalRef.current = setInterval(() => {
        setSelected(current => (current + 1) % showcaseDepartments.length);
      }, 2600);
    }, 3000);
  };
  useEffect(() => {
    startIdleCycle();
    return clearTimers;
  }, [autoCycle, reducedMotion]);
  useEffect(() => () => {
    clearTimers();
    if (pulseRef.current) clearTimeout(pulseRef.current);
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
  }, []);

  const chooseDepartment = index => {
    clearTimers();
    setSelected(index);
  };
  const resetView = () => {
    setZoom(1);
    if (stageRef.current) {
      stageRef.current.style.setProperty("--mx", "50%");
      stageRef.current.style.setProperty("--my", "50%");
      stageRef.current.style.setProperty("--rx", "0deg");
      stageRef.current.style.setProperty("--ry", "0deg");
    }
  };
  const triggerPulse = () => {
    clearTimers();
    setPulse(false);
    requestAnimationFrame(() => setPulse(true));
    if (pulseRef.current) clearTimeout(pulseRef.current);
    pulseRef.current = setTimeout(() => setPulse(false), 900);
  };
  const handlePointerMove = event => {
    clearTimers();
    if (reducedMotion || event.pointerType === "touch") return;
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      stage.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      stage.style.setProperty("--my", `${(y / rect.height) * 100}%`);
      stage.style.setProperty("--rx", `${(0.5 - y / rect.height) * 12}deg`);
      stage.style.setProperty("--ry", `${(x / rect.width - 0.5) * 12}deg`);
    });
  };
  const handlePointerLeave = event => {
    event.currentTarget.style.setProperty("--mx", "50%");
    event.currentTarget.style.setProperty("--my", "50%");
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
    startIdleCycle();
  };
  const handleNavMove = event => {
    clearTimers();
    if (reducedMotion || event.pointerType === "touch" || !navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    navRef.current.style.setProperty("--nav-x", `${event.clientX - rect.left}px`);
    navRef.current.style.setProperty("--nav-y", `${event.clientY - rect.top}px`);
  };
  const handleKeyDown = event => {
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      chooseDepartment((selected - 1 + showcaseDepartments.length) % showcaseDepartments.length);
    }
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      chooseDepartment((selected + 1) % showcaseDepartments.length);
    }
  };

  return (
    <section className="department-showcase" aria-labelledby="department-showcase-title" onKeyDown={handleKeyDown}>
      <div className="department-showcase-left">
        <div className="department-showcase-heading">
          <span>DEPARTMENTS</span>
          <h2 id="department-showcase-title">Nine specialties.<br/>One shared standard.</h2>
        </div>
        <nav ref={navRef} className="department-showcase-nav" aria-label="Departments" onPointerMove={handleNavMove} onPointerLeave={startIdleCycle} style={{ "--active-index": selected }}>
          <span className="department-showcase-active" aria-hidden="true" />
          {showcaseDepartments.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={selected === index ? "department-showcase-row active" : "department-showcase-row"}
              aria-current={selected === index ? "true" : undefined}
              onClick={() => chooseDepartment(index)}
              onPointerEnter={() => { clearTimers(); setHovered(index); chooseDepartment(index); }}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => { clearTimers(); setSelected(index); }}
              onKeyDown={event => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  chooseDepartment(index);
                }
              }}
            >
              {hovered === index && <span className="department-hover-badge">HOVER: ACTIVE</span>}
              <span className="department-row-index">{item.index}</span>
              <b>{item.name}</b>
              <i aria-hidden="true">›</i>
              {selected === index && <span className="department-row-progress" key={`${selected}-${autoCycle}-${reducedMotion}`} />}
            </button>
          ))}
        </nav>
      </div>

      <div
        ref={stageRef}
        className={`department-showcase-stage ${pulse ? "diagnostic-pulse" : ""}`}
        onPointerMove={handlePointerMove}
        onPointerEnter={clearTimers}
        onPointerLeave={handlePointerLeave}
      >
        <div className="department-stage-grid" aria-hidden="true" />
        <div className="department-stage-glow" aria-hidden="true" />
        <div className="department-stage-toolbar" aria-label="Showcase controls">
          <button type="button" onClick={() => { clearTimers(); setZoom(current => Math.min(1.15, +(current + 0.08).toFixed(2))); }} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => { clearTimers(); setZoom(current => Math.max(0.85, +(current - 0.08).toFixed(2))); }} aria-label="Zoom out">−</button>
          <button type="button" onClick={() => { clearTimers(); resetView(); }} aria-label="Reset view">↻</button>
          <button type="button" className={pulse ? "active" : ""} onClick={triggerPulse} aria-label="Diagnostic pulse">●</button>
          <button type="button" className={autoCycle ? "active" : ""} onClick={() => setAutoCycle(current => !current)} aria-pressed={autoCycle} aria-label={autoCycle ? "Disable auto-cycle" : "Enable auto-cycle"}>◷</button>
        </div>

        <div className="department-diagnostics-wrap">
          <div className="department-orbit department-orbit-a" aria-hidden="true"><span /></div>
          <div className="department-orbit department-orbit-b" aria-hidden="true"><span /></div>
          <span className="department-hud-label department-hud-left">SCANNING • 100%<br/>EVIDENCE-LED</span>
          <span className="department-hud-label department-hud-right">{department.code}<br/>CLINICAL IMAGING</span>
          <div className="department-crosshair" aria-hidden="true"><i/><i/><i/><i/></div>
          <motion.div
            key={department.id}
            className="department-diagnostics-card"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: zoom, y: 0 }}
            transition={{ type:"spring", stiffness:140, damping:20 }}
            style={{ "--image-zoom": zoom }}
          >
              <div className="department-diagnostics-glare" aria-hidden="true" />
              <div className="department-diagnostics-scan" aria-hidden="true" />
              <img
                src={department.image}
                alt={department.alt}
                draggable="false"
                onError={event => {
                  if (!event.currentTarget.dataset.fallback) {
                    event.currentTarget.dataset.fallback = "true";
                    event.currentTarget.src = department.fallback;
                  }
                }}
              />
          </motion.div>
          <span className="department-scan-particle particle-a" aria-hidden="true"/>
          <span className="department-scan-particle particle-b" aria-hidden="true"/>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="department-info-drawer"
            key={department.code}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration:0.22 }}
          >
            <span>{department.code}</span>
            <h3>{department.name}</h3>
            <p>{department.description}</p>
            <Link className="department-explore-button" to={`/${department.route}`}><span>Explore department</span><b>→</b></Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); setDrawer(false); }, [location.pathname]);
  useEffect(() => {
    if (!drawer) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [drawer]);
  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === "Escape") {
        setOpen(false);
        setDrawer(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return (
    <>
    <header className="site-header">
      <div className="topbar">
        <div className="shell topbar-inner">
          <span>Nellore, Andhra Pradesh</span>
          <div><a href="tel:+918632238888">+91 863 223 8888</a><a href="mailto:principal@narayanadentalcollege.com">principal@narayanadentalcollege.com</a></div>
        </div>
      </div>
      <div className="nav-wrap">
        <Link className="brand" to="/" aria-label="Narayana Dental College home">
          <img src={`${LOCAL_IMAGES}/narayana-logo.jpg`} alt="" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink className="home-nav-link" to="/" end>Home</NavLink>
          {navGroups.map(group => (
            <div className="nav-item" key={group.title}>
              <button onClick={() => setOpen(open === group.title ? false : group.title)} aria-expanded={open === group.title}>{group.title}<span>⌄</span></button>
              {open === group.title && <div className="mega-menu"><div className="mega-title">{group.title}</div><div>{group.items.map(([name, href]) => href.startsWith("http") ? <ExternalLink href={href} key={name}>{name}<i>↗</i></ExternalLink> : href.startsWith("/") ? <ExternalLink href={`${BASE}${href}`} key={name}>{name}<i>↗</i></ExternalLink> : <Link to={`/${href}`} key={name}>{name}<i>›</i></Link>)}</div></div>}
            </div>
          ))}
          {/* <Link to="/contactus.php">Contact</Link> */}
        </nav>
        <div className="header-actions">
          <Link className="login-btn" to="/contactus.php">Contact Us <span>→</span></Link>
          <button className="menu-btn" onClick={() => setDrawer(true)} aria-label="Open navigation" aria-expanded={drawer} aria-controls="mobile-navigation">☰</button>
        </div>
      </div>
    </header>
    {drawer && (
      <div className="drawer-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setDrawer(false); }} onTouchStart={event => { if (event.target === event.currentTarget) setDrawer(false); }}>
        <aside className="drawer" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Mobile navigation" onClick={event => event.stopPropagation()}>
          <div className="drawer-header">
            <Link to="/" className="drawer-brand" onClick={() => setDrawer(false)}>Narayana Dental</Link>
            <button className="drawer-close" onClick={() => setDrawer(false)} aria-label="Close navigation">×</button>
          </div>
          <nav className="drawer-nav" aria-label="Mobile navigation">
            <Link className="drawer-home-link" to="/" onClick={() => setDrawer(false)}>Home</Link>
            {navGroups.map(group => (
              <details key={group.title}>
                <summary>{group.title}</summary>
                <div className="drawer-submenu">
                  {group.items.map(([name, href]) => href.startsWith("http")
                    ? <ExternalLink href={href} key={name} onClick={() => setDrawer(false)}>{name}</ExternalLink>
                    : href.startsWith("/")
                      ? <ExternalLink href={`${BASE}${href}`} key={name} onClick={() => setDrawer(false)}>{name}</ExternalLink>
                      : <Link to={`/${href}`} key={name} onClick={() => setDrawer(false)}>{name}</Link>)}
                </div>
              </details>
            ))}
            <Link to="/events.php" onClick={() => setDrawer(false)}>Events</Link>
            <Link to="/contactus.php" onClick={() => setDrawer(false)}>Contact Us</Link>
          </nav>
        </aside>
      </div>
    )}
    </>
  );
}

function SectionTitle({ eyebrow, title, text, action }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>{action}</div>;
}

function AcademicShowcase() {
  return <div className="academic-showcase" aria-label="Narayana dental precision and institutional highlights">
    <div className="academic-crest" aria-label="Narayana Dental College Est. 2001 crest">
      <img src="/dental-images/Gemini_Generated_Image_77401c1d43673422.png" alt="Narayana Dental College circular college crest" />
    </div>
    <div className="academic-scan">
      <div className="academic-scan-grid" aria-hidden="true" />
      <div className="scan-brackets" aria-hidden="true"><i /><i /><i /><i /></div>
      <img src="/dental-images/Gemini_Generated_Image_df7f01f40152c06a.png" alt="Animated-style wireframe dental molar precision scan" />
      <div className="academic-particles" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </div>
    <div className="academic-stats">
      <div><strong><span className="stat-dot" />25+</strong><small>Years of Excellence</small></div>
      <div><strong><span className="stat-check">✓</span>DCI</strong><small>Recognized Institution</small></div>
      <div><strong><svg className="chair-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v8h9l2 7M7 13H4v-3M9 9h8M12 13v5M8 18h12" /></svg>100+</strong><small>Clinical Chairs</small></div>
    </div>
  </div>;
}

function Hero() {
  const [anatomyOpen, setAnatomyOpen] = useState(false);
  const heroVisualRef = useRef(null);
  const [heroReducedMotion, setHeroReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setHeroReducedMotion(query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  const handleHeroPointerMove = event => {
    if (heroReducedMotion || event.pointerType === "touch" || !heroVisualRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    heroVisualRef.current.style.setProperty("--hero-mx", `${(x / rect.width) * 100}%`);
    heroVisualRef.current.style.setProperty("--hero-my", `${(y / rect.height) * 100}%`);
    heroVisualRef.current.style.setProperty("--hero-rx", `${(0.5 - y / rect.height) * 8}deg`);
    heroVisualRef.current.style.setProperty("--hero-ry", `${(x / rect.width - 0.5) * 8}deg`);
  };
  const resetHeroPointer = () => {
    if (!heroVisualRef.current) return;
    heroVisualRef.current.style.setProperty("--hero-mx", "72%");
    heroVisualRef.current.style.setProperty("--hero-my", "48%");
    heroVisualRef.current.style.setProperty("--hero-rx", "0deg");
    heroVisualRef.current.style.setProperty("--hero-ry", "0deg");
  };
  return <>
    <section className="hero" id="main-content">
      <div className="hero-grid"></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker"><span></span> Educate · Treat · Transform</div>
          <h1>Dental education,<br/><em>care with purpose.</em></h1>
          <p>Narayana Dental College & Hospital, Nellore — a premier institution committed to excellence in dental education, advanced treatment and compassionate care since 2001.</p>
          <div className="hero-actions"><Link className="btn primary" to="/profile.php">Explore College <b>→</b></Link><Link className="btn outline" to="/OMR.php">Departments <b>→</b></Link><Link className="hero-admissions" to="/undergraduate.php">Admissions <b>↗</b></Link></div>
          <button className="hero-tour-link" onClick={()=>setAnatomyOpen(true)}>Explore the interactive dental anatomy <span>↗</span></button>
        </div>
        <div
          ref={heroVisualRef}
          className="hero-visual hero-premium-visual"
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={resetHeroPointer}
        >
          <div className="hero-premium-grid" aria-hidden="true" />
          <div className="hero-premium-glow" aria-hidden="true" />
          <div className="hero-teeth-hud" aria-hidden="true">
            <span className="hero-hud-label hero-hud-crown">CROWN</span>
            <span className="hero-hud-label hero-hud-enamel">ENAMEL</span>
            <span className="hero-hud-label hero-hud-root">ROOT CANALS</span>
            <span className="hero-hud-label hero-hud-inspect">3D INSPECT</span>
            <span className="hero-hud-micro hero-hud-left">360° ROTATE</span>
            <span className="hero-hud-micro hero-hud-right">X / Y / Z AXIS</span>
            <i className="hero-hud-line hero-hud-line-a" />
            <i className="hero-hud-line hero-hud-line-b" />
            <i className="hero-hud-line hero-hud-line-c" />
            <i className="hero-hud-line hero-hud-line-d" />
          </div>
          <div className="hero-teeth-orbit hero-teeth-orbit-a" aria-hidden="true"><span /></div>
          <div className="hero-teeth-orbit hero-teeth-orbit-b" aria-hidden="true"><span /></div>
          <div className="hero-teeth-card">
            <div className="hero-teeth-glare" aria-hidden="true" />
            <div className="hero-teeth-scan" aria-hidden="true" />
            <img src="/dental-images/teeth.png" alt="Interactive dental tooth anatomy illustration" draggable="false" />
          </div>
          <div className="hero-specialties"><div><b>09</b><span>Dental specialties</span></div><div><b>UG / PG</b><span>Dental programs</span></div><div><b>NDCH</b><span>Clinical learning</span></div></div>
        </div>
        <div className="hero-dots"><i></i><i></i><i></i></div>
      </div>
    </section>
    {anatomyOpen&&<Suspense fallback={null}><DentalTourModal onClose={()=>setAnatomyOpen(false)}/></Suspense>}
  </>;
}

const highlights = [
  ["01","BDS & MDS Programs","Build your career"],
  ["02","9 Dental Specialties","Comprehensive care"],
  ["03","Clinical Learning","Patient-centred care"],
  ["04","Research & Innovation","Advance knowledge"],
  ["05","Experienced Faculty","Guiding excellence"]
];

function HighlightStrip() {
  return <section className="highlight-shell" aria-label="College highlights"><div className="highlight-strip">{highlights.map(([index,title,sub])=><div className="highlight-item" key={title}><span>{index}</span><div><b>{title}</b><small>{sub}</small></div></div>)}</div></section>;
}

function HomeHighlights() {
  return <section className="home-highlights">
    <article className="home-about-card">
      <img src={`${LOCAL_IMAGES}/campus-hero.jpg`} alt="Narayana Dental College campus" loading="lazy" />
      <div className="home-about-copy"><span className="pill-label">About our institution</span><h2>Excellence in dental education since 2001</h2><p>Narayana Dental College & Hospital is recognized for its academic excellence, clinical expertise and patient care.</p><Link className="mini-button" to="/profile.php">Know More <b>→</b></Link></div>
    </article>
    <article className="specialty-panel">
      <div className="panel-heading"><div><span className="eyebrow">Our Dental Specialties</span><h2>Comprehensive care under one roof</h2></div><Link to="/OMR.php">View all →</Link></div>
      <div className="specialty-grid">{departments.map(([name,route],i)=><Link to={`/${route}`} key={name}><span>{String(i+1).padStart(2,"0")}</span><b>{name}</b></Link>)}</div>
    </article>
    <Link className="campus-feature" to="/campus.php" style={{"--campus-image":`url("${LOCAL_IMAGES}/college-community.jpg")`}}>
      <span className="eyebrow">Campus Life & Events</span><h2>Learn. Grow. Excel.</h2><p>A vibrant campus with modern infrastructure and rich academic life.</p><span className="mini-button">Explore Campus <b>→</b></span>
    </Link>
  </section>;
}

function NewsTicker() {
  return <section className="news-ticker"><div className="ticker-title"><span>◀</span> News & Events</div><div className="ticker-items"><Link to="/SPORTS-MEET-2025.php">State-Level Inter College Sports Meet 2025</Link><Link to="/events.php">College events and campus updates</Link><Link to="/annual-reports.php">Annual Report 2025</Link></div><Link className="ticker-all" to="/events.php">View all news <b>→</b></Link></section>;
}

const quickLinks = [
  ["Student Login","Student resources and portal access","student-center.php","ST"],
  ["Alumni","Connect with the NDCH community","alumni.php","AL"],
  ["Fee Payment","Secure online fee payment","https://www.narayanagroup.co.in/onlinefeepay/","₹"],
  ["Announcements","Latest notices and updates","announcements.php","AN"],
  ["Campus Life","Facilities and student experience","campus.php","CL"],
  ["Events","College and hospital events","events.php","EV"],
  ["Feedback","Share your feedback","feedback.php","FB"],
  ["Contact","Reach our campus team","contactus.php","CO"]
];

function QuickAccess() {
  return <section className="quick-section"><div className="shell"><div className="quick-grid">{quickLinks.map(([title, text, href, icon]) => href.startsWith("http") ? <ExternalLink href={href} className="quick-card" key={title}><span className="quick-icon">{icon}</span><div><b>{title}</b><small>{text}</small></div><i>↗</i></ExternalLink> : <Link className="quick-card" to={`/${href}`} key={title}><span className="quick-icon">{icon}</span><div><b>{title}</b><small>{text}</small></div><i>›</i></Link>)}</div></div></section>;
}

function CareExplorer() {
  const [selected, setSelected] = useState(0);
  const [anatomyOpen, setAnatomyOpen] = useState(false);
  const topic = careTopics[selected];
  const [departmentName, route] = departments[topic.departmentIndex];
  return <>
    <section className="section care-explorer">
      <div className="shell care-explorer-layout">
        <div className="care-explorer-copy">
          <SectionTitle eyebrow="Explore dental care" title="Start with a specialty" text="Browse general educational information and connect directly to the relevant department."/>
          <div className="care-topic-list" role="group" aria-label="Dental specialties">
            {careTopics.map((item, index) => <button key={item.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.title}<span>›</span></button>)}
          </div>
          <article className="care-topic-detail" aria-live="polite">
            <span className="care-topic-number">{String(selected + 1).padStart(2, "0")} / 09</span>
            <h3>{topic.title}</h3>
            <p>{topic.description}</p>
            <div className="care-topic-actions"><Link className="btn primary" to={`/${route}`}>Explore {departmentName}<b>→</b></Link><button className="btn outline" type="button" onClick={() => setAnatomyOpen(true)}>Open 3D anatomy<b>↗</b></button></div>
            <p className="care-disclaimer">Educational information only; this tool does not diagnose conditions or recommend treatment. Confirm services and arrangements with the college.</p>
          </article>
        </div>
        <div className="care-explorer-visual">
          <img
            src="/dental-images/Gemini_Generated_Image_4e113f3a27384d8b.png"
            alt="Illustration of dental anatomy, root-canal structure, orthodontics and implantology."
            loading="lazy"
            decoding="async"
          />
          <span>Dental anatomy and treatment illustration · educational use only</span>
        </div>
      </div>
    </section>
    {anatomyOpen && <Suspense fallback={null}><DentalTourModal onClose={() => setAnatomyOpen(false)}/></Suspense>}
  </>;
}

function DentalVisualHighlights() {
  const visuals = [
    {
      ...dentalArt.whitening,
      title: "Clear-aligner illustration",
      description: "An educational rendering of upper and lower dental arches with an aligner.",
      imageName: "Whitening",
      href: "/ODO.php"
    },
    {
      ...dentalArt.aesthetics,
      title: "Tooth form & enamel",
      description: "An illustrative view of the visible crown and internal tooth structures.",
      imageName: "Aesthetic dentistry",
      href: "/OPM.php"
    }
  ];
  const [activeVisual, setActiveVisual] = useState(0);
  const learningRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  const handleLearningPointerMove = event => {
    if (reducedMotion || event.pointerType === "touch" || !learningRef.current) return;
    const rect = learningRef.current.getBoundingClientRect();
    learningRef.current.style.setProperty("--learning-mx", `${event.clientX - rect.left}px`);
    learningRef.current.style.setProperty("--learning-my", `${event.clientY - rect.top}px`);
  };
  const handleCardMove = event => {
    if (reducedMotion || event.pointerType === "touch") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--card-rx", `${y * -5}deg`);
    card.style.setProperty("--card-ry", `${x * 5}deg`);
    card.style.setProperty("--card-mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--card-my", `${event.clientY - rect.top}px`);
  };
  const resetCard = event => {
    event.currentTarget.style.setProperty("--card-rx", "0deg");
    event.currentTarget.style.setProperty("--card-ry", "0deg");
  };
  const stepVisual = direction => setActiveVisual(current => (current + direction + visuals.length) % visuals.length);

  return <section ref={learningRef} className="section dental-visuals" onPointerMove={handleLearningPointerMove}>
    <div className="dental-learning-glow" aria-hidden="true" />
    <div className="dental-learning-grid" aria-hidden="true" />
    <span className="dental-learning-particle dental-learning-particle-a" aria-hidden="true" />
    <span className="dental-learning-particle dental-learning-particle-b" aria-hidden="true" />
    <span className="dental-learning-particle dental-learning-particle-c" aria-hidden="true" />
    <div className="shell dental-learning-shell">
      <SectionTitle
        eyebrow="Dental learning"
        title="Complex anatomy, made easier to explore"
        text="A small collection of visual learning aids, paired with the college’s academic department resources."
      />
      <div className="dental-visual-grid">
        {visuals.map((visual, index) => <Link
          className={activeVisual === index ? "dental-visual-card active" : "dental-visual-card"}
          to={visual.href}
          key={visual.title}
          onFocus={() => setActiveVisual(index)}
          onPointerEnter={() => setActiveVisual(index)}
          onPointerMove={handleCardMove}
          onPointerLeave={resetCard}
        >
          <div className="dental-visual-image">
            <div className="dental-visual-glare" aria-hidden="true" />
            <div className="dental-visual-scan" aria-hidden="true" />
            <div className="dental-visual-orbit" aria-hidden="true"><i/><i/></div>
            <img src={visual.src} alt={visual.alt} loading="lazy" decoding="async"/>
            <span>Illustration</span>
          </div>
          <div className="dental-visual-copy">
            <span>{visual.label}</span>
            <h3>{visual.title}</h3>
            <p>{visual.description}</p>
            <b>Explore related department <i aria-hidden="true">→</i></b>
          </div>
        </Link>)}
      </div>
      <p className="visual-disclaimer">Illustrations are educational artwork, not clinical photographs, validated anatomical scans, or treatment recommendations.</p>
      <div className="dental-learning-controls" aria-label="Dental learning carousel">
        <button type="button" onClick={event => { event.preventDefault(); stepVisual(-1); }} aria-label="Previous dental learning card">‹</button>
        <span><b>{String(activeVisual + 1).padStart(2, "0")}</b> / 02</span>
        <button type="button" onClick={event => { event.preventDefault(); stepVisual(1); }} aria-label="Next dental learning card">›</button>
      </div>
    </div>
  </section>;
}

function Home() {
  const news = [
    ["SPORTS MEET 2025","SPORTS-MEET-2025.php","Sports meet","State-level inter-college sports meet update.",`${LOCAL_IMAGES}/sports-meet-2025.jpg`],
    ["College Fest","College_Fest_Inauguration-18-06-2026.pdf","Campus Life","College Fest Inauguration Day — 18th June 2026.",`${LOCAL_IMAGES}/college-fest-2026.jpg`],
    ["Independence Day","Independence_Day-15-08-2026.pdf","Celebration","Independence Day Celebration — 15th August 2026.",`${LOCAL_IMAGES}/independence-day-2026.jpg`]
  ];
  return <>
    <Hero/><HighlightStrip/><HomeHighlights/><NewsTicker/><QuickAccess/>
    <section className="section about-section"><div className="shell"><SectionTitle eyebrow="About Narayana Dental College & Hospital" title="A foundation for skilled, ethical dental professionals" text="Narayana Dental College & Hospital began in 2001 and continues to build an excellent learning environment through clinical facilities, academic discipline and patient care." action={<AcademicShowcase/>}/><div className="about-grid"><div className="about-image"><img src={`${LOCAL_IMAGES}/campus-hero.jpg`} alt="Narayana Dental College campus" loading="lazy" /><div className="image-badge"><strong>Since 2001</strong><span>Dental Education & Care</span></div></div><div className="about-copy"><div className="mini-label">Our Purpose</div><h3>Learning grounded in science, ethics and service.</h3><p>The college prepares dental professionals for responsible practice and community service through foundational sciences, clinical exposure and a strong culture of patient care.</p><div className="feature-list"><div><span>01</span><b>Clinical Excellence</b></div><div><span>02</span><b>Academic Rigor</b></div><div><span>03</span><b>Community Impact</b></div></div><Link className="text-link" to="/profile.php">Discover our profile <b>→</b></Link></div></div></div></section>
    <section className="section soft"><div className="shell"><SectionTitle eyebrow="Academic Programs" title="Comprehensive dental education" action={<div className="heading-actions"><Link className="btn outline" to="/undergraduate.php">UG Program</Link><Link className="btn outline" to="/postgraduate.php">PG Program</Link></div>}/><div className="program-grid"><article><span>BDS</span><h3>Undergraduate Program</h3><p>Foundational and clinical dental education aligned with university requirements.</p><Link to="/undergraduate.php">Explore UG →</Link></article><article><span>MDS</span><h3>Postgraduate Programs</h3><p>Specialized advanced training across established dental disciplines.</p><Link to="/postgraduate.php">Explore PG →</Link></article><article><span>CPD</span><h3>Academic Development</h3><p>Academic calendars, committees and continuing dental education resources.</p><Link to="/CDE.php">View resources →</Link></article></div></div></section>
    <CareExplorer/><DentalVisualHighlights/>
    <section className="section department-showcase-section"><div className="shell department-showcase-shell"><DepartmentShowcase/></div></section>
    <section className="section research research-showcase">
      <div className="research-grid-wash" aria-hidden="true" />
      <div className="shell research-showcase-shell">
        <div className="research-panel">
          <img className="research-campus-background" src="/images/institutional/campus-hero.jpg" alt="" aria-hidden="true" />
          <div className="research-copy">
            <span className="research-eyebrow"><i aria-hidden="true" /> Research &amp; Innovation</span>
            <h2>Advancing evidence-based<br/>dental science</h2>
            <p>Research projects, publications, patents and institutional research resources.</p>
            <Link className="research-explore-button" to="/publications.php">Explore Research <b>→</b></Link>
          </div>
          <div className="research-metrics" aria-label="Research highlights">
            <Link className="research-metric-card" to="/research-terminology.php">
              <span className="research-card-arrow" aria-hidden="true">↗</span>
              <img src="/dental-images/Gemini_Generated_Image_7470b3c21f00d9db.png" alt="Microscope and laboratory research illustration" loading="lazy" decoding="async"/>
              <span className="research-card-index">01 / RESEARCH</span>
              <b>Projects</b>
              <span>Institutional research</span>
            </Link>
            <Link className="research-metric-card" to="/publications.php">
              <span className="research-card-arrow" aria-hidden="true">↗</span>
              <img src="/dental-images/Gemini_Generated_Image_7470b3c21f00d9db (2).png" alt="Research publications illustration" loading="lazy" decoding="async"/>
              <span className="research-card-index">02 / PUBLICATIONS</span>
              <b>Publications</b>
              <span>Academic output</span>
            </Link>
            <ExternalLink href="https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/PATENTS-ALL.pdf" className="research-metric-card">
              <span className="research-card-arrow" aria-hidden="true">↗</span>
              <img src="/dental-images/Gemini_Generated_Image_7470b3c21f00d9db (1).png" alt="Innovation and patent portfolio illustration" loading="lazy" decoding="async"/>
              <span className="research-card-index">03 / INNOVATION</span>
              <b>Patents</b>
              <span>Innovation portfolio</span>
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
    <section className="section campus-life-section" aria-labelledby="campus-life-title">
      <div className="campus-life-shell">
        <header className="campus-life-heading">
          <span className="campus-life-eyebrow">Campus Life &amp; Patient Care</span>
          <h2 id="campus-life-title">Learn, live and care at NDCH</h2>
          <p>Institutional photographs show the campus and clinical learning environment.</p>
        </header>
        <div className="campus-life-grid">
          <Link className="campus-life-card campus-life-card--campus" to="/campus.php">
            <img src={`${LOCAL_IMAGES}/campus-hero.jpg`} alt="Narayana Dental College campus" loading="lazy" />
            <span className="campus-life-badge">NDCH Campus</span>
            <div className="campus-life-scrim" aria-hidden="true" />
            <div className="campus-life-copy">
              <span>Campus Experience</span>
              <b>Explore Campus <i aria-hidden="true">→</i></b>
            </div>
          </Link>
          <Link className="campus-life-card campus-life-card--clinical" to="/college&hospital.php">
            <img src={`${LOCAL_IMAGES}/clinical-care.jpg`} alt="Dental clinical treatment at Narayana Dental College" loading="lazy" />
            <span className="campus-life-badge">DCI Clinical Wing</span>
            <div className="campus-life-scrim" aria-hidden="true" />
            <div className="campus-life-copy">
              <span>Clinical Learning</span>
              <b>Patient care environment <i aria-hidden="true">→</i></b>
            </div>
          </Link>
        </div>
      </div>
    </section>
    <section className="section soft"><div className="shell"><SectionTitle eyebrow="News & Announcements" title="Latest from our campus" action={<Link className="text-link" to="/events.php">View all events <b>→</b></Link>}/><div className="news-grid">{news.map(([title,href,category,text,image])=>href.endsWith(".pdf")?<ExternalLink href={`${BASE}/pdf/${href}`} className="news-card" key={title}><div className="news-image"><img src={image} alt="" /><span>{category}</span></div><div><h3>{title}</h3><p>{text}</p><b>View update →</b></div></ExternalLink>:<Link className="news-card" to={`/${href}`} key={title}><div className="news-image"><img src={image} alt="" /><span>{category}</span></div><div><h3>{title}</h3><p>{text}</p><b>View update →</b></div></Link>)}</div></div></section>
    <section className="section resources"><div className="shell"><SectionTitle eyebrow="Institutional Resources" title="Transparent access to institutional information"/><div className="resource-grid"><ExternalLink href={`${BASE}/naac.php`}><span>NAAC</span><b>Accreditation & documentation</b><i>↗</i></ExternalLink><ExternalLink href={`${BASE}/pdf/NIRF-Narayana.pdf`}><span>NIRF</span><b>Ranking reports & data</b><i>↗</i></ExternalLink><Link to="/mandatory_disclosure.php"><span>Disclosures</span><b>Mandatory institutional reports</b><i>›</i></Link><Link to="/annual-reports.php"><span>Reports</span><b>Annual reports & policies</b><i>›</i></Link></div></div></section>
  </>;
}

const pageCopy = {
  "profile.php":["Institutional Profile","About Us","Profile of Narayana Dental College & Hospital"],
  "founder.php":["Founder","About Us","Founder of the Narayana Educational Institutions"],
  "headoftheinstitution.php":["Principal","Leadership","Principal of Narayana Dental College & Hospital"],
  "dean-academics.php":["Dean (Academics)","Leadership","Academic leadership and institutional programs"],
  "sponsoring-body.php":["Sponsoring Body","About Us","Institutional governance and sponsorship"],
  "policy-statements.php":["Policies","Institutional Information","College policies and institutional statements"],
  "mandatory_disclosure.php":["Mandatory Disclosure","Institutional Information","Mandatory institutional disclosures"],
  "annual-reports.php":["Annual Reports","Institutional Information","Institutional annual reports"],
  "undergraduate.php":["Undergraduate Program","Admissions","BDS program and undergraduate admissions"],
  "postgraduate.php":["Postgraduate Programs","Admissions","MDS postgraduate programs"],
  "fee-refund-policy.php":["Fee Refund Policy","Admissions","Institutional fee refund information"],
  "scholarships.php":["Scholarships","Admissions","Scholarship information and resources"],
  "academic-ug.php":["UG Program Outcome","Academics","Undergraduate program outcomes"],
  "academic-pg.php":["PG Program Outcome","Academics","Postgraduate program outcomes"],
  "CDE.php":["E-Learning","Academics","Continuing dental education and learning resources"],
  "committee.php":["Committees","Academics","Institutional and academic committees"],
  "academic-calendar.php":["Academic Calendar","Academics","Academic calendar and schedules"],
  "campus.php":["Campus Life","Student Experience","Campus, facilities and student life"],
  "events.php":["Events","Campus Life","College events, celebrations and activities"],
  "alumni.php":["Alumni","Community","Alumni network and resources"],
  "student-center.php":["Student Centre","Student Experience","Student resources and institutional support"],
  "faq.php":["Frequently Asked Questions","Support","Find answers to common questions"],
  "contactus.php":["Contact Us","Support","Contact Narayana Dental College & Hospital"],
  "announcements.php":["Announcements","Campus Life","Important notices and announcements"],
  "feedback.php":["Feedback","Support","Share feedback with the institution"],
  "antiragging.php":["Anti Ragging","Grievances","Anti-ragging policy and resources"],
  "naac-anti-ragging.php":["SHE & Grievance Redressal","Grievances","Institutional support and grievance resources"],
  "committees.php":["Members","Grievances","Committee and member information"],
  "publications.php":["Publications","Research","Academic publications and research output"],
  "research-terminology.php":["List of Projects","Research","Institutional research projects"],
  "bio-ethics-and-research-ethics.php":["Research Policy","Research","Research policy and institutional guidance"],
  "iqac.php":["Internal Quality Assurance Cell","Institutional Quality","Quality assurance and institutional improvement resources"],
  "aishe.php":["AISHE","Institutional Information","All India Survey on Higher Education disclosures and resources"],
  "gallery.php":["Photo Gallery","Campus Life","Photographs from campus life and institutional events"],
  "college&hospital.php":["College & Hospital","Patient Care","Information about clinical learning and patient-care resources"],
  "SPORTS-MEET-2025.php":["State-Level Inter College Sports Meet 2025","Campus Life","Institutional event information and photographs"]
};

const moduleArtwork = {
  "About Us": { src: `${LOCAL_IMAGES}/college-community.jpg`, alt: "Narayana Dental College students and campus community.", label: "Narayana community" },
  "Leadership": { src: `${LOCAL_IMAGES}/campus-hero.jpg`, alt: "Narayana Dental College campus building.", label: "Narayana campus" },
  "Institutional Information": { src: `${LOCAL_IMAGES}/campus-hero.jpg`, alt: "Narayana Dental College campus building.", label: "Narayana campus" },
  "Admissions": { src: dentalArt.orthodontics.src, alt: dentalArt.orthodontics.alt, label: "Dental education illustration" },
  "Academics": { src: dentalArt.community.src, alt: dentalArt.community.alt, label: "Oral-health illustration" },
  "Research": { src: dentalArt.pathology.src, alt: dentalArt.pathology.alt, label: "Dental anatomy illustration" },
  "Patient Care": { src: `${LOCAL_IMAGES}/clinical-care.jpg`, alt: "Clinical dental care at Narayana Dental College & Hospital.", label: "Clinical learning" },
  "Campus Life": { src: `${LOCAL_IMAGES}/college-fest-2026.jpg`, alt: "Narayana Dental College campus event.", label: "Campus life" },
  "Student Experience": { src: `${LOCAL_IMAGES}/college-community.jpg`, alt: "Narayana Dental College students and campus community.", label: "Student experience" },
  "Community": { src: `${LOCAL_IMAGES}/college-community.jpg`, alt: "Narayana Dental College students and campus community.", label: "Narayana community" },
  "Institutional Quality": { src: `${LOCAL_IMAGES}/campus-hero.jpg`, alt: "Narayana Dental College campus building.", label: "Narayana campus" }
};

function GenericPage() {
  const location = useLocation();
  const slug = location.pathname.replace(/^\//,"");
  const dept = departments.find(([,route])=>route===slug);
  const known = pageCopy[slug];
  const title = dept?.[0] || known?.[0] || slug.replace(/[-.]/g," ").replace(/php/g,"").trim();
  const section = dept ? "Department" : known?.[1] || "Institution";
  const description = dept ? `Clinical, academic and community information for the Department of ${dept[0]}.` : known?.[2] || "Official information and institutional resources.";
  const pageArtwork = dept
    ? { src: dept[3], alt: dept[4], label: dept[5] }
    : slug === "SPORTS-MEET-2025.php"
      ? { src: `${LOCAL_IMAGES}/sports-meet-2025.jpg`, alt: "Narayana Dental College students at the 2025 inter-college sports meet.", label: "Institutional event" }
      : moduleArtwork[section];
  const liveUrl = `${BASE}/${slug}`;
  const isFaq = slug === "faq.php";
  const isContact = slug === "contactus.php";
  const deptIndex = departments.findIndex(([,route])=>route===slug);
  const faqs = [
    ["How can I reach the college?","Use the contact details in the Contact Us section or call the college office."],
    ["Where can I view admission information?","Visit Admissions for courses, policies, scholarships and fee refund resources."],
    ["Where are academic documents available?","Academic resources are available under Academics and Institutional Resources."],
    ["Where can students access login services?","Student Login links to the Narayana student portal."]
  ];
  return <>
    <section className={`page-hero${pageArtwork ? " has-artwork" : ""}`}>
      <div className="shell page-hero-layout">
        <div className="page-hero-copy">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>{section}</span><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
          <span>{section}</span><h1>{title}</h1><p>{description}</p>
        </div>
        {pageArtwork && <figure className="page-hero-artwork">
          <img src={pageArtwork.src} alt={pageArtwork.alt} loading="eager" decoding="async"/>
          <figcaption>{pageArtwork.label} · illustration where noted</figcaption>
        </figure>}
      </div>
    </section>
    <main className="section inner-page" id="main-content"><div className="shell">
      {isFaq ? <div className="faq-wrap"><div className="faq-search"><input aria-label="Search FAQs" placeholder="Search questions..." onInput={(e)=>{document.querySelectorAll(".faq-item").forEach(i=>i.hidden=!i.textContent.toLowerCase().includes(e.target.value.toLowerCase()))}} /></div>{faqs.map(([q,a])=><details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div> : isContact ? <div className="contact-grid"><div className="contact-details"><span className="eyebrow">College Office</span><h2>Get in touch</h2><p><b>Address</b><br/>Narayana Dental College & Hospital, Nellore, Andhra Pradesh</p><p><b>College website</b><br/><ExternalLink href={BASE}>{BASE}</ExternalLink></p><div className="map-frame"><iframe title="Narayana Dental College map" src="https://www.google.com/maps?q=Narayana%20Dental%20College%20Nellore&output=embed" loading="lazy"></iframe></div></div><form className="contact-form" action={`${BASE}/contactus.php`} method="get"><label>Name<input required name="name"/></label><label>Email<input required type="email" name="email"/></label><label>Subject<input name="subject"/></label><label>Message<textarea required name="message" rows="5"/></label><button className="btn primary" type="submit">Submit Feedback</button></form></div> : <div className="content-grid"><article className="main-content"><div className="content-kicker">Official institutional page</div><h2>{title}</h2><p>{description}</p><p>Use the official resource links below for the complete institutional content, downloadable documents and live updates.</p>{dept && <><div className="department-page-model"><Suspense fallback={<img className="dental-canvas-fallback" src={`${LOCAL_IMAGES}/clinical-care.jpg`} alt="Clinical dental care at Narayana Dental College"/>}><DentalCanvas mode="department" focus={departmentFocuses[deptIndex]} animate/></Suspense><span>Interactive department model · drag to rotate</span></div><h3>Department experience</h3><div className="department-facets"><div><b>Overview</b><span>Academic and clinical profile</span></div>      <div><b>Faculty</b><span>Department faculty and leadership</span></div><div><b>Facilities</b><span>Clinical and academic infrastructure</span></div><div><b>Research</b><span>Projects and publications</span></div></div>{slug==="department-of-conservative-dentistry-and-endodonotisc.php"&&<div className="department-events-gallery"><h3>Conservative Dentistry department photographs</h3><div><img src={`${LOCAL_IMAGES}/conservative-dentistry-1.jpg`} alt="Narayana Conservative Dentistry department event" loading="lazy"/><img src={`${LOCAL_IMAGES}/conservative-dentistry-3.jpg`} alt="Dental awareness exhibition hosted by the department" loading="lazy"/><img src={`${LOCAL_IMAGES}/conservative-dentistry-4.jpg`} alt="Dental health education display at the department event" loading="lazy"/></div></div>}</>}<div className="cta-row"><ExternalLink href={liveUrl} className="btn primary">Open official page <b>↗</b></ExternalLink><Link className="btn outline" to="/">Back to homepage</Link></div></article><aside className="side-panel"><h3>Related resources</h3><Link to="/profile.php">Institutional Profile</Link><Link to="/undergraduate.php">UG Program</Link><Link to="/postgraduate.php">PG Program</Link><Link to="/publications.php">Research & Publications</Link><Link to="/naac.php">NAAC</Link><ExternalLink href={`${BASE}/pdf/NIRF-Narayana.pdf`}>NIRF Documents</ExternalLink></aside></div>}
    </div></main>
  </>;
}

function Footer() {
  const mapFrameRef = useRef(null);
  const footerFrameRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  const handleMapMove = event => {
    if (reducedMotion || event.pointerType === "touch" || !mapFrameRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mapFrameRef.current.style.setProperty("--map-mx", `${x}px`);
    mapFrameRef.current.style.setProperty("--map-my", `${y}px`);
    mapFrameRef.current.style.setProperty("--map-rx", `${(0.5 - y / rect.height) * 6}deg`);
    mapFrameRef.current.style.setProperty("--map-ry", `${(x / rect.width - 0.5) * 6}deg`);
  };
  const resetMap = () => {
    if (!mapFrameRef.current) return;
    mapFrameRef.current.style.setProperty("--map-rx", "0deg");
    mapFrameRef.current.style.setProperty("--map-ry", "0deg");
  };
  const handleInstitutionMove = event => {
    if (reducedMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--institution-mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--institution-my", `${event.clientY - rect.top}px`);
  };
  const handleFooterMove = event => {
    if (reducedMotion || event.pointerType === "touch" || !footerFrameRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    footerFrameRef.current.style.setProperty("--footer-mx", `${event.clientX - rect.left}px`);
    footerFrameRef.current.style.setProperty("--footer-my", `${event.clientY - rect.top}px`);
  };

  const institutions = [
    ["Narayana Medical College & Hospital", "http://www.narayanamedicalcollege.com/"],
    ["Narayana Nursing Institutions", "http://www.narayananursingcollege.com/"],
    ["Narayana Pharmacy College", "https://narayanapharmacycollege.com/"],
    ["Narayana College of Allied Health Sciences", "https://ncahs.edu.in/"],
    ["Narayana Engineering College, Nellore", "http://www.necn.ac.in/"],
    ["Narayana Engineering College, Gudur", "https://necg.ac.in/"]
  ];
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Narayana+Dental+College+Nellore";

  return (
    <footer ref={footerFrameRef} className="premium-footer" onPointerMove={handleFooterMove}>
      <div className="premium-footer-grid" aria-label="Footer">
        <div className="premium-footer-brand">
          <div className="footer-institution-heading">
            <div className="footer-emblem"><img src={`${LOCAL_IMAGES}/narayana-logo.jpg`} alt="" /></div>
            <div><h3>Narayana Dental College &amp; Hospital</h3><span>CHINTHAREDDYPALEM, NELLORE</span></div>
          </div>

          <h4 className="footer-section-title">Contact Information</h4>
          <div className="footer-contact-list">
            <a className="footer-contact-row" href={mapsUrl} target="_blank" rel="noreferrer">
              <span className="footer-contact-icon" aria-hidden="true">⌖</span>
              <span>Narayana Dental College &amp; Hospital,<br/>Chinthareddypalem, Nellore, Andhra Pradesh – 524003, India.</span>
            </a>
            <a className="footer-contact-row" href="tel:+918612313841">
              <span className="footer-contact-icon" aria-hidden="true">☎</span>
              <span>(0861)-2313841</span>
            </a>
            <a className="footer-contact-row" href="mailto:ndcoffice@narayanadentalcollege.com">
              <span className="footer-contact-icon" aria-hidden="true">✉</span>
              <span>ndcoffice@narayanadentalcollege.com</span>
            </a>
            <div className="footer-contact-row">
              <span className="footer-contact-icon" aria-hidden="true">◷</span>
              <span>Office Hours : 9:00 AM – 5:00 PM</span>
            </div>
          </div>

          <div className="footer-socials" aria-label="Social media">
            <ExternalLink href="https://www.instagram.com/" aria-label="Instagram"><span>◎</span></ExternalLink>
            <ExternalLink href="https://www.linkedin.com/" aria-label="LinkedIn"><span>in</span></ExternalLink>
            <ExternalLink href="https://www.youtube.com/" aria-label="YouTube"><span>▶</span></ExternalLink>
          </div>
        </div>

        <div className="premium-footer-location">
          <h4 className="footer-section-title">Find Our Location</h4>
          <div
            ref={mapFrameRef}
            className="footer-map-frame"
            onPointerMove={handleMapMove}
            onPointerLeave={resetMap}
          >
            <div className="footer-map-glow" aria-hidden="true" />
            <iframe title="Narayana Dental College location" src="https://www.google.com/maps?q=Narayana%20Dental%20College%20Nellore&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="footer-map-pulse" aria-hidden="true" />
            <ExternalLink href={mapsUrl} className="footer-map-top-action">Open in Maps <b>↗</b></ExternalLink>
          </div>
          <ExternalLink href={mapsUrl} className="footer-map-bottom-action"><span>◉</span> View on Google Maps <b>↗</b></ExternalLink>
        </div>

        <div className="premium-footer-institutions">
          <h4 className="footer-section-title">Other Institutions</h4>
          <nav className="footer-institution-list" aria-label="Other Narayana institutions">
            {institutions.map(([name, href]) => (
              <ExternalLink
                href={href}
                className="footer-institution-row"
                key={name}
                onPointerMove={handleInstitutionMove}
              >
                <span className="footer-institution-chevron" aria-hidden="true">›</span>
                <span>{name}</span>
              </ExternalLink>
            ))}
          </nav>
        </div>
      </div>

      <div className="premium-footer-bottom">
        <span>© 2026 Narayana Dental College &amp; Hospital. All Rights Reserved.</span>
        <nav aria-label="Legal links">
          <ExternalLink href={`${BASE}/privacy-policy.php`}>Privacy Policy</ExternalLink>
          <ExternalLink href={`${BASE}/terms-and-conditions.php`}>Terms &amp; Conditions</ExternalLink>
          <Link to="/fee-refund-policy.php">Fee Refund Policy</Link>
        </nav>
      </div>

      <button
        type="button"
        className="footer-scroll-top"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
      >
        <span aria-hidden="true">↑</span>
      </button>
    </footer>
  );
}

function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}
function App() {
  return <BrowserRouter><ScrollTop/><a className="skip-link" href="#main-content">Skip to main content</a><Header/><Routes><Route path="/" element={<Home/>}/><Route path="*" element={<GenericPage/>}/></Routes><Footer/></BrowserRouter>;
}

createRoot(document.getElementById("root")).render(<App />);
