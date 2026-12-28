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
  ["Prosthodontics and Crown & Bridge", "PCB.php", "P", dentalArt.implant.src, dentalArt.implant.alt, dentalArt.implant.label],
  ["Conservative Dentistry & Endodontics", "department-of-conservative-dentistry-and-endodonotisc.php", "ENDO", dentalArt.endodontics.src, dentalArt.endodontics.alt, dentalArt.endodontics.label],
  ["Periodontology", "P.php", "PERIO", dentalArt.periodontics.src, dentalArt.periodontics.alt, dentalArt.periodontics.label],
  ["Orthodontics & Dentofacial Orthopaedics", "ODO.php", "ORTHO", dentalArt.orthodontics.src, dentalArt.orthodontics.alt, dentalArt.orthodontics.label],
  ["Pediatric Dentistry", "PPD.php", "PEDO", `${LOCAL_IMAGES}/dental1.png`, "Clinical dental care at Narayana Dental College & Hospital.", "Clinical learning"],
  ["Oral & Maxillofacial Pathology and Oral Microbiology", "OPM.php", "PATH", dentalArt.pathology.src, dentalArt.pathology.alt, dentalArt.pathology.label, "department-visual--anatomy"],
  ["Public Health Dentistry", "PHD.php", "PHD", dentalArt.community.src, dentalArt.community.alt, dentalArt.community.label, "department-visual--arch"]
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
  { title: "About Us", items: [["Profile","profile.php"],["Founder","founder.php"],["Organogram","organogram.php"],["Policies","policy-statements.php"],["Mandatory Disclosure","mandatory_disclosure.php"],["Vision and Mission","vision-mission.php"],["Principal","headoftheinstitution.php"],["Dean (Academics)","dean-academics.php"],["Sponsoring Body","sponsoring-body.php"],["Affiliated University","affiliated-university.php"],["Institutional Development Plan","institutional-development-plan.php"],["Annual Reports","annual-reports.php"],["MoUs","mous.php"]] },
  { title: "Academics", items: [["Academic Cell","academic-cell.php"],["UG Program Outcome","academic-ug.php"],["PG Program Outcome","academic-pg.php"],["E-Learning","CDE.php"],["Committee","committee.php"],["Library","library.php"],["Syllabus","syllabus.php"],["Internship","internship.php"],["Exam Results","exam-results.php"],["Academic Calendar 2027","academic-calendar.php"],["UG Courses","undergraduate.php"],["PG Courses","postgraduate.php"]] },
  { title: "Departments", items: departments.map(([name, route]) => [name, route]) },
  { title: "Hospital", items: [["Patient Care","college&hospital.php"],["Online Fee Payment","https://www.narayanagroup.co.in/onlinefeepay/"],["Contact Us","contactus.php"],["Feedback","feedback.php"],["FAQs","faq.php"]] },
  { title: "Campus", items: [["Campus Life","campus.php"],["Hostels","hostels.php"],["Library","library.php"],["Events","events.php"],["Gallery","gallery.php"],["Student Centre","student-center.php"],["Alumni","alumni.php"],["Announcements","announcements.php"]] },
  { title: "Admissions", items: [["Admission Policy","https://drntr.uhsap.in/index/Admission_counselling"],["Year-wise Students Admitted","studentsadmitted.php"],["UG Courses","undergraduate.php"],["PG Courses","postgraduate.php"],["Fee Refund Policy","fee-refund-policy.php"],["Scholarships","scholarships.php"],["Prospectus","prospectus.php"]] },
  { title: "Research", items: [["List of Projects","research-terminology.php"],["Publications","publications.php"],["Research Policy","bio-ethics-and-research-ethics.php"],["Certificates","https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/PATENTS-ALL.pdf"],["Top Researchers","https://narayanadentalcollege.irins.org/"],["ICMR","icmr.php"],["UGSRS","ugsrs.php"],["IQAC","iqac.php"],["AISHE","aishe.php"],["NAAC","naac.php"],["NIRF","https://narayanadentalcollege.com/pdf/NIRF-Narayana.pdf"],["Grievances","antiragging.php"]] }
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
  const headerRef = useRef(null);
  const location = useLocation();
  useEffect(() => { setOpen(false); setDrawer(false); }, [location.pathname]);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    let frame = 0;
    const updateScrollState = () => {
      frame = 0;
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState);
    };
    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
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
    <header ref={headerRef} className={`site-header${location.pathname === "/" ? "" : " interior-header"}`}>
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
              <button onClick={() => setOpen(open === group.title ? false : group.title)} aria-expanded={open === group.title} aria-haspopup="true" aria-controls={`nav-menu-${group.title.toLowerCase().replace(/\s+/g, "-")}`}>{group.title}<span>⌄</span></button>
              {open === group.title && <div className="mega-menu" id={`nav-menu-${group.title.toLowerCase().replace(/\s+/g, "-")}`}><div className="mega-title">{group.title}</div><div>{group.items.map(([name, href]) => href.startsWith("http") ? <ExternalLink href={href} key={name}>{name}<i>↗</i></ExternalLink> : href.startsWith("/") ? <ExternalLink href={`${BASE}${href}`} key={name}>{name}<i>↗</i></ExternalLink> : <Link to={`/${href}`} key={name}>{name}<i>›</i></Link>)}</div></div>}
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
  const resources = [
    { title: "NAAC", description: "Accreditation & documentation", badge: "GRADE A++", image: "/dental-images/NAAC.png", alt: "Illustration of the college accreditation emblem", href: `${BASE}/naac.php`, external: true, arrow: "↗" },
    { title: "NIRF", description: "Ranking reports & data", badge: "TOP RANKED", image: "/dental-images/NIRF.png", alt: "Illustration of rankings, a trophy and rising chart", href: `${BASE}/pdf/NIRF-Narayana.pdf`, external: true, arrow: "↗" },
    { title: "Disclosures", description: "Mandatory institutional reports", badge: "OFFICIAL DISCLOSURE", image: "/dental-images/DIS.png", alt: "Illustration of protected institutional documents", href: "/mandatory_disclosure.php", external: false, arrow: "›" },
    { title: "Reports", description: "Annual reports & policies", badge: "ANNUAL ARCHIVE", image: "/dental-images/REP.png", alt: "Illustration of an annual report and institutional data", href: "/annual-reports.php", external: false, arrow: "›" }
  ];
  const resourcesRef = useRef(null);
  useEffect(() => {
    const section = resourcesRef.current;
    if (!section) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      section.classList.add("is-visible");
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        section.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return <main className="home-page">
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
    <section ref={resourcesRef} className="section resources" aria-labelledby="resources-title">
      <div className="resources-shell">
        <header className="resources-heading resource-reveal">
          <span className="eyebrow">Institutional Resources</span>
          <h2 id="resources-title">Transparent access to <span className="resource-underline">institutional</span> information</h2>
        </header>
        <div className="resource-grid">
          {resources.map(resource => {
            const content = <>
              <span className="resource-card-badge">{resource.badge}</span>
              <span className="resource-card-content">
                <b className="resource-card-title">{resource.title}</b>
                <span className="resource-card-description">{resource.description}</span>
                <i className="resource-card-arrow" aria-hidden="true">{resource.arrow}</i>
              </span>
              <img className="resource-card-image" src={resource.image} alt={resource.alt} loading="lazy" decoding="async" />
            </>;
            return resource.external
              ? <ExternalLink className="resource-card resource-reveal" href={resource.href} key={resource.title}>{content}</ExternalLink>
              : <Link className="resource-card resource-reveal" to={resource.href} key={resource.title}>{content}</Link>;
          })}
        </div>
      </div>
    </section>
  </main>;
}

const pageCopy = {
  "profile.php":["Institutional Profile","About Us","Profile of Narayana Dental College & Hospital"],
  "founder.php":["Founder","About Us","Founder of the Narayana Educational Institutions"],
  "organogram.php":["Organogram","About Us","Institutional leadership and governance structure"],
  "vision-mission.php":["Vision and Mission","About Us","Institutional vision and mission statements"],
  "headoftheinstitution.php":["Principal","Leadership","Principal of Narayana Dental College & Hospital"],
  "dean-academics.php":["Dean (Academics)","Leadership","Academic leadership and institutional programs"],
  "sponsoring-body.php":["Sponsoring Body","About Us","Institutional governance and sponsorship"],
  "affiliated-university.php":["Affiliated University","About Us","University affiliation and statutory academic linkage"],
  "institutional-development-plan.php":["Institutional Development Plan","About Us","Five-year institutional development plan"],
  "policy-statements.php":["Policies","Institutional Information","College policies and institutional statements"],
  "mandatory_disclosure.php":["Mandatory Disclosure","Institutional Information","Mandatory institutional disclosures"],
  "annual-reports.php":["Annual Reports","Institutional Information","Institutional annual reports"],
  "mous.php":["MoUs","About Us","Memoranda of understanding and institutional collaborations"],
  "academic-cell.php":["Academic Cell","Academics","Academic administration and institutional academic activities"],
  "library.php":["Library","Academics","Library collection, services and learning resources"],
  "syllabus.php":["Syllabus","Academics","Official academic syllabus resources"],
  "internship.php":["Internship","Academics","Internship postings and clinical training schedule"],
  "exam-results.php":["Exam Results","Academics","Official examination results and updates"],
  "studentsadmitted.php":["Year-wise Students Admitted","Admissions","UG and PG student admission lists"],
  "prospectus.php":["Prospectus","Admissions","Official college prospectus and admission information"],
  "icmr.php":["ICMR","Research","Indian Council of Medical Research resources"],
  "ugsrs.php":["UGSRS","Research","Undergraduate Student Research Scheme resources"],
  "admission-policy.php":["Admission Policy","Admissions","Official admission counselling and policy resources"],
  "patents.php":["Patents & Certificates","Research","Patents and institutional research certificates"],
  "top-researchers.php":["Top Researchers","Research","Institutional researcher profiles and activity"],
  "aqar.php":["AQAR","Quality","Annual Quality Assurance Reports"],
  "institutional-distinctiveness.php":["Institutional Distinctiveness","Quality","Unique institutional practices and achievements"],
  "sss.php":["Student Satisfaction Survey","Quality","Student feedback and satisfaction survey resources"],
  "hostels.php":["Hostels","Campus Life","Residential facilities and hostel information"],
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

const aboutNav = [
  ["Profile","profile.php"],
  ["Founder","founder.php"],
  ["Organogram","organogram.php"],
  ["Policies","policy-statements.php"],
  ["Mandatory Disclosure","mandatory_disclosure.php"],
  ["Vision and Mission","vision-mission.php"],
  ["Principal","headoftheinstitution.php"],
  ["Dean (Academics)","dean-academics.php"],
  ["Sponsoring Body","sponsoring-body.php"],
  ["Affiliated University","affiliated-university.php"],
  ["Institutional Development Plan","institutional-development-plan.php"],
  ["Annual Reports","annual-reports.php"],
  ["MoUs","mous.php"]
];

function AboutPage({ slug, title, description }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const policyUrl = "https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/aboutsus_policies.pdf";
  const visionUrl = "https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/Vision%20Mission.pdf";
  const organogramUrl = "https://webassets-gcp.narayanagroup.com/narayana-dental/images/Institutional_Leadership_Governance_Structure.jpg";
  const idpUrl = "https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/NDCH%205%20year%20rolling%20plan_Edited.pdf";
  const annualUrl = "https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/Annual_Report_2025.pdf";

  return <>
    <section className="page-hero about-page-hero">
      <div className="shell page-hero-layout">
        <div className="page-hero-copy">
          <span>About Us</span><h1>{title}</h1><p>{description}</p>
        </div>
      </div>
    </section>
    <main className="section inner-page about-inner-page" id="main-content">
      <div className="shell about-layout">
        <aside className={`about-sidebar${mobileNavOpen ? " open" : ""}`}>
          <button className="about-sidebar-toggle" type="button" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen(value => !value)}>
            <span>About Us Menu</span><b aria-hidden="true">{mobileNavOpen ? "−" : "+"}</b>
          </button>
          <nav className="about-sidebar-nav" aria-label="About Us navigation">
            {aboutNav.map(([name, route]) => (
              <Link className={route === slug ? "active" : ""} aria-current={route === slug ? "page" : undefined} to={`/${route}`} key={route} onClick={() => setMobileNavOpen(false)}>
                <span>{name}</span><b aria-hidden="true">›</b>
              </Link>
            ))}
          </nav>
        </aside>
        <article className="about-main-content">
          {slug === "profile.php" && <>
            <span className="about-content-kicker">Institutional Profile</span>
            <h2>Building foundations for ethical, skilled dental professionals</h2>
            <p>Narayana Dental College was established to bridge the gap between the ever-increasing demand for dental health care in rural and urban areas. Located in Nellore, the college and hospital combine modern infrastructure, well-equipped clinical departments and a spacious learning environment.</p>
            <p>The college fulfils global standards of dental training and offers students an integrated educational experience that combines rigorous biomedical, behavioural and clinical sciences with extensive clinical practice.</p>
            <p>Students are encouraged to pursue innovative research and cultivate ethics, human values and professional character. The courses are affiliated to Dr. NTR University of Health Sciences and recognised by the Dental Council of India.</p>
            <div className="about-feature-grid">
              <div><b>9</b><span>Dental specialties</span></div>
              <div><b>2001</b><span>Established</span></div>
              <div><b>DCI</b><span>Recognised</span></div>
            </div>
            <h3>Academic and clinical departments</h3>
            <div className="about-department-list">
              {["Oral Medicine and Radiology","Oral & Maxillofacial Surgery","Prosthodontics and Crown & Bridge","Conservative Dentistry & Endodontics","Periodontology","Orthodontics & Dentofacial Orthopedics","Pediatric Dentistry","Oral and Maxillofacial Pathology and Oral Microbiology","Public Health Dentistry"].map(name => <span key={name}>{name}</span>)}
            </div>
            <div className="about-highlight">
              <h3>Our learning environment</h3>
              <p>Spacious classrooms, a well-stocked library, denture workshop, laboratories, experienced faculty and community-based training provide students with practical exposure and a strong foundation in patient care.</p>
            </div>
          </>}

          {slug === "founder.php" && <>
            <div className="about-leadership-card">
              <img src="https://webassets-gcp.narayanagroup.com/narayana-dental/images/resource/founder.jpg" alt="Dr. P. Narayana, Founder of Narayana Educational Institutions"/>
              <div><span className="about-content-kicker">Founder, NDCH</span><h2>Dr. P. Narayana</h2><p>Dr. Ponguru Narayana earned his Bachelor’s degree in Mathematics and Statistics as a Gold Medalist from V.R. College, Nellore in 1977. He later completed M.Sc. Statistics from Sri Venkateswara University, Tirupati and earned a Ph.D. in Statistics.</p></div>
            </div>
            <h3>Institutional vision</h3>
            <p>Driven by a commitment to quality education and holistic healthcare, Dr. Narayana expanded the Narayana Educational Society into professional health sciences. In 2001, he founded Narayana Dental College &amp; Hospital at Chinthareddypalem, Nellore, with a focus on clinical excellence, compassionate patient service and biomedical research.</p>
          </>}

          {slug === "headoftheinstitution.php" && <>
            <div className="about-leadership-card">
              <img src="https://webassets-gcp.narayanagroup.com/narayana-dental/images/resource/team-1.jpg" alt="Dr. B. Ajay Reginald, Principal of Narayana Dental College"/>
              <div><span className="about-content-kicker">Principal &amp; Professor</span><h2>Dr. B. Ajay Reginald, M.D.S.</h2><p><b>Department:</b> Oral Pathology &amp; Microbiology</p><p><b>Mobile:</b> +91-7093556045</p></div>
            </div>
            <h3>Principal’s Message</h3>
            <p>At Narayana Dental College &amp; Hospital, learning is continuous and progressive for students and staff alike. The institute uses a holistic approach to develop professional dental skills, discipline, communication, empathy and social responsibility.</p>
            <p>Need-based care, evidence-based dentistry and research remain key areas of focus at undergraduate and postgraduate levels. The campus promotes an interactive, safe and friendly environment for every student.</p>
          </>}

          {slug === "dean-academics.php" && <>
            <div className="about-leadership-card">
              <img src="https://storage.googleapis.com/narayana-sites-assets/narayana-dental/images/dean-academic.png" alt="Dr. Siva Kumar Nuvvula, Dean Academics"/>
              <div><span className="about-content-kicker">Dean (Academics)</span><h2>Dr. Siva Kumar Nuvvula, M.D.S.</h2><p>Dean (Academics) and Head of Pediatric and Preventive Dentistry</p></div>
            </div>
            <p>Dr. Nuvvula has served in academic leadership roles since 2005 and has been Dean (Academics) at Narayana Dental College and Hospital since 2017. He completed BDS at Government Dental College, Hyderabad and MDS at College of Dental Surgery, Manipal.</p>
            <p>His research interests include dental anomalies, behavioural paediatric dentistry, early childhood caries, early-age orthodontics and special care dentistry. He has over 175 publications in reputed international and national journals and co-authored a paediatric dentistry textbook.</p>
            <div className="about-contact-card"><b>Contact</b><span>Mobile: +91-9441624429</span><span>Narayana Dental College &amp; Hospital, Nellore – 524003, Andhra Pradesh</span></div>
          </>}

          {slug === "organogram.php" && <>
            <span className="about-content-kicker">Governance Structure</span><h2>Institutional Leadership and Organogram</h2>
            <div className="about-document-preview"><img src={organogramUrl} alt="Narayana Dental College institutional leadership and governance structure" loading="lazy"/><ExternalLink href={organogramUrl} className="btn outline">Open official organogram <b>↗</b></ExternalLink></div>
          </>}

          {slug === "policy-statements.php" && <>
            <span className="about-content-kicker">Institutional Policy</span><h2>Policies and Institutional Statements</h2>
            <p>View the official institutional policy statement published by Narayana Dental College &amp; Hospital.</p>
            <div className="about-document-preview"><iframe title="Narayana Dental College policy statement" src={policyUrl}/><ExternalLink href={policyUrl} className="btn primary">Open policy PDF <b>↗</b></ExternalLink></div>
          </>}

          {slug === "vision-mission.php" && <>
            <span className="about-content-kicker">Institutional Purpose</span><h2>Vision and Mission</h2>
            <p>Our institutional vision and mission guide academic excellence, professional practice, patient care and community service.</p>
            <div className="about-document-preview"><iframe title="Narayana Dental College vision and mission" src={visionUrl}/><ExternalLink href={visionUrl} className="btn primary">Open official vision and mission <b>↗</b></ExternalLink></div>
          </>}

          {slug === "sponsoring-body.php" && <>
            <span className="about-content-kicker">Governance</span><h2>Narayana Educational Society</h2>
            <p>Narayana Dental College and Hospital is managed by Narayana Educational Society.</p>
            <h3>Aims and Objectives of the Society</h3>
            <p>The Society aims to meet student needs by establishing academic, technical, medical, dental, engineering, paramedical, health sciences, nursing and professional training institutions. It promotes goodwill, cooperation and friendship while pursuing educational and social objectives through a no-profit approach.</p>
          </>}

          {slug === "affiliated-university.php" && <>
            <span className="about-content-kicker">University Affiliation</span><h2>Dr. NTR University of Health Sciences</h2>
            <p>Narayana Dental College’s BDS and MDS courses are affiliated to Dr. NTR University of Health Sciences, Vijayawada.</p>
            <div className="about-link-card"><b>Official university portal</b><ExternalLink href="https://drntr.uhsap.in/index/" className="btn outline">Visit university website <b>↗</b></ExternalLink></div>
          </>}

          {slug === "institutional-development-plan.php" && <>
            <span className="about-content-kicker">Institutional Planning</span><h2>Five-Year Rolling Development Plan</h2>
            <p>Access the official institutional development plan published by Narayana Dental College &amp; Hospital.</p>
            <div className="about-document-preview"><iframe title="Institutional Development Plan" src={idpUrl}/><ExternalLink href={idpUrl} className="btn primary">Download development plan <b>↓</b></ExternalLink></div>
          </>}

          {slug === "annual-reports.php" && <>
            <span className="about-content-kicker">Institutional Report</span><h2>Annual Report 2025</h2>
            <p>View the official annual report for institutional activities and achievements.</p>
            <div className="about-document-preview"><iframe title="Annual Report 2025" src={annualUrl}/><ExternalLink href={annualUrl} className="btn primary">Open Annual Report 2025 <b>↗</b></ExternalLink></div>
          </>}

          {slug === "mous.php" && <>
            <span className="about-content-kicker">Collaborations</span><h2>Memoranda of Understanding</h2>
            <p>Institutional memoranda and collaboration information are published on the official Narayana Dental College website.</p>
            <div className="about-link-card"><b>Official MoUs page</b><ExternalLink href={`${BASE}/mous.php`} className="btn primary">Open official MoUs <b>↗</b></ExternalLink></div>
          </>}

          {slug === "mandatory_disclosure.php" && <>
            <span className="about-content-kicker">Statutory Information</span><h2>Mandatory Disclosure</h2>
            <p>Official affiliation, recognition and institutional disclosure documents are maintained on the college website.</p>
            <div className="about-document-links">
              {[
                ["MDS & BDS Affiliation 2026–27","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/BDS%20&%20MDS-Affiliation-2026-27.pdf"],
                ["Essentiality Certificates","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/Essentiality%20Certificates.pdf"],
                ["Government of India Permissions","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/Approval-recognition.pdf"],
                ["College Recognition","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/College.%20Recognition.pdf"],
                ["AERB Certificates","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/AERB%20CERTIFICATES.pdf"],
                ["Department-wise Patient Statistics","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/Annex-1-DEPT-WISE-NO-OF-PATIENTS.pdf"]
              ].map(([name, url]) => <ExternalLink href={url} key={name}><span>{name}</span><b>View PDF ↗</b></ExternalLink>)}
            </div>
          </>}
        </article>
      </div>
    </main>
  </>;
}

const institutionalModules = {
  Academics: [
    ["Academic Cell","academic-cell.php"],
    ["UG Program Outcome","academic-ug.php"],
    ["PG Program Outcome","academic-pg.php"],
    ["E-Learning","CDE.php"],
    ["Committee","committee.php"],
    ["Library","library.php"],
    ["Syllabus","syllabus.php"],
    ["Internship","internship.php"],
    ["Exam Results","exam-results.php"],
    ["Academic Calendar","academic-calendar.php"]
  ],
  Admissions: [
    ["Admission Policy","admission-policy.php"],
    ["Year-wise Students Admitted","studentsadmitted.php"],
    ["UG Courses","undergraduate.php"],
    ["PG Courses","postgraduate.php"],
    ["Fee Refund Policy","fee-refund-policy.php"],
    ["Scholarships","scholarships.php"],
    ["Prospectus","prospectus.php"]
  ],
  Campus: [
    ["Campus Life","campus.php"],
    ["Hostels","hostels.php"],
    ["Library","library.php"],
    ["Student Centre","student-center.php"],
    ["Events","events.php"],
    ["Gallery","gallery.php"],
    ["Alumni","alumni.php"]
  ],
  Research: [
    ["List of Projects","research-terminology.php"],
    ["Publications","publications.php"],
    ["Research Policy","bio-ethics-and-research-ethics.php"],
    ["Patents & Certificates","patents.php"],
    ["Top Researchers","top-researchers.php"],
    ["ICMR","icmr.php"],
    ["UGSRS","ugsrs.php"],
    ["IQAC","iqac.php"]
  ],
  Quality: [
    ["IQAC","iqac.php"],
    ["NAAC","naac.php"],
    ["AISHE","aishe.php"],
    ["AQAR","aqar.php"],
    ["Academic Calendar","academic-calendar.php"],
    ["Institutional Distinctiveness","institutional-distinctiveness.php"],
    ["Policy Statements","policy-statements.php"],
    ["Student Satisfaction Survey","sss.php"]
  ]
};

const campusGalleryItems = [
  { title: "Narayana Dental College campus", category: "Campus", src: `${LOCAL_IMAGES}/campus-hero.jpg`, alt: "Narayana Dental College campus building." },
  { title: "Clinical dental care", category: "Clinical", src: `${LOCAL_IMAGES}/clinical-care.jpg`, alt: "Dental clinical treatment at Narayana Dental College." },
  { title: "College community", category: "Community", src: `${LOCAL_IMAGES}/college-community.jpg`, alt: "Students and members of the Narayana Dental College community." },
  { title: "Sports Meet 2025", category: "Events", src: `${LOCAL_IMAGES}/sports-meet-2025.jpg`, alt: "Narayana Dental College students at the 2025 inter-college sports meet." },
  { title: "College Fest", category: "Events", src: `${LOCAL_IMAGES}/college-fest-2026.jpg`, alt: "Narayana Dental College campus fest." },
  { title: "Independence Day", category: "Events", src: `${LOCAL_IMAGES}/independence-day-2026.jpg`, alt: "Independence Day celebration at Narayana Dental College." },
  { title: "Department awareness exhibition", category: "Community", src: `${LOCAL_IMAGES}/conservative-dentistry-1.jpg`, alt: "Dental awareness exhibition hosted by the Conservative Dentistry department." },
  { title: "Dental health education display", category: "Community", src: `${LOCAL_IMAGES}/conservative-dentistry-3.jpg`, alt: "Dental health education display at the department event." },
  { title: "Department event", category: "Community", src: `${LOCAL_IMAGES}/conservative-dentistry-4.jpg`, alt: "Narayana Conservative Dentistry department event." }
];

function CampusGallery() {
  const [category, setCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const dialogRef = useRef(null);
  const categories = ["All", ...new Set(campusGalleryItems.map(item => item.category))];
  const visibleImages = category === "All"
    ? campusGalleryItems
    : campusGalleryItems.filter(item => item.category === category);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedImage || !dialog || typeof dialog.showModal !== "function") return undefined;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [selectedImage]);

  return <section className="campus-gallery" aria-label="Campus and events gallery">
    <div className="gallery-filter" role="group" aria-label="Filter gallery by category">
      {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <div className="campus-gallery-grid">
      {visibleImages.map(item => <button className="campus-gallery-item" type="button" key={item.src} onClick={() => setSelectedImage(item)} aria-label={`View image: ${item.title}`}>
        <img src={item.src} alt={item.alt} loading="lazy" />
        <span><small>{item.category}</small><b>{item.title}</b><i aria-hidden="true">↗</i></span>
      </button>)}
    </div>
    {selectedImage && <dialog className="gallery-lightbox" ref={dialogRef} aria-labelledby="gallery-lightbox-title" onCancel={event => { event.preventDefault(); setSelectedImage(null); }}>
      <button className="gallery-lightbox-close" type="button" onClick={() => setSelectedImage(null)} aria-label="Close image viewer">×</button>
      <img src={selectedImage.src} alt={selectedImage.alt} />
      <div><span>{selectedImage.category}</span><h3 id="gallery-lightbox-title">{selectedImage.title}</h3></div>
    </dialog>}
  </section>;
}

const campusEvents = [
  { title: "SPORTS MEET 2025", category: "Sports meet", date: "2025", description: "State-level inter-college sports meet update.", image: `${LOCAL_IMAGES}/sports-meet-2025.jpg`, href: `${BASE}/SPORTS-MEET-2025.php`, internal: true },
  { title: "College Fest", category: "Campus Life", date: "18 June 2026", description: "College Fest Inauguration Day.", image: `${LOCAL_IMAGES}/college-fest-2026.jpg`, href: `${BASE}/pdf/College_Fest_Inauguration-18-06-2026.pdf` },
  { title: "Independence Day", category: "Celebration", date: "15 August 2026", description: "Independence Day Celebration.", image: `${LOCAL_IMAGES}/independence-day-2026.jpg`, href: `${BASE}/pdf/Independence_Day-15-08-2026.pdf` }
];

function CampusEventsArchive() {
  return <section className="campus-events-archive" aria-label="Campus events">
    <div className="campus-events-grid">
      {campusEvents.map(event => <article className="campus-event-card" key={event.title}>
        <img src={event.image} alt="" loading="lazy" />
        <div><span>{event.category} · {event.date}</span><h3>{event.title}</h3><p>{event.description}</p>
          {event.internal
            ? <Link to={`/${event.href.split("/").pop()}`}>Read event update <b aria-hidden="true">→</b></Link>
            : <ExternalLink href={event.href}>View event details <b aria-hidden="true">↗</b></ExternalLink>}
        </div>
      </article>)}
    </div>
  </section>;
}

function InstitutionalModulePage({ slug, title, description, section }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const moduleNav = institutionalModules[section] || institutionalModules.Campus;
  const academicCellUrl = "https://webassets-gcp.narayanagroup.com/narayana-dental/images/Academic%20Cell%20infographics.jpeg";
  const libraryUrl = "https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/Narayana_Dental_College_Library_Collection_and_Services.pdf";
  const internshipUrl = "https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/Interns%20Posting-Nov%202026.pdf";
  const calendarUrl = "https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/academic%20calendar%202027.pdf";
  const admissionPolicyUrl = "https://drntr.uhsap.in/index/Admission_counselling";
  const prospectusUrl = `${BASE}/prospectus.php`;
  const isAcademic = section === "Academics";
  const isAdmission = section === "Admissions";
  const isResearch = section === "Research";
  const isQuality = section === "Quality";
  const isCampus = section === "Campus";

  return <>
    <section className="page-hero about-page-hero">
      <div className="shell page-hero-layout">
        <div className="page-hero-copy">
          <span>{section}</span><h1>{title}</h1><p>{description}</p>
        </div>
      </div>
    </section>
    <main className="section inner-page about-inner-page" id="main-content">
      <div className="shell about-layout">
        <aside className={`about-sidebar${mobileNavOpen ? " open" : ""}`}>
          <button className="about-sidebar-toggle" type="button" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen(value => !value)}>
            <span>{section} Menu</span><b aria-hidden="true">{mobileNavOpen ? "−" : "+"}</b>
          </button>
          <nav className="about-sidebar-nav" aria-label={`${section} navigation`}>
            {moduleNav.map(([name, route]) => (
              <Link className={route === slug ? "active" : ""} aria-current={route === slug ? "page" : undefined} to={`/${route}`} key={route} onClick={() => setMobileNavOpen(false)}>
                <span>{name}</span><b aria-hidden="true">›</b>
              </Link>
            ))}
          </nav>
        </aside>
        <article className="about-main-content">
          {slug === "academic-cell.php" && <>
            <span className="about-content-kicker">Academic Administration</span><h2>Academic Cell</h2>
            <div className="about-document-preview"><img src={academicCellUrl} alt="Narayana Dental College Academic Cell structure" loading="lazy"/><ExternalLink href={academicCellUrl} className="btn outline">Open Academic Cell graphic <b>↗</b></ExternalLink></div>
          </>}
          {slug === "library.php" && <>
            <span className="about-content-kicker">Academic Resources</span><h2>Central Library</h2>
            <p>The Narayana Dental College library was established in 2001 at Chinthareddypalem, Nellore. It serves undergraduate and postgraduate students across all dental specialties and is housed across three floors with approximately 1,400 sq. metres of space and seating for about 300 users.</p>
            <div className="about-feature-grid">
              <div><b>5,657</b><span>UG &amp; PG books</span></div>
              <div><b>63</b><span>Current periodicals</span></div>
              <div><b>300</b><span>Seating capacity</span></div>
            </div>
            <h3>Collections and services</h3>
            <div className="about-department-list">
              {[["National journals","15"],["International journals","48"],["Back volumes","544"],["NTRMEDNET","Online journals"],["DELNET","Resource sharing"],["Theses","171"],["CDs","258"],["Computers","50"]].map(([name, value]) => <span key={name}><b>{value}</b> · {name}</span>)}
            </div>
            <h3>Library vision</h3>
            <p>Providing high-quality services that meet and exceed the expectations of a diverse user community, while selecting, acquiring, organizing, preserving and providing access to library materials and resources.</p>
            <h3>Library mission</h3>
            <p>Providing a student-centred learning environment that delivers information services when and where users require them and promoting reflective and critical thinking through information literacy.</p>
            <div className="about-document-preview"><iframe title="Narayana Dental College library services" src={libraryUrl}/><ExternalLink href={libraryUrl} className="btn primary">Open library PDF <b>↗</b></ExternalLink></div>
          </>}
          {slug === "internship.php" && <>
            <span className="about-content-kicker">Clinical Training</span><h2>Internship</h2>
            <p>View the official internship posting schedule and clinical training allocations.</p>
            <div className="about-document-preview"><iframe title="Internship posting schedule" src={internshipUrl}/><ExternalLink href={internshipUrl} className="btn primary">Open internship posting <b>↗</b></ExternalLink></div>
          </>}
          {slug === "academic-calendar.php" && <>
            <span className="about-content-kicker">Academic Schedule</span><h2>Academic Calendar 2027</h2>
            <div className="about-document-preview"><iframe title="Academic Calendar 2027" src={calendarUrl}/><ExternalLink href={calendarUrl} className="btn primary">Open academic calendar <b>↗</b></ExternalLink></div>
          </>}
          {slug === "syllabus.php" && <>
            <span className="about-content-kicker">Curriculum</span><h2>Syllabus</h2>
            <p>Official syllabus resources are maintained by the institution and Dr. NTR University of Health Sciences.</p>
            <div className="about-link-card"><b>Official syllabus page</b><ExternalLink href={`${BASE}/syllabus.php`} className="btn primary">Open official page <b>↗</b></ExternalLink></div>
          </>}
          {slug === "exam-results.php" && <>
            <span className="about-content-kicker">Examinations</span><h2>Exam Results</h2>
            <p>University examination schedules and results are published through the official institutional and university portals.</p>
            <div className="about-link-card"><b>Official exam results</b><ExternalLink href={`${BASE}/exam-results.php`} className="btn primary">Open official page <b>↗</b></ExternalLink></div>
          </>}
          {slug === "academic-ug.php" && <>
            <span className="about-content-kicker">Teaching Schedules</span><h2>UG Academic Resources</h2>
            <p>Official undergraduate teaching schedules published by the college.</p>
            <div className="about-document-links">
              {[["II BDS — April 2022","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/teaching/II%20BDS-APRIL,2022.pdf"],["III BDS — April 2022","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/teaching/III%20BDS%20-%20APRIL.pdf"],["IV BDS — April 2022","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/teaching/IV%20BDS%20APRIL,2022.pdf"]].map(([name,url]) => <ExternalLink href={url} key={name}><span>{name}</span><b>Open PDF ↗</b></ExternalLink>)}
            </div>
          </>}
          {slug === "academic-pg.php" && <>
            <span className="about-content-kicker">PG Academic Resources</span><h2>PG Exam Notifications</h2>
            <p>Official postgraduate examination notifications published by the college.</p>
            <div className="about-link-card"><b>UHS MDS Exam Notification — July 2021</b><ExternalLink href="https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/UHS-MDS-EXAM-NOTIFICATION-JUL-2021.pdf" className="btn primary">Open PDF <b>↗</b></ExternalLink></div>
          </>}
          {slug === "studentsadmitted.php" && <>
            <span className="about-content-kicker">Admission Records</span><h2>Year-wise Students Admitted</h2>
            <p>Official year-wise UG and PG admission lists are available on the college website.</p>
            <div className="about-document-links">
              {[["UG Admissions 2026–27","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/UG/UG-2026-27.pdf"],["PG Admissions 2026–27","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/MDS-%202026-27.pdf"],["UG Admissions 2025–26","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/UG/UG-2025-2026.pdf"],["PG Admissions 2025–26","https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/PG/PG-2025-2026.pdf"]].map(([name, url]) => <ExternalLink href={url} key={name}><span>{name}</span><b>View PDF ↗</b></ExternalLink>)}
            </div>
          </>}
          {slug === "admission-policy.php" && <>
            <span className="about-content-kicker">Admission Guidance</span><h2>Admission Policy</h2>
            <p>Admission counselling and seat allotment are conducted through the official Dr. NTR University of Health Sciences portal.</p>
            <div className="about-link-card"><b>Dr. NTR UHS Admissions</b><ExternalLink href={admissionPolicyUrl} className="btn primary">Open admission portal <b>↗</b></ExternalLink></div>
          </>}
          {slug === "prospectus.php" && <>
            <span className="about-content-kicker">Admissions</span><h2>Prospectus</h2>
            <p>Access the official college prospectus and current admission information.</p>
            <div className="about-link-card"><b>Official prospectus page</b><ExternalLink href={prospectusUrl} className="btn primary">Open prospectus <b>↗</b></ExternalLink></div>
          </>}
          {slug === "undergraduate.php" && <>
            <span className="about-content-kicker">UG Program</span><h2>BDS</h2>
            <div className="about-feature-grid">
              <div><b>4 + 1</b><span>Years including internship</span></div>
              <div><b>100</b><span>Annual intake</span></div>
              <div><b>Bi.P.C</b><span>Intermediate eligibility</span></div>
            </div>
            <p>Eligibility requires passing Intermediate (Bi.P.C.) and qualifying the common entrance test as per Dental Council of India norms. The campus provides a strong academic and clinical learning environment with access to medical, hospital, library, sports, hostel and cafeteria facilities.</p>
            <h3>Intended learning outcomes</h3>
            <div className="about-department-list">
              {["Recognize scientific principles for high-standard oral healthcare","Integrate basic, biomedical, technical and clinical sciences","Apply knowledge to common clinical situations","Interpret clinical, radiographic and laboratory findings","Communicate treatment options with patients","Follow dental professional rules and regulations","Practice evidence-based dentistry","Develop lifelong learning and dental research interest"].map(item => <span key={item}>{item}</span>)}
            </div>
          </>}
          {slug === "postgraduate.php" && <>
            <span className="about-content-kicker">PG Programs</span><h2>MDS Specialties</h2>
            <p>Each MDS program is a three-year course for BDS-qualified candidates. Intake details published by the college are listed below.</p>
            <div className="about-document-links">
              {[["Oral Medicine & Radiology","6"],["Oral & Maxillofacial Surgery","5"],["Prosthodontics and Crown & Bridge","6"],["Conservative Dentistry & Endodontics","5"],["Pediatric Dentistry","5"],["Periodontology","5"],["Orthodontics & Dentofacial Orthopedics","5"],["Oral & Maxillofacial Pathology and Oral Microbiology","3"],["Public Health Dentistry","3"]].map(([name, seats]) => <div className="about-document-link-row" key={name}><span>{name}</span><b>{seats} seats</b></div>)}
            </div>
            <h3>Intended learning outcomes</h3>
            <div className="about-department-list">
              {["Apply basic sciences to specialty practice","Diagnose patients and interpret essential investigations","Practice evidence-based dentistry","Undertake ethical audit and research","Develop specialty clinical competence","Communicate treatment options and respect patient rights","Work collaboratively and lead professional teams","Apply ethical principles and human values"].map(item => <span key={item}>{item}</span>)}
            </div>
          </>}
          {isAcademic && !["academic-cell.php","library.php","internship.php","academic-calendar.php","syllabus.php","exam-results.php","academic-ug.php","academic-pg.php"].includes(slug) && <>
            <span className="about-content-kicker">Academics</span><h2>{title}</h2>
            <p>{description}</p>
            <div className="about-link-card"><b>Official institutional resource</b><ExternalLink href={`${BASE}/${slug}`} className="btn primary">Open official page <b>↗</b></ExternalLink></div>
          </>}
          {isAdmission && !["admission-policy.php","studentsadmitted.php","prospectus.php","undergraduate.php","postgraduate.php"].includes(slug) && <>
            <span className="about-content-kicker">Admissions</span><h2>{title}</h2>
            <p>{description}</p>
            <div className="about-link-card"><b>Official admission resource</b><ExternalLink href={`${BASE}/${slug}`} className="btn primary">Open official page <b>↗</b></ExternalLink></div>
          </>}
          {isResearch && <>
            <span className="about-content-kicker">Research</span><h2>{title}</h2>
            <p>{description}</p>
            {slug === "research-terminology.php" && <div className="about-document-preview"><iframe title="List of research projects" src="https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/List_of_Projects.pdf"/><ExternalLink href="https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/List_of_Projects.pdf" className="btn primary">Open projects PDF <b>↗</b></ExternalLink></div>}
            {slug === "bio-ethics-and-research-ethics.php" && <div className="about-document-preview"><iframe title="Research policy" src="https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/NDCH%20Research%20policy.pdf"/><ExternalLink href="https://webassets-gcp.narayanagroup.com/narayana-dental/pdf/NDCH%20Research%20policy.pdf" className="btn primary">Open research policy <b>↗</b></ExternalLink></div>}
            {["patents.php","icmr.php","ugsrs.php","top-researchers.php"].includes(slug) && <div className="about-link-card"><b>Official research resource</b><ExternalLink href={slug === "top-researchers.php" ? "https://narayanadentalcollege.irins.org/" : slug === "icmr.php" ? "https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/ICMR.pdf" : slug === "ugsrs.php" ? "https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/DR%20NTR%20UHS%20-UGSRS%20SELECTED%20STUDENTS%20FROM%202021-2026.pdf" : "https://storage.googleapis.com/narayana-sites-assets/narayana-dental/pdf/PATENTS-ALL.pdf"} className="btn primary">Open official resource <b>↗</b></ExternalLink></div>}
          </>}
          {isQuality && <>
            <span className="about-content-kicker">IQAC and Quality Assurance</span><h2>{title}</h2>
            <p>{description}</p>
            <div className="about-link-card"><b>Official quality assurance resource</b><ExternalLink href={slug === "iqac.php" ? `${BASE}/iqac.php` : `${BASE}/${slug}`} className="btn primary">Open official page <b>↗</b></ExternalLink></div>
          </>}
          {isCampus && !["library.php"].includes(slug) && <>
            <span className="about-content-kicker">{section}</span><h2>{title}</h2>
            <p>{description}</p>
            {slug === "gallery.php" && <CampusGallery />}
            {slug === "events.php" && <CampusEventsArchive />}
            {slug === "hostels.php" && <>
              <p>Narayana Medical Institutions provides separate hostels for boys and girls within the hospital campus. The hostels comprise well-ventilated, spacious rooms and dormitories with toilet facilities and a hygienic living environment.</p>
              <div className="about-feature-grid">
                <div><b>Separate</b><span>Boys’ and girls’ hostels</span></div>
                <div><b>Gymnasium</b><span>Fitness and recreation</span></div>
                <div><b>Dining</b><span>Quality kitchen and mess facilities</span></div>
              </div>
              <p>Reading halls, recreation facilities and quality dining support a comfortable residential experience.</p>
            </>}
            {slug === "campus.php" && <>
              <h3>Narayana Dental College Campus</h3>
              <p>The lush green campus includes Narayana Medical College and a general hospital for dental students, two nursing institutions, physiotherapy and paramedical facilities. The campus has library, sports and games facilities, staff residences and hostel accommodation for boys and girls.</p>
              <h3>Campus facilities</h3>
              <div className="about-department-list">
                {["Medical college and general hospital","Library and digital resources","Sports and games","Boys’ and girls’ hostels","Staff quarters","Central cafeteria","Nursing and allied health facilities"].map(name => <span key={name}>{name}</span>)}
              </div>
              <h3>Nellore</h3>
              <p>Nellore is in south-east Andhra Pradesh, about 165 km north of Chennai, 240 km south of Vijayawada and 120 km east of Tirupati. It is connected by road and rail to major cities and is served by Tirupati domestic airport and Chennai international airport.</p>
            </>}
            {slug === "student-center.php" && <p>Student-centre resources provide access to institutional support, student information and campus services.</p>}
            <div className="about-link-card"><b>Official institutional resource</b><ExternalLink href={`${BASE}/${slug}`} className="btn primary">Open official page <b>↗</b></ExternalLink></div>
          </>}
        </article>
      </div>
    </main>
  </>;
}

const departmentOfficialOverview = {
  "OMR.php": "The Department of Oral Medicine and Radiology provides diagnosis and medical management of oral and maxillofacial diseases, radiographic interpretation and screening for oral cancer.",
  "OMS.php": "The Department of Oral and Maxillofacial Surgery provides comprehensive care for dentoalveolar conditions, facial trauma, jaw cysts and tumors, odontogenic infections and reconstructive surgery.",
  "P.php": "The Department of Periodontics provides non-surgical and surgical periodontal care, regenerative and mucogingival procedures, periodontal implant care and aesthetic periodontal treatment.",
  "PHD.php": "The Department of Public Health Dentistry provides preventive, promotive and accessible oral healthcare through satellite clinics, mobile dental services, community camps and school programmes.",
  "PCB.php": "The Department of Prosthodontics and Crown & Bridge provides fixed and removable prosthodontic rehabilitation, implant prosthetics and maxillofacial prosthetics.",
  "ODO.php": "The Department of Orthodontics provides individualized orthodontic diagnosis and treatment for children, adolescents and adults.",
  "PPD.php": "The Department of Pediatric and Preventive Dentistry provides child-friendly preventive and restorative care and special healthcare-needs dentistry.",
  "OPM.php": "Established in 2006, the Department of Oral and Maxillofacial Pathology and Oral Microbiology provides histopathological and cytological diagnostics and postgraduate training.",
  "department-of-conservative-dentistry-and-endodonotisc.php": "Conservative Dentistry and Endodontics provides restorative and endodontic academic and clinical activities."
};

function GenericPage() {
  const location = useLocation();
  const slug = location.pathname.replace(/^\//,"");
  const moduleSections = {
    Academics: ["academic-cell.php","academic-ug.php","academic-pg.php","CDE.php","committee.php","library.php","syllabus.php","internship.php","exam-results.php","academic-calendar.php"],
    Admissions: ["admission-policy.php","studentsadmitted.php","undergraduate.php","postgraduate.php","fee-refund-policy.php","scholarships.php","prospectus.php","mds-admissions-2020-21.php","admission14-15.php","admission15-16.php","admission16-17.php","admission17-18.php"],
    Campus: ["campus.php","hostels.php","library.php","student-center.php","events.php","gallery.php","alumni.php","announcements.php"],
    Research: ["research-terminology.php","publications.php","bio-ethics-and-research-ethics.php","patents.php","top-researchers.php","icmr.php","ugsrs.php"],
    Quality: ["iqac.php","naac.php","aishe.php","aqar.php","institutional-distinctiveness.php","sss.php"]
  };
  const institutionalSection = Object.entries(moduleSections).find(([, routes]) => routes.includes(slug))?.[0];
  const dept = departments.find(([,route])=>route===slug);
  const known = pageCopy[slug];
  const title = dept?.[0] || known?.[0] || slug.replace(/[-.]/g," ").replace(/php/g,"").trim();
  const section = dept ? "Department" : known?.[1] || "Institution";
  const description = dept
    ? (departmentOfficialOverview[slug] || `Clinical, academic and community information for the Department of ${dept[0]}.`)
    : known?.[2] || "Official information and institutional resources.";
  const pageArtwork = dept
    ? { src: dept[3], alt: dept[4], label: dept[5] }
    : slug === "SPORTS-MEET-2025.php"
      ? { src: `${LOCAL_IMAGES}/sports-meet-2025.jpg`, alt: "Narayana Dental College students at the 2025 inter-college sports meet.", label: "Institutional event" }
      : moduleArtwork[section];
  const liveUrl = `${BASE}/${slug}`;
  const isFaq = slug === "faq.php";
  const isContact = slug === "contactus.php";
  const isAboutPage = aboutNav.some(([, route]) => route === slug);
  if (isAboutPage) return <AboutPage slug={slug} title={title} description={description}/>;
  if (institutionalSection) return <InstitutionalModulePage slug={slug} title={title} description={description} section={institutionalSection}/>;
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
  const [compact, setCompact] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setCompact(query.matches);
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

          <details className="footer-disclosure" open={!compact}>
            <summary><h4 className="footer-section-title">Contact Information</h4></summary>
            <div className="footer-disclosure-panel">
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
          </details>
        </div>

        <div className="premium-footer-location">
          <details className="footer-disclosure footer-map-disclosure" open={!compact}>
            <summary><h4 className="footer-section-title">Find Our Location</h4></summary>
            <div className="footer-disclosure-panel">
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
          </details>
        </div>

        <div className="premium-footer-institutions">
          <details className="footer-disclosure footer-institutions-disclosure" open={!compact}>
            <summary><h4 className="footer-section-title">Other Institutions</h4></summary>
            <div className="footer-disclosure-panel">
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
          </details>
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
const interiorRouteGroups = {
  about: aboutNav.map(([, route]) => route),
  departments: departments.map(([, route]) => route),
  academics: ["academic-cell.php","academic-ug.php","academic-pg.php","CDE.php","committee.php","library.php","syllabus.php","internship.php","exam-results.php","academic-calendar.php"],
  admissions: ["admission-policy.php","studentsadmitted.php","undergraduate.php","postgraduate.php","fee-refund-policy.php","scholarships.php","prospectus.php"],
  research: ["research-terminology.php","publications.php","bio-ethics-and-research-ethics.php","patents.php","top-researchers.php","icmr.php","ugsrs.php"],
  campus: ["campus.php","hostels.php","student-center.php","events.php","gallery.php","alumni.php","announcements.php"],
  quality: ["iqac.php","naac.php","aishe.php","aqar.php","institutional-distinctiveness.php","sss.php"]
};
function InnerPageRoute() {
  const location = useLocation();
  const pageRef = useRef(null);
  const slug = location.pathname.replace(/^\//, "");
  const moduleName = Object.entries(interiorRouteGroups).find(([, routes]) => routes.includes(slug))?.[0] || "support";

  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -44px 0px", threshold: 0.06 });
    root.querySelectorAll(".page-hero-copy, .page-hero-artwork, .about-sidebar, .about-main-content > *, .main-content, .side-panel, .faq-item, .contact-details, .contact-form").forEach((target, index) => {
      target.classList.add("interior-reveal");
      target.style.setProperty("--interior-reveal-delay", `${Math.min(index % 5, 4) * 55}ms`);
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  return <div ref={pageRef} className={`inner-site inner-site--${moduleName}`} data-route={slug}><GenericPage/></div>;
}
function App() {
  return <BrowserRouter><ScrollTop/><a className="skip-link" href="#main-content">Skip to main content</a><Header/><Routes><Route path="/" element={<Home/>}/><Route path="*" element={<InnerPageRoute/>}/></Routes><Footer/></BrowserRouter>;
}

createRoot(document.getElementById("root")).render(<App />);
