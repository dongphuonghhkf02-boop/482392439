import { useEffect, useRef, useState } from "react";
import styles from "./frame-component24.module.css";
import { useLang } from "../../i18n";

/**
 * FrameComponent24 — "OUR PROCESS / Идеальный сервис" section (v2 redesign).
 *
 * Visual brief (per product owner):
 *   • Section MUST visually break away from the rest of the (cream/beige) site
 *     while staying within the brand palette (navy + amber).
 *   • Premium / editorial dark mood. Diagonal staircase composition.
 *   • 4 steps with big amber outline numerals, custom SVG icons and
 *     glass-morphic dark navy cards.
 *   • Copy was updated per the new product narrative:
 *       2) Аванс при прибытии на таможню (а не "плати быстро")
 *       3) Поддержка 24/7 (а не "tracking in real time" — этой фичи нет)
 *   • Animation reuses the existing global `.reveal.reveal--slide-left`
 *     pipeline gated by a single IntersectionObserver on the section root
 *     (same DX contract as v1) so the cascade is honoured without a
 *     custom-rolled timeline.
 */

/* ── inline SVG icons — custom set, intentionally NOT pins or maps ── */
const IconChoose = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 19l3-8a3 3 0 0 1 2.8-2h10.4A3 3 0 0 1 24 11l3 8" />
    <path d="M4 19h24v6a1 1 0 0 1-1 1h-2a2 2 0 0 1-2-2v-1H9v1a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z" />
    <circle cx="9" cy="22.5" r="1.4" />
    <circle cx="23" cy="22.5" r="1.4" />
    <path d="M13 14h6" />
  </svg>
);

const IconCustoms = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 27V12l10-6 10 6v15" />
    <path d="M3 27h26" />
    <path d="M11 27V17h10v10" />
    <path d="M16 6v6" />
    <path d="M14 9h4" />
    <circle cx="16" cy="21" r="1.2" />
  </svg>
);

const IconSupport = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 20v-4a10 10 0 0 1 20 0v4" />
    <rect x="4" y="20" width="6" height="8" rx="2" />
    <rect x="22" y="20" width="6" height="8" rx="2" />
    <path d="M22 26h-2a4 4 0 0 1-4-4" />
    <circle cx="16" cy="22.5" r="1.2" />
  </svg>
);

const IconKeys = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="16" r="6" />
    <path d="M17 16h11" />
    <path d="M22 16v5" />
    <path d="M26 16v3" />
    <circle cx="11" cy="16" r="1.6" fill="currentColor" stroke="none" />
  </svg>
);

const ICONS = [IconChoose, IconCustoms, IconSupport, IconKeys];

const FrameComponent24 = ({ className = "" }) => {
  const { lang } = useLang();
  const isRu = lang === "ru";

  /* One observer for the whole section (kept from v1 contract). */
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 0;
    if (rect.top < vh && rect.bottom > 0) {
      const id1 = requestAnimationFrame(() =>
        requestAnimationFrame(() => setInView(true))
      );
      return () => cancelAnimationFrame(id1);
    }

    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const T = isRu
    ? {
        eyebrow: "Наш процесс",
        rangeLabel: "01 — 04",
        title1: "Идеальный",
        title2: "сервис",
        title3: "от выбора до ключей",
        intro:
          "Прозрачный маршрут к вашему автомобилю — без авансов вслепую и без догадок. Каждый шаг вы видите изнутри, а команда сопровождает вас в реальном времени.",
        metaA: "ШАГОВ",
        metaAVal: "4",
        metaB: "ПОДДЕРЖКА",
        metaBVal: "24 / 7",
        metaC: "РИСКИ",
        metaCVal: "0",
        steps: [
          {
            tag: "01 — Выбор",
            title: "Выберите автомобиль",
            desc: "Подбираем варианты под ваш стиль, бюджет и задачи. Никакого давления — только машина, которая подходит именно вам.",
          },
          {
            tag: "02 — Оплата",
            title: "Аванс при прибытии на таможню",
            desc: "Крупный платёж вносите только когда автомобиль уже на таможне. Деньги идут в дело, а не «в воздух» — это исключает риск с вашей стороны.",
          },
          {
            tag: "03 — Связь",
            title: "Поддержка 24 / 7",
            desc: "Личный менеджер на связи в любое время. Любой вопрос — про сроки, документы, состояние авто — закрываем в считанные минуты.",
          },
          {
            tag: "04 — Финал",
            title: "Получите ключи",
            desc: "Передаём автомобиль в руки и закрываем все детали — от документов до первой заправки. Остаётся только сесть за руль.",
          },
        ],
      }
    : {
        eyebrow: "Our process",
        rangeLabel: "01 — 04",
        title1: "Perfect",
        title2: "service",
        title3: "from pick to keys",
        intro:
          "A transparent route to your car — no blind deposits, no guessing. You see every step from the inside while our team stays with you in real time.",
        metaA: "STEPS",
        metaAVal: "4",
        metaB: "SUPPORT",
        metaBVal: "24 / 7",
        metaC: "RISK",
        metaCVal: "0",
        steps: [
          {
            tag: "01 — Pick",
            title: "Choose your car",
            desc: "We curate options that match your style, budget and goals. No pressure — only the car that genuinely fits you.",
          },
          {
            tag: "02 — Payment",
            title: "Advance on customs arrival",
            desc: "You only place the large payment once the car physically reaches customs. No upfront blind deposits — zero risk on your side.",
          },
          {
            tag: "03 — Contact",
            title: "24 / 7 support",
            desc: "Your personal manager is always one tap away. Any question — timing, docs, condition — answered within minutes, day or night.",
          },
          {
            tag: "04 — Final",
            title: "Get the keys",
            desc: "We hand the car over and close every detail — paperwork to first refuel. All you have to do is enjoy the drive.",
          },
        ],
      };

  const COL_BASE = 220;
  const COL_STEP = 180;
  const INTRA = 60;
  const delay = (i, sub = 0) => COL_BASE + i * COL_STEP + sub * INTRA;

  const isVisibleClass = inView ? "is-visible" : "";

  return (
    <section
      ref={sectionRef}
      className={[styles.wrap, isVisibleClass, className].join(" ")}
      data-testid="perfect-service-section"
    >
      {/* Decorative atmosphere — diagonal beam + grain */}
      <div className={styles.atmosphere} aria-hidden="true">
        <div className={styles.beam} />
        <div className={styles.grain} />
        <div className={styles.gridLines} />
      </div>

      <div className={styles.inner}>
        {/* ── LEFT: editorial title block ── */}
        <header className={styles.left}>
          <div
            className={`${styles.eyebrow} reveal reveal--slide-left`}
            style={{ animationDelay: "60ms" }}
          >
            <span className={styles.eyebrowDash} />
            <span className={styles.eyebrowText}>{T.eyebrow}</span>
            <span className={styles.eyebrowRange}>{T.rangeLabel}</span>
          </div>

          <h2
            className={`${styles.title} reveal reveal--slide-left`}
            style={{ animationDelay: "120ms" }}
          >
            <span className={styles.titleLine}>{T.title1}</span>
            <span className={`${styles.titleLine} ${styles.titleAmber}`}>
              {T.title2}
            </span>
            <span className={styles.titleSmall}>{T.title3}</span>
          </h2>

          <p
            className={`${styles.intro} reveal reveal--slide-left`}
            style={{ animationDelay: "200ms" }}
          >
            {T.intro}
          </p>

          <div
            className={`${styles.metaRow} reveal reveal--slide-left`}
            style={{ animationDelay: "280ms" }}
          >
            <div className={styles.metaItem}>
              <span className={styles.metaVal}>{T.metaAVal}</span>
              <span className={styles.metaLabel}>{T.metaA}</span>
            </div>
            <div className={styles.metaDivider} aria-hidden="true" />
            <div className={styles.metaItem}>
              <span className={styles.metaVal}>{T.metaBVal}</span>
              <span className={styles.metaLabel}>{T.metaB}</span>
            </div>
            <div className={styles.metaDivider} aria-hidden="true" />
            <div className={styles.metaItem}>
              <span className={styles.metaVal}>{T.metaCVal}</span>
              <span className={styles.metaLabel}>{T.metaC}</span>
            </div>
          </div>
        </header>

        {/* ── RIGHT: staggered process cards ── */}
        <ol className={styles.steps}>
          {T.steps.map((step, i) => {
            const Icon = ICONS[i] || IconChoose;
            return (
              <li
                key={i}
                className={`${styles.step} ${styles[`offset${i + 1}`]} reveal reveal--slide-left`}
                style={{ animationDelay: `${delay(i)}ms` }}
                data-testid={`perfect-service-step-${i + 1}`}
              >
                <span className={styles.stepNumeral} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className={styles.stepHead}>
                  <span className={styles.stepTag}>{step.tag}</span>
                  <span className={styles.stepIconBox}>
                    <Icon className={styles.stepIcon} />
                  </span>
                </div>

                <h3
                  className={`${styles.stepTitle} reveal reveal--slide-left`}
                  style={{ animationDelay: `${delay(i, 1)}ms` }}
                >
                  {step.title}
                </h3>

                <p
                  className={`${styles.stepDesc} reveal reveal--slide-left`}
                  style={{ animationDelay: `${delay(i, 2)}ms` }}
                >
                  {step.desc}
                </p>

                <span className={styles.stepCorner} aria-hidden="true" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default FrameComponent24;
