/*
 * Ana sayfa hareketi: GSAP + ScrollTrigger + Lenis.
 * Yalnızca "hb-anim" sınıfı varsa (JS açık ve hareket azaltılmamış) çalışır; aksi halde sayfa statik ve tam görünür kalır.
 */
const root = document.documentElement;

async function init() {
  if (!root.classList.contains("hb-anim")) return;

  const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("lenis"),
  ]);
  gsap.registerPlugin(ScrollTrigger);

  const q = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
  const nav = document.querySelector<HTMLElement>(".nav");

  // ---- Yumuşak kaydırma (dokunmatikte yerel kaydırma kalır)
  const lenis = new Lenis({ anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // Mobil menü açılınca (body.no-scroll) kaydırmayı durdur
  new MutationObserver(() => (document.body.classList.contains("no-scroll") ? lenis.stop() : lenis.start())).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });

  // ---- Hero açılışı: çizim kendini çizer, fotoğraf renge döner, başlık maskeden çıkar
  const img = document.querySelector<HTMLElement>(".hb-hero-img");
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  tl.to(".hb-bp-grid .d", { strokeDashoffset: 0, duration: 1.4, stagger: 0.035 }, 0)
    .to(".hb-bp-draw .d:not(.w):not(.h)", { strokeDashoffset: 0, duration: 1.8, stagger: 0.06 }, 0.25)
    .to(".hb-bp-draw .w, .hb-bp-draw .h", { strokeDashoffset: 0, duration: 1.1, stagger: 0.03 }, 1.1)
    .to(".hb-bp-fade", { opacity: 1, duration: 0.9 }, 1.5)
    .fromTo(img, { filter: "grayscale(1) brightness(0.4) contrast(1.15)" }, { filter: "grayscale(0) brightness(1) contrast(1)", duration: 2, ease: "power2.out" }, 1.4)
    .fromTo("[data-hb-line]", { yPercent: 115, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.2, stagger: 0.14, ease: "power4.out" }, 0.8)
    .fromTo("[data-hb]", { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" }, 1.3)
    .to(".hb-bp", { opacity: 0.55, duration: 1.2 }, 2.6);
  window.__hbReady = true;

  // Hero kaydırma: görsel yavaş iner, içerik hafif solar
  gsap.to("[data-hb-media]", {
    yPercent: 14,
    scale: 1.08,
    ease: "none",
    scrollTrigger: { trigger: ".hb-hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hb-bp", {
    yPercent: -8,
    ease: "none",
    scrollTrigger: { trigger: ".hb-hero", start: "top top", end: "bottom top", scrub: true },
  });

  // ---- Başlıklar: maskeden yukarı kayarak
  q(".hb-h2 .hb-mask > span").forEach((el) =>
    gsap.from(el, {
      yPercent: 105,
      duration: 1.1,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    }),
  );

  // ---- Sayılar: görününce sayılır, metin zaten HTML'de
  q("[data-count]").forEach((el) => {
    const to = Number(el.dataset.count);
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(o, {
          v: to,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("tr-TR")),
          onComplete: () => (el.textContent = to.toLocaleString("tr-TR")),
        }),
    });
  });

  // ---- Satırlar, zaman çizgisi, yazılar
  q(".hb-row").forEach((el) =>
    gsap.from(el, { autoAlpha: 0, y: 40, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
  );
  q(".hb-tl li").forEach((el, i) =>
    gsap.from(el, { autoAlpha: 0, y: 40, duration: 0.9, delay: i * 0.12, ease: "power3.out", scrollTrigger: { trigger: ".hb-tl", start: "top 82%", once: true } }),
  );
  gsap.fromTo(".hb-tl", { "--line": 0 }, { "--line": 1, ease: "none", scrollTrigger: { trigger: ".hb-tl", start: "top 80%", end: "bottom 70%", scrub: true } });
  q(".hb-blog .post").forEach((el) =>
    gsap.from(el, { autoAlpha: 0, y: 30, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }),
  );
  gsap.from(".cta-inner", { autoAlpha: 0, y: 40, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".cta-band", start: "top 80%", once: true } });

  // ---- Proje galerisi
  const mm = gsap.matchMedia();
  const work = document.querySelector<HTMLElement>(".hb-work")!;
  const pin = document.querySelector<HTMLElement>(".hb-work-pin")!;
  const track = document.querySelector<HTMLElement>(".hb-track")!;
  const bar = document.querySelector<HTMLElement>(".hb-prog i")!;
  const cards = q(".hb-proj");

  mm.add("(min-width: 900px)", () => {
    work.classList.add("is-pinned");
    const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const move = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: () => "+=" + dist(),
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (st) => gsap.set(bar, { scaleX: st.progress }),
      },
    });
    cards.forEach((card, i) => {
      const media = card.querySelector<HTMLElement>(".hb-proj-media")!;
      const pic = media.querySelector<HTMLElement>("img, .placeholder");
      if (i > 0)
        gsap.from(media, {
          clipPath: "inset(0 0 0 100%)",
          duration: 1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: card, containerAnimation: move, start: "left 92%", once: true },
        });
      if (pic)
        gsap.fromTo(pic, { xPercent: -7 }, {
          xPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "right left", scrub: true },
        });
    });
    return () => work.classList.remove("is-pinned");
  });

  mm.add("(max-width: 899px)", () => {
    cards.forEach((card) => {
      const media = card.querySelector<HTMLElement>(".hb-proj-media")!;
      gsap.from(media, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: { trigger: card, start: "top 88%", once: true },
      });
    });
  });

  // ---- Başlık çubuğu: hero üstünde saydam, kaydırınca opak (stil CSS'te, sınıf Header betiğinde)
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 8);

  addEventListener("load", () => ScrollTrigger.refresh());
}

declare global {
  interface Window {
    __hbReady?: boolean;
  }
}

init().catch(() => root.classList.remove("hb-anim"));
