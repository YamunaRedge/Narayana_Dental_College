import React, { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, Sparkles, useGLTF, useProgress } from "@react-three/drei";
import { AdditiveBlending, MeshPhysicalMaterial } from "three";
import { motion } from "framer-motion";

const LOCAL_IMAGES = "/images/institutional";
const DENTAL_MODEL = "/models/narayana-dental-anatomy.glb";
const TOOTH_SCAN_PREVIEW = `${LOCAL_IMAGES}/human-molar-scan-preview.jpg`;

function anatomyPart(name) {
  const value = name.toLowerCase();
  if (value.includes("enamel")) return "enamel";
  if (value.includes("dentin")) return "dentin";
  if (value.includes("pulp")) return "pulp";
  if (value.includes("root")) return "root";
  if (value.includes("brace")) return "braces";
  if (value.includes("implant")) return "implant";
  if (value.includes("jaw") || value.includes("mandible") || value.includes("archtooth")) return "jaw";
  return "";
}

function isVisibleModelPart(name, mode, view, focus) {
  const value = name.toLowerCase();
  const isEnamel = value.includes("enamel");
  const isDentin = value.includes("dentin");
  const isPulp = value.includes("pulp");
  const isRoot = value.includes("root");
  const isJaw = value.includes("jaw") || value.includes("mandible") || value.includes("archtooth");
  const isImplant = value.includes("implant");
  const isBrace = value.includes("brace");
  const exterior = isEnamel || (isRoot && !value.includes("dentinroot"));

  if (mode === "department") {
    if (focus === "radiology") return isEnamel || isDentin || isPulp || isRoot;
    if (focus === "jaw") return isJaw;
    if (focus === "community") return value.includes("archtooth") || value === "jawgingiva";
    if (focus === "orthodontics") return exterior || isBrace;
    if (focus === "implant") return exterior || isImplant || value.includes("bridge");
    if (focus === "periodontal") return exterior || isRoot || value.includes("jawgingiva");
    if (focus === "endo") return isDentin || isPulp || (isRoot && value.includes("dentinroot"));
    if (focus === "pathology") return isEnamel || isDentin || isPulp || (isRoot && value.includes("dentinroot"));
    return exterior;
  }
  if (mode === "hero") return exterior;
  if (view === "cross-section") {
    return value === "enamelback" || value === "dentinback" || isPulp || value.includes("dentinroot");
  }
  return exterior;
}

function ToothScanFallback() {
  return <img className="dental-canvas-fallback tooth-fallback" src={TOOTH_SCAN_PREVIEW} alt="Static preview of a scanned human deciduous molar; the interactive viewer is unavailable." />;
}

function DentalModel({ mode = "hero", view = "external", focus = "enamel", selected = "", animate = false, onSelect }) {
  const { scene } = useGLTF(DENTAL_MODEL);
  const modelRef = useRef();
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse(object => {
      if (!object.isMesh) return;
      const material = object.material.clone();
      if (material.isMeshStandardMaterial && /enamel|root/i.test(object.name)) {
        const polished = new MeshPhysicalMaterial({
          color: material.color,
          metalness: material.metalness,
          roughness: material.roughness,
          map: material.map,
          side: material.side,
          emissive: material.emissive,
          emissiveIntensity: material.emissiveIntensity
        });
        polished.name = material.name;
        polished.roughness = Math.max(polished.roughness, /enamel/i.test(object.name) ? 0.3 : 0.42);
        polished.clearcoat = /enamel/i.test(object.name) ? 0.18 : 0.06;
        polished.clearcoatRoughness = 0.32;
        polished.specularIntensity = 0.42;
        polished.envMapIntensity = 0.66;
        material.dispose();
        object.material = polished;
      } else {
        object.material = material;
      }
      if (object.material.userData.originalColor === undefined) object.material.userData.originalColor = object.material.color.getHex();
      object.castShadow = true;
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    return () => model.traverse(object => {
      if (object.isMesh) object.material.dispose();
    });
  }, [model]);

  useLayoutEffect(() => {
    model.traverse(object => {
      if (!object.isMesh) return;
      const part = anatomyPart(object.name);
      object.visible = isVisibleModelPart(object.name, mode, view, focus);
      const material = object.material;
      material.color.setHex(material.userData.originalColor);
      if (material.emissive) {
        material.emissive.set(part === selected ? "#4eb8ff" : "#000000");
        material.emissiveIntensity = part === selected ? 0.24 : 0;
      }
      if (mode === "department" && focus === "radiology") {
        material.color.set("#9bcce4");
        if (material.emissive) {
          material.emissive.set("#1a4c73");
          material.emissiveIntensity = 0.12;
        }
      } else if (mode === "department" && focus === "pathology" && part === "pulp") {
        material.color.set("#d98285");
        if (material.emissive) {
          material.emissive.set("#722d3b");
          material.emissiveIntensity = 0.12;
        }
      } else if (mode === "department" && focus === "pediatric" && part === "enamel") {
        material.color.set("#fff5df");
      }
    });
  }, [focus, mode, model, selected, view]);

  useFrame((state, delta) => {
    if (!animate || !modelRef.current) return;
    const targetX = -state.pointer.y * 0.1;
    const targetZ = state.pointer.x * 0.06;
    modelRef.current.rotation.y += delta * 0.2;
    modelRef.current.rotation.x += (targetX - modelRef.current.rotation.x) * 0.04;
    modelRef.current.rotation.z += (targetZ - modelRef.current.rotation.z) * 0.04;
  });

  return <group ref={modelRef} position={[0, 0.04, 0]} onClick={event => {
    const part = anatomyPart(event.object.name);
    if (part && onSelect) {
      event.stopPropagation();
      onSelect(part);
    }
  }} scale={mode === "department" && focus === "pediatric" ? 0.82 : 1}><primitive object={model} dispose={null}/></group>;
}

function HologramEffects({ mobile, reducedMotion }) {
  const firstRing = useRef();
  const secondRing = useRef();
  const scanPlane = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (firstRing.current) firstRing.current.rotation.y += delta * 0.1;
    if (secondRing.current) secondRing.current.rotation.y -= delta * 0.075;
    if (scanPlane.current) scanPlane.current.position.y = -1.48 + ((state.clock.elapsedTime * 0.32) % 2.5);
  });

  return <>
    <mesh ref={scanPlane} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.48, 0]}>
      <planeGeometry args={[1.45, 1.45]}/>
      <meshBasicMaterial color="#54e7ff" transparent opacity={0.025} depthWrite={false} blending={AdditiveBlending} toneMapped={false}/>
    </mesh>
    <group ref={firstRing} position={[0, 0.08, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.02, 0.004, 6, 112]}/>
        <meshBasicMaterial color="#9bdcf1" transparent opacity={0.24} depthWrite={false} blending={AdditiveBlending} toneMapped={false}/>
      </mesh>
      {!mobile && <mesh rotation={[0.72, 0.42, 0.16]}>
        <torusGeometry args={[1.18, 0.003, 6, 112]}/>
        <meshBasicMaterial color="#8acbe9" transparent opacity={0.15} depthWrite={false} blending={AdditiveBlending} toneMapped={false}/>
      </mesh>}
    </group>
    <group ref={secondRing} rotation={[0.62, 0.2, 0.35]}>
      <mesh>
        <torusGeometry args={[1.34, 0.003, 6, 112]}/>
        <meshBasicMaterial color="#8acbe9" transparent opacity={0.12} depthWrite={false} blending={AdditiveBlending} toneMapped={false}/>
      </mesh>
    </group>
  </>;
}

class DentalRenderBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error("Dental 3D viewer failed to render.", error); }
  render() {
    if (this.state.failed) return <ToothScanFallback/>;
    return this.props.children;
  }
}

function DentalLoadingStatus() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return <div className="viewer-loading" role="status">Preparing anatomical model… {Math.round(progress)}%</div>;
}

export function DentalCanvas({ className = "", mode = "hero", view = "external", focus = "enamel", selected = "", animate = false, onSelect, controlsRef, zoom = false, autoRotate = false }) {
  const [mobile, setMobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 700px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreferences = () => {
      setMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };
    mobileQuery.addEventListener?.("change", updatePreferences);
    motionQuery.addEventListener?.("change", updatePreferences);
    return () => {
      mobileQuery.removeEventListener?.("change", updatePreferences);
      motionQuery.removeEventListener?.("change", updatePreferences);
    };
  }, []);
  const pixelRatio = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
  return <DentalRenderBoundary><div className={`dental-viewer ${className}`}><Canvas
    className="dental-canvas"
    dpr={pixelRatio}
    camera={{ position: [2.4, 2.1, 4.7], fov: 36, near: 0.1, far: 40 }}
    gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    shadows={!mobile && mode === "hero" ? "basic" : false}
    fallback={<ToothScanFallback/>}
  >
    {mode !== "department" && <Environment resolution={64} frames={1}>
      <Lightformer intensity={1.3} position={[0, 4, 2]} scale={[3.2, 2, 1]}/>
      <Lightformer intensity={0.75} color="#a8e4ff" position={[-4, 1, 1]} scale={[1.3, 2.4, 1]}/>
      <Lightformer intensity={0.65} color="#fff0d9" position={[3, 1, -3]} scale={[1.6, 2.2, 1]}/>
    </Environment>}
    <hemisphereLight args={["#f3fbff", "#163354", 0.78]}/>
    <ambientLight intensity={0.36}/>
    <directionalLight position={[3, 5, 4]} intensity={1.35} color="#fffaf2" castShadow={!mobile && mode === "hero"}/>
    <pointLight position={[-3, 1, 3]} intensity={0.78} color="#9bdcff"/>
    <pointLight position={[2, -2, -3]} intensity={0.72} color="#f0d7b6"/>
    <Suspense fallback={null}>
      <DentalModel mode={mode} view={view} focus={focus} selected={selected} animate={animate && !reducedMotion} onSelect={onSelect}/>
      {mode !== "department" && <HologramEffects mobile={mobile} reducedMotion={reducedMotion}/>}
      {animate && !reducedMotion && <Sparkles count={mobile ? 5 : 14} size={1.4} speed={0.16} opacity={0.34} scale={[3.5, 2.6, 2.6]} color="#c6edff"/>}
      {!mobile && mode === "hero" && <mesh position={[0, -1.47, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3, 3]}/>
        <shadowMaterial transparent opacity={0.16}/>
      </mesh>}
      <OrbitControls ref={controlsRef} enablePan={false} enableZoom={zoom} minDistance={2.5} maxDistance={7} autoRotate={autoRotate} autoRotateSpeed={0.55} minPolarAngle={0.35} maxPolarAngle={Math.PI - 0.35}/>
    </Suspense>
  </Canvas><DentalLoadingStatus/></div></DentalRenderBoundary>;
}

const tourStops = [
  { title: "Molar model", description: "Rotate the locally generated educational model and explore its outer anatomy. It is not a clinical scan.", type: "model" },
  { title: "Cross-section", description: "Reveal the internal dentin, pulp chamber and root canals.", type: "cross-section" },
  { title: "Narayana campus", description: "An institutional campus photograph, not a 360° panorama.", type: "campus", image: `${LOCAL_IMAGES}/campus-hero.jpg`, alt: "Narayana Dental College campus building" },
  { title: "Clinical learning", description: "An institutional clinical-care photograph, not a 360° panorama.", type: "clinic", image: `${LOCAL_IMAGES}/clinical-care.jpg`, alt: "Dental clinical treatment at Narayana Dental College" }
];

const anatomyInfo = {
  enamel: ["Enamel", "The hard outer covering that protects the visible part of a tooth."],
  dentin: ["Dentin", "The mineralized layer beneath enamel that surrounds the pulp."],
  pulp: ["Pulp", "The soft inner tissue containing nerves and blood vessels."],
  root: ["Root", "The structures that anchor a tooth below the gum line."]
};

export function DentalTourModal({ onClose }) {
  const [stop, setStop] = useState(0);
  const [view, setView] = useState("external");
  const [selected, setSelected] = useState("enamel");
  const [autoRotate, setAutoRotate] = useState(false);
  const controlsRef = useRef(null);
  const current = tourStops[stop];
  const choosePart = useCallback(part => {
    setSelected(part);
    setView(part === "enamel" ? "external" : "cross-section");
    setStop(part === "enamel" ? 0 : 1);
  }, []);
  const navigateTo = useCallback(index => {
    const nextStop = (index + tourStops.length) % tourStops.length;
    setStop(nextStop);
    if (tourStops[nextStop].type === "cross-section") {
      setView("cross-section");
      setSelected("dentin");
    } else if (tourStops[nextStop].type === "model") {
      setView("external");
      setSelected("enamel");
    }
  }, []);
  const step = direction => navigateTo(stop + direction);

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") navigateTo(stop + 1);
      if (event.key === "ArrowLeft") navigateTo(stop - 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigateTo, onClose, stop]);

  return <motion.div className="anatomy-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}>
    <motion.section className="anatomy-modal dental-tour" role="dialog" aria-modal="true" aria-labelledby="anatomy-title" initial={{ y: 22, scale: 0.98 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.28 }} onClick={event => event.stopPropagation()}>
      <button className="anatomy-close" onClick={onClose} aria-label="Close interactive tour">×</button>
      <span className="eyebrow">Interactive 3D experience</span>
      <h2 id="anatomy-title">Explore dental anatomy</h2>
      <p className="tour-intro">Drag to rotate, use the wheel or pinch to zoom, and select a structure to learn more. This educational model is not a clinical scan.</p>
      <div className="tour-tabs" role="tablist" aria-label="Tour stops">{tourStops.map((item, index)=><button key={item.title} role="tab" aria-selected={stop===index} className={stop===index?"active":""} onClick={()=>navigateTo(index)}>{String(index+1).padStart(2,"0")} <span>{item.title}</span></button>)}</div>
      <div className={`tour-stage ${current.image?"photo-stop":""}`}>
        {current.type==="model" || current.type==="cross-section"
          ? <DentalCanvas className="tour-model-canvas" mode="anatomy" view={view} selected={selected} onSelect={choosePart} controlsRef={controlsRef} zoom autoRotate={autoRotate}/>
          : <><img src={current.image} alt={current.alt} loading="lazy"/><span className="photo-disclaimer">Institutional photograph · not a 360° view</span></>}
      </div>
      <div className="tour-detail-row">
        <div className="tour-description"><h3>{current.title}</h3><p>{current.description}</p>{(current.type==="model"||current.type==="cross-section")&&<div className="anatomy-parts" aria-label="Select an anatomical structure">{Object.keys(anatomyInfo).map(part=><button key={part} className={selected===part?"selected":""} onClick={()=>choosePart(part)}>{anatomyInfo[part][0]}</button>)}</div>}{(current.type==="model"||current.type==="cross-section")&&<p className="part-description"><b>{anatomyInfo[selected][0]}:</b> {anatomyInfo[selected][1]}</p>}</div>
        {(current.type==="model"||current.type==="cross-section")&&<div className="tour-tools"><div className="model-view-switch"><button className={view==="external"?"active":""} onClick={()=>{setView("external");setSelected("enamel")}}>External</button><button className={view==="cross-section"?"active":""} onClick={()=>{setView("cross-section");setSelected("dentin")}}>Cross-section</button></div><div className="model-actions"><button onClick={()=>controlsRef.current?.dollyIn(1.2)} aria-label="Zoom in">+</button><button onClick={()=>controlsRef.current?.dollyOut(1.2)} aria-label="Zoom out">−</button><button onClick={()=>controlsRef.current?.reset()}>Reset view</button><button className={autoRotate?"active":""} onClick={()=>setAutoRotate(!autoRotate)}>{autoRotate?"Pause rotation":"Auto rotate"}</button></div></div>}
      </div>
      <div className="tour-footer"><button className="tour-step" onClick={()=>step(-1)}>← Previous stop</button><span>{String(stop+1).padStart(2,"0")} / {String(tourStops.length).padStart(2,"0")}</span><button className="tour-step" onClick={()=>step(1)}>Next stop →</button></div>
      <p className="tour-note">Educational visualization only; not intended for diagnosis.</p>
    </motion.section>
  </motion.div>;
}

