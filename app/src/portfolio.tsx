import { Intro, Curtain, CURTAIN_FADE_MS } from "./components/Intro";
import { Lockup } from "./components/Lockup";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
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
    icon: ScanFace,
    demo: true,
    sheets: photos([3, 6, 7, 21], ["Street style", "Solar", "Copper", "Neon"]),
  },
  {
    name: "Предметная съёмка",
    title: "Objects",
    icon: Box,
    demo: true,
    sheets: photos([12, 10, 15, 13], ["Уход", "Парфюм", "Аксессуары", "Обувь"]),
  },
  {
    name: "Видео",
    title: "SHERIPOV",
    icon: Play,
    video: base + "brand-motion/SHERIPOV-motion-with-sound.mp4",
    sheets: [
      { image: base + "lookbook/motion.jpg", title: "Анимация логотипа" },
    ],
  },
  {
    name: "Дизайн",
    title: "Beauty Lab",
    icon: PanelsTopLeft,
    sheets: ["main", "catalog", "service", "contacts"].map((file, i) => ({
      image: base + "content/work/beautylab-" + (i + 1) + "-" + file + ".webp",
      title: ["Главная", "Каталог", "Услуга", "Контакты"][i],
      code: number(i),
    })),
  },
];
export function Portfolio() {
  const [stage, setStage] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? "live" : "intro"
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
  const info = p.video
    ? "Видео · 00:05"
    : p.demo
      ? "04 фото · Демо / Unsplash"
      : "04 макета · UI/UX";
  const shift = (d: number) =>
    select((i) => (i + d + projects.length) % projects.length);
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
          {projects.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => {
                if (i === index)
                  document.querySelector<HTMLButtonElement>(".jacket")?.click();
                else {
                  select(i);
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
        <article aria-label={p.name}>
          <Folder
            key={index}
            height="100%"
            title={p.title}
            line={"FILE " + number(index)}
            subtitle={info}
            sheets={p.sheets}
            video={!!p.video}
            openLabel={p.video ? "Смотреть" : "Открыть"}
            closeLabel="Закрыть папку"
            tint="#c3ff45"
            background="transparent"
            onOpenChange={setOpen}
            onView={setView}
          />
          {opened && (
            <div className="caption">
              {p.title} · {info}
            </div>
          )}
          {!opened && (
            <div className="controls">
              <button aria-label="Предыдущая папка" onClick={() => shift(-1)}>
                <ArrowLeft />
              </button>
              <span aria-live="polite">
                {number(index)} <b>/ 04</b>
              </span>
              <button aria-label="Следующая папка" onClick={() => shift(1)}>
                <ArrowRight />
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
