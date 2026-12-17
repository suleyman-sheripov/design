import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
} from "motion/react";
import { Intro, Curtain, CURTAIN_FADE_MS } from "./components/Intro";
import { Lockup } from "./components/Lockup";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  X,
  Play,
  PanelsTopLeft,
  Box,
  ScanFace,
} from "lucide-react";
import Folder from "./components/ui/frosted-folder-lookbook";
import "./portfolio.css";

const base = import.meta.env.BASE_URL;
const number = (i: number) => String(i + 1).padStart(2, "0");
function photos(ids: number[], titles: string[]) {
  return ids.map((id, i) => ({
    image: base + "lookbook/" + id + ".jpg",
    title: titles[i],
    code: number(i),
  }));
}
const projects = [
  {
    name: "AI-модели",
    title: "Fashion",
    description:
      "Четыре образа в разных условиях освещения. От прямого солнца на улице до цветного света в студии.",
    icon: ScanFace,
    demo: true,
    sheets: photos([3, 6, 7, 21], ["Street style", "Solar", "Copper", "Neon"]),
  },
  {
    name: "Предметная съёмка",
    title: "Objects",
    description:
      "Стекло, матовый пластик и текстиль. Подборка примеров того, как свет и фон подчёркивают фактуру предмета.",
    icon: Box,
    demo: true,
    sheets: photos([12, 10, 15, 13], ["Уход", "Парфюм", "Аксессуары", "Обувь"]),
  },
  {
    name: "Видео",
    title: "SHERIPOV",
    description:
      "Анимация моего логотипа со звуком. Монограмма SH разворачивается в фамилию, а точка завершает движение.",
    icon: Play,
    video: base + "brand-motion/SHERIPOV-motion-with-sound.mp4",
    sheets: [
      { image: base + "lookbook/motion.jpg", title: "Анимация логотипа" },
    ],
  },
  designProject(
    "Beauty Lab",
    "Сайт салона красоты. Услугу можно выбрать прямо в каталоге и перейти к записи в два клика.",
    [
      "beautylab-1-main",
      "beautylab-2-catalog",
      "beautylab-3-service",
      "beautylab-4-contacts",
    ],
    ["Главная", "Каталог", "Услуга", "Контакты"],
  ),
  designProject(
    "В. Шарангович",
    "Сайт о художнике Василе Шаранговиче. Из общей галереи зритель может перейти к отдельной картине и рассмотреть её крупнее.",
    ["vasil-1-intro", "vasil-2-home", "vasil-3-card", "vasil-4-works"],
    ["Обложка", "Главная", "Картина", "Галерея"],
  ),
  designProject(
    "Мультиварка",
    "Мобильный интерфейс мультиварки. На четырёх экранах показаны выбор режима, настройка времени и ход приготовления.",
    [
      "multivarka-1-intro",
      "multivarka-2-setup",
      "multivarka-3-process",
      "multivarka-4-settings",
    ],
    ["Старт", "Режим", "Готовка", "Настройки"],
  ),
  designProject(
    "YoToys",
    "Регистрация в YoToys. Один и тот же экран показан в макете телефона и крупным планом, чтобы можно было рассмотреть поля формы.",
    ["yotoys-1-mockup", "yotoys-2-screen"],
    ["На телефоне", "Регистрация"],
  ),
  designProject(
    "Оплата картой",
    "Мобильная форма оплаты. Два ракурса показывают расположение полей карты и кнопки подтверждения на экране телефона.",
    ["checkout-2-screen", "checkout-1-mockup"],
    ["Форма", "На телефоне"],
  ),
];
function designProject(
  title: string,
  description: string,
  files: string[],
  titles: string[],
) {
  return {
    title,
    description,
    name: "Дизайн",
    icon: PanelsTopLeft,
    video: undefined,
    demo: false,
    sheets: files.map((file, i) => ({
      image: base + "content/work/" + file + ".webp",
      title: titles[i],
      code: number(i),
    })),
  };
}
const categories = projects.filter(
  (project, i) =>
    projects.findIndex((other) => other.name === project.name) === i,
);
const flight = {
  enter: (direction: number) => ({
    y: direction * 110 + "%",
    rotate: direction * 7,
  }),
  center: { y: "0%", rotate: 0 },
  exit: (direction: number) => ({
    y: -direction * 110 + "%",
    rotate: -direction * 7,
  }),
};
function ProjectFolder({
  index,
  direction,
  setOpen,
  setView,
}: {
  index: number;
  direction: number;
  setOpen: (open: boolean) => void;
  setView: (i: number) => void;
}) {
  const p = projects[index];
  const present = useIsPresent();
  const reduced = useReducedMotion();
  return (
    <motion.div
      inert={!present}
      className={"project-folder" + (p.video ? " film" : "")}
      custom={direction}
      variants={flight}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: reduced ? 0 : 0.64, ease: [0.65, 0, 0.22, 1] }}
    >
      <Folder
        height="100%"
        title={p.title}
        line={"FILE " + number(index)}
        subtitle={projectInfo(p)}
        sheets={p.sheets}
        video={!!p.video}
        openLabel="Открыть"
        closeLabel="Закрыть папку"
        tint="#c3ff45"
        background="transparent"
        onOpenChange={setOpen}
        onView={setView}
      />
    </motion.div>
  );
}
function projectInfo(p: (typeof projects)[number]) {
  return p.video
    ? "Видео · 00:05"
    : p.demo
      ? "04 фото · Демо / Unsplash"
      : p.sheets.length === 2
        ? "02 макета · UI/UX"
        : "04 макета · UI/UX";
}
export function Portfolio() {
  const [stage, setStage] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? "live" : "intro",
  );
  const finishIntro = useCallback(() => setStage("landing"), []);
  useEffect(() => {
    if (stage !== "landing") return;
    const timer = setTimeout(() => setStage("live"), CURTAIN_FADE_MS);
    return () => clearTimeout(timer);
  }, [stage]);
  const entering = stage !== "live";
  const [index, select] = useState(0);
  const [opened, setOpen] = useState(false);
  const [view, setView] = useState<number | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const p = projects[index];
  const count = p.sheets.length;
  const [direction, setDirection] = useState(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const shift = useCallback((d: number) => {
    setDirection(Math.sign(d));
    select((i) => (i + d + projects.length) % projects.length);
  }, []);
  useEffect(() => {
    if (entering || opened || view !== null) return;
    let last = -Infinity,
      lockedUntil = 0,
      total = 0;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY))
        return;
      const overFolder =
        e.target instanceof Element && e.target.closest(".ffl-shell");
      if (
        !overFolder &&
        document.documentElement.scrollHeight > innerHeight + 2
      )
        return;
      e.preventDefault();
      const now = performance.now();
      const gap = now - last;
      last = now;
      if (
        now < lockedUntil ||
        (lockedUntil && gap < 140 && Math.abs(e.deltaY) < 24)
      )
        return;
      lockedUntil = 0;
      if (gap > 140) total = 0;
      total +=
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      if (Math.abs(total) < 30) return;
      shift(Math.sign(total));
      total = 0;
      lockedUntil = now + 650;
    }
    window.addEventListener("wheel", wheel, { passive: false });
    return () => window.removeEventListener("wheel", wheel);
  }, [entering, opened, view, shift]);
  const move = (d: number) =>
    setView((i) => (i === null ? null : (i + d + count) % count));
  useEffect(() => {
    if (view !== null) modal.current?.showModal();
  }, [view]);
  useEffect(() => {
    if (entering) return;
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || (p.video && view !== null))
        return;
      if (!opened && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
        e.preventDefault();
        shift(e.key === "ArrowUp" ? -1 : 1);
        return;
      }
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d && view !== null) move(d);
      else if (d && !opened) shift(d);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return (
    <>
      {entering && <Curtain leaving={stage === "landing"} />}
      {stage === "intro" && <Intro onDone={finishIntro} />}
      <header inert={entering}>
        <a className="brand" href={base}>
          {stage !== "intro" && <Lockup animated aria-hidden="true" />}
          Suleyman Sheripov
        </a>
        <a className="contact" href="mailto:suleyman.sheripov@icloud.com">
          Связаться <ArrowUpRight size={18} />
        </a>
      </header>
      <main inert={entering} className={opened ? "spread" : ""}>
        <section inert={opened}>
          <div className="eyebrow">
            <i /> Быстрое портфолио
          </div>
          <h1>
            AI-креатор
            <br />
            <em>и</em> дизайнер
          </h1>
          <p>
            Создаю виртуальные фотосессии, видео
            <br className="wide" /> и визуальный стиль для брендов.
          </p>
        </section>
        <nav aria-label="Направления" inert={opened}>
          {categories.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={p.name === name}
              onClick={() => {
                if (p.name === name)
                  document
                    .querySelector<HTMLButtonElement>(
                      ".project-folder:not([inert]) .jacket",
                    )
                    ?.click();
                else {
                  shift(projects.indexOf(categories[i]) - index);
                  document
                    .querySelector("article")
                    ?.scrollIntoView({ block: "nearest" });
                }
              }}
            >
              <span>{number(i)}</span>
              <Icon size={20} strokeWidth={1.6} />
              {name}
              <ArrowUpRight size={19} />
            </button>
          ))}
        </nav>
        <article
          aria-label={p.title}
          onTouchStart={(e) => {
            const point = e.touches[0];
            touch.current =
              !opened &&
              e.touches.length === 1 &&
              (e.target as Element).closest(".jacket")
                ? { x: point.clientX, y: point.clientY }
                : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (!start || opened) return;
            const end = e.changedTouches[0];
            const dy = start.y - end.clientY;
            if (
              Math.abs(dy) > 45 &&
              Math.abs(dy) > Math.abs(start.x - end.clientX)
            )
              shift(Math.sign(dy));
          }}
        >
          <AnimatePresence initial={false} custom={direction}>
            <ProjectFolder
              key={index}
              index={index}
              direction={direction}
              setOpen={setOpen}
              setView={setView}
            />
          </AnimatePresence>
          {opened && (
            <div className="caption" aria-live="polite">
              <h2>
                {p.title} <small>{projectInfo(p)}</small>
              </h2>
              <p>{p.description}</p>
            </div>
          )}
          {!opened && (
            <div className="controls">
              <button aria-label="Предыдущая папка" onClick={() => shift(-1)}>
                <ArrowUp />
              </button>
              <span aria-live="polite">
                <span className="sr-only">{p.title}</span>
                {number(index)} <b>/ {number(projects.length - 1)}</b>
              </span>
              <button aria-label="Следующая папка" onClick={() => shift(1)}>
                <ArrowDown />
              </button>
            </div>
          )}
        </article>
      </main>
      <dialog
        ref={modal}
        onClose={() => setView(null)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
        aria-label={p.title}
      >
        {view !== null && (
          <>
            <button
              className="exit"
              aria-label="Закрыть"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            {p.video ? (
              <video src={p.video} controls autoPlay playsInline />
            ) : (
              <img src={p.sheets[view].image} alt={p.sheets[view].title} />
            )}
            <div className="viewer">
              {!p.video && (
                <button aria-label="Назад" onClick={() => move(-1)}>
                  <ArrowLeft />
                </button>
              )}
              <span>
                {p.sheets[view].title} {p.demo ? "· Unsplash" : ""}
              </span>
              {!p.video && (
                <button aria-label="Вперёд" onClick={() => move(1)}>
                  <ArrowRight />
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Portfolio />);
