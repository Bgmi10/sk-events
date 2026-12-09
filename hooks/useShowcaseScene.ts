"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { SCENES, type SceneId } from "@/lib/showcase";

const FLOAT_DURATIONS = [5, 7, 6, 8, 5.5, 6.5, 9, 11, 10, 7.5, 8.5, 6];

/**
 * Soda-style scene engine for the SK Events hero:
 *  - the arch frame tilts toward the cursor (smoothed)
 *  - two parallax layers of floating objects, repelled by the pointer
 *  - gold dust rises from the bottom
 *  - switching scene: background morph, arch spin + blur with photo swap at the peak,
 *    floaters implode to the centre, swap shape, explode to new positions.
 */
export function useShowcaseScene(
  rootRef: RefObject<HTMLElement>,
  onPhotoSwap: (id: SceneId) => void,
) {
  const switching = useRef(false);
  const spin = useRef(0);
  const swapRef = useRef(onPhotoSwap);
  const runSwitch = useRef<(id: SceneId) => void>(() => {});

  useEffect(() => {
    swapRef.current = onPhotoSwap;
  }, [onPhotoSwap]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const arch = root.querySelector<HTMLElement>("[data-arch]");
    const archWrap = root.querySelector<HTMLElement>("[data-arch-wrap]");
    const glare = root.querySelector<HTMLElement>("[data-glare]");
    const layerFG = root.querySelector<HTMLElement>('[data-layer="fg"]');
    const layerBG = root.querySelector<HTMLElement>('[data-layer="bg"]');
    const dustBox = root.querySelector<HTMLElement>("[data-dust]");
    const floaters = Array.from(root.querySelectorAll<HTMLElement>("[data-float]"));
    if (!arch || !archWrap || !glare || !layerFG || !layerBG || !dustBox) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let visible = true;

    floaters.forEach((f) => {
      f.dataset.rx = "0";
      f.dataset.ry = "0";
      f.dataset.angle = String(Math.random() * 360);
      f.dataset.baseX = "0";
      f.dataset.baseY = "0";
    });

    // ---- pointer ----
    const mouse = { x: 0, y: 0, px: -9999, py: -9999 };
    const smooth = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width - 0.5;
      mouse.y = (e.clientY - r.top) / r.height - 0.5;
      mouse.px = e.clientX;
      mouse.py = e.clientY;
    };
    const onLeave = () => {
      mouse.x = 0;
      mouse.y = 0;
      mouse.px = -9999;
      mouse.py = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(root);

    // ---- scene switch ----
    runSwitch.current = (id: SceneId) => {
      if (switching.current) return;
      const scene = SCENES.find((s) => s.id === id);
      if (!scene) return;
      switching.current = true;

      gsap.to(root, {
        "--bg-inner": scene.theme.inner,
        "--bg-mid": scene.theme.mid,
        "--bg-outer": scene.theme.outer,
        duration: 1.5,
        ease: "power2.inOut",
      });

      const spinObj = { val: 0, blur: 0 };
      gsap.to(spinObj, {
        val: 360,
        blur: 14,
        duration: 0.6,
        ease: "power2.in",
        onUpdate: () => {
          spin.current = spinObj.val;
          archWrap.style.filter = `blur(${spinObj.blur}px)`;
        },
        onComplete: () => {
          swapRef.current(id); // photo changes while the arch is blurred and edge-on
          gsap.to(spinObj, {
            val: 720,
            blur: 0,
            duration: 1.5,
            ease: "back.out(0.7)",
            onUpdate: () => {
              spin.current = spinObj.val;
              archWrap.style.filter = `blur(${spinObj.blur}px)`;
            },
            onComplete: () => {
              spin.current = 0;
              archWrap.style.filter = "none";
            },
          });
        },
      });

      let done = 0;
      floaters.forEach((f, i) => {
        const layer = f.parentElement as HTMLElement;
        const cx = layer.clientWidth / 2 - f.offsetLeft - f.offsetWidth / 2;
        const cy = layer.clientHeight / 2 - f.offsetTop - f.offsetHeight / 2;
        const startAngle = parseFloat(f.dataset.angle ?? "") || 0;
        const nextX = (Math.random() - 0.5) * 220;
        const nextY = (Math.random() - 0.5) * 220;

        gsap.set(f, {
          rotation: startAngle,
          x: parseFloat(f.dataset.baseX ?? "") || 0,
          y: parseFloat(f.dataset.baseY ?? "") || 0,
        });

        gsap
          .timeline()
          .to(f, {
            x: cx,
            y: cy,
            rotation: startAngle + 45,
            scale: 0.1,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
            onComplete: () => {
              f.innerHTML = scene.shapes[i % scene.shapes.length];
            },
          })
          .to(f, { duration: 0.3 })
          .to(f, {
            x: nextX,
            y: nextY,
            rotation: startAngle + 90,
            scale: 1,
            opacity: parseFloat(f.dataset.o ?? "1"),
            duration: 0.9,
            ease: "back.out(1.5)",
            onComplete: () => {
              f.dataset.angle = String(startAngle + 90);
              f.dataset.baseX = String(nextX);
              f.dataset.baseY = String(nextY);
              f.dataset.rx = "0";
              f.dataset.ry = "0";
              done++;
              if (done === floaters.length) switching.current = false;
            },
          });
      });
    };

    // ---- main loop ----
    let raf = 0;
    const loop = () => {
      if (disposed) return;
      raf = requestAnimationFrame(loop);
      if (!visible || reduceMotion) return;

      const t = Date.now() * 0.001;
      smooth.x += (mouse.x - smooth.x) * 0.05;
      smooth.y += (mouse.y - smooth.y) * 0.05;

      arch.style.transform = `rotateY(${smooth.x * 26 + spin.current}deg) rotateX(${-smooth.y * 14}deg)`;
      glare.style.background = `radial-gradient(circle at ${50 + smooth.x * 90}% ${50 + smooth.y * 90}%, rgba(255,240,200,0.28), transparent 55%)`;

      layerFG.style.transform = `translate(${smooth.x * 60}px, ${smooth.y * 60}px)`;
      layerBG.style.transform = `translate(${smooth.x * -30}px, ${smooth.y * -30}px)`;

      if (!switching.current) {
        floaters.forEach((f, i) => {
          const r = f.getBoundingClientRect();
          const dx = mouse.px - (r.left + r.width / 2);
          const dy = mouse.py - (r.top + r.height / 2);
          const dist = Math.hypot(dx, dy);

          let tx = 0;
          let ty = 0;
          let speed = 1;
          if (dist > 0 && dist < 400) {
            const force = (400 - dist) / 400;
            tx = (dx / dist) * force * -80;
            ty = (dy / dist) * force * -80;
            speed = 1 + force * 5;
          }

          let rx = parseFloat(f.dataset.rx ?? "") || 0;
          let ry = parseFloat(f.dataset.ry ?? "") || 0;
          let angle = parseFloat(f.dataset.angle ?? "") || 0;
          const bx = parseFloat(f.dataset.baseX ?? "") || 0;
          const by = parseFloat(f.dataset.baseY ?? "") || 0;

          rx += (tx - rx) * 0.1;
          ry += (ty - ry) * 0.1;
          angle += 0.2 * speed;
          f.dataset.rx = String(rx);
          f.dataset.ry = String(ry);
          f.dataset.angle = String(angle);

          const dur = FLOAT_DURATIONS[i % FLOAT_DURATIONS.length];
          const phase = (t + i * 0.7) * ((Math.PI * 2) / dur);
          const floatY = Math.sin(phase) * 15;
          const floatA = Math.cos(phase) * 6;
          f.style.transform = `translate(${rx + bx}px, ${ry + by + floatY}px) rotate(${angle + floatA}deg)`;
        });
      }
    };
    loop();

    // ---- gold dust ----
    const timers = new Set<number>();
    const spawn = () => {
      if (!visible || reduceMotion) return;
      const d = document.createElement("span");
      d.className = "sk-dust";
      const size = Math.random() * 14 + 6;
      d.style.width = `${size}px`;
      d.style.height = `${size}px`;
      d.style.left = `${Math.random() * 100}%`;
      d.style.setProperty("--dx", `${(Math.random() - 0.5) * 60}px`);
      const dur = Math.random() * 6 + 5;
      d.style.animationDuration = `${dur}s`;
      dustBox.appendChild(d);
      const id = window.setTimeout(() => {
        d.remove();
        timers.delete(id);
      }, dur * 1000);
      timers.add(id);
    };
    const dustInterval = window.setInterval(spawn, 350);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearInterval(dustInterval);
      timers.forEach((id) => window.clearTimeout(id));
      dustBox.replaceChildren();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([root, ...floaters]);
      switching.current = false;
      runSwitch.current = () => {};
    };
  }, [rootRef]);

  /** Returns false when a switch is already running. */
  const select = useCallback((id: SceneId): boolean => {
    if (switching.current) return false;
    runSwitch.current(id);
    return true;
  }, []);

  return { select };
}
