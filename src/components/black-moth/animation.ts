/**
 * BLACK MOTH — METAMORPHOSIS V4
 * Duración 2.9 s. Sin aleteo, sin partículas, sin sessionStorage.
 * Se reproduce una vez por carga completa del documento (incluidos refresh).
 * Mantiene centrado el isotipo en el primer fotograma.
 */
export type BlackMothOptions = { onComplete?: () => void };

export function startBlackMothPreloader(
  root: HTMLDivElement,
  { onComplete }: BlackMothOptions = {},
): () => void {
  const svg = root.querySelector<SVGSVGElement>("#bm-composition");
  const icon = svg?.querySelector<SVGGElement>("#bm-icon-shift");
  const symbol = svg?.querySelector<SVGGElement>("#bm-symbol");
  const left = svg?.querySelector<SVGGElement>("#bm-left-wing");
  const right = svg?.querySelector<SVGGElement>("#bm-right-wing");
  const body = svg?.querySelector<SVGPathElement>("#bm-body");
  const antennaLeft = svg?.querySelector<SVGGElement>("#bm-ant-left");
  const antennaRight = svg?.querySelector<SVGGElement>("#bm-ant-right");
  const word = svg?.querySelector<SVGGElement>(".bm-wordmark");
  const letters = Array.from(word?.querySelectorAll<SVGGElement>(".bm-glyph") ?? []);
  const ambient = root.querySelector<HTMLDivElement>(".bm-ambient");
  const flare = root.querySelector<HTMLDivElement>(".bm-flare");

  if (!svg || !icon || !symbol || !left || !right || !body ||
      !antennaLeft || !antennaRight || !word || !letters.length ||
      !ambient || !flare) {
    throw new Error("Faltan elementos SVG de Black Moth.");
  }

  const DURATION = 2.90;
  const RUST = [135, 60, 34];
  const OLIVE = [65, 73, 54];
  const BONE = [221, 216, 202];
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  const smooth = (p: number) => { const v = clamp(p); return v * v * (3 - 2 * v); };
  const easeOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
  const phase = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
  const mix = (a: number[], b: number[], k: number) =>
    a.map((v, i) => Math.round(lerp(v, b[i], k)));
  const rgb = (v: number[]) => `rgb(${v.join(",")})`;

  let raf = 0;
  let cancelled = false;
  let finished = false;
  let startTime = 0;

  function release() {
    if (finished || cancelled) return;
    finished = true;
    window.cancelAnimationFrame(raf);
    root.style.opacity = "0";
    root.style.visibility = "hidden";
    root.style.pointerEvents = "none";
    root.setAttribute("aria-hidden", "true");
    document.documentElement.classList.add("bm-intro-done");
    window.dispatchEvent(new CustomEvent("blackmoth:ready"));
    onComplete?.();
  }

  function render(seconds: number) {
    const t = Math.min(DURATION, Math.max(0, seconds));

    // 01 / FORMA: el isotipo aparece ya CENTRADO, sin traslaciones ni aleteo.
    const reveal = easeOut(phase(t, 0.05, 0.45));
    symbol!.style.opacity = String(reveal);

    // 02 / METAMORFOSIS: transiciones cromáticas cuidadas, con ligero barrido
    // entre alas y cuerpo; la geometría del SVG permanece intacta.
    const currentColor = (delay: number) => {
      const olive = smooth(phase(t, 0.66 + delay, 0.99 + delay));
      const bone = smooth(phase(t, 1.04 + delay, 1.36 + delay));
      return mix(mix(RUST, OLIVE, olive), BONE, bone);
    };
    left!.style.color = rgb(currentColor(0));
    antennaLeft!.style.color = left!.style.color;
    body!.style.color = rgb(currentColor(0.045));
    symbol!.style.color = body!.style.color;
    right!.style.color = rgb(currentColor(0.09));
    antennaRight!.style.color = right!.style.color;

    // 03 / REVELACIÓN: el símbolo viaja DEL CENTRO a su posición definitiva;
    // la palabra original en curvas aparece sin saltos ni efectos bruscos.
    const compose = smooth(phase(t, 1.44, 1.99));
    const x = lerp(223, 0, compose);
    const y = lerp(2, 0, compose);
    const scale = lerp(1.41, 1, compose);
    icon!.setAttribute(
      "transform",
      `translate(${x.toFixed(3)} ${y.toFixed(3)}) translate(114 95) scale(${scale.toFixed(4)}) translate(-114 -95)`,
    );
    // Aparece sutilmente el wordmark entre 1.60 y 2.13 s.
    word!.style.opacity = String(smooth(phase(t, 1.60, 1.98)));
    letters.forEach((letter, index) => {
      const k = easeOut(phase(t, 1.60 + index * 0.026, 1.95 + index * 0.017));
      letter.style.opacity = String(k);
      letter.style.transform = `translateY(${((1 - k) * 5).toFixed(2)}px)`;
    });

    // Luz ambiental mínima, sin efectos llamativos.
    const light = Math.sin(Math.PI * smooth(phase(t, 0.30, 1.53)));
    ambient!.style.opacity = String(Math.max(0, light) * 0.28);
    flare!.style.opacity = String(
      0.10 * Math.max(0, 1 - Math.abs(t - 1.04) / 0.27),
    );

    // 04 / SALIDA: el overlay COMPLETO se desvanece por transparencia.
    const fade = smooth(phase(t, 2.34, DURATION));
    root.style.opacity = String(1 - fade);
    if (t >= DURATION) release();
  }

  // Preferencias de accesibilidad: omitir animación si el usuario así lo pide.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    release();
    return () => { cancelled = true; };
  }

  const tick = (now: number) => {
    if (cancelled || finished) return;
    try {
      render((now - startTime) / 1000);
      if (!finished) raf = window.requestAnimationFrame(tick);
    } catch (error) {
      console.error("[Black Moth] Fallo durante la animación:", error);
      release();
    }
  };

  // Pinta el primer frame ANTES de la primera solicitud de animationFrame:
  // evita el destello del icono en su posición original.
  render(0);
  startTime = performance.now();
  raf = window.requestAnimationFrame(tick);

  return () => {
    cancelled = true;
    window.cancelAnimationFrame(raf);
  };
}
