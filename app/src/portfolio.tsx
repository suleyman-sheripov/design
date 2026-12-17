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
function series(
  id: string,
  title: string,
  description: string,
  titles: [string, string, string, string],
  objects = false,
) {
  return {
    layout: id === "boots" ? "" : "models",
    name: objects ? ("Предметная съёмка" as const) : ("AI-модели" as const),
    icon: objects ? Box : ScanFace,
    title,
    description,
    video: undefined,
    sheets: titles.map((title, i) => ({
      image: base + "lookbook/" + id + "-" + (i + 1) + ".webp",
      title,
      code: number(i),
    })),
  };
}
function film(
  id: string,
  title: string,
  description: string,
  duration: string,
  layout = "",
  notice = "",
) {
  return {
    name: "Видео",
    icon: Play,
    title,
    description,
    duration,
    notice,
    layout,
    video: base + "lookbook/" + id + ".mp4",
    sheets: [{ image: base + "lookbook/" + id + ".webp", title }],
  };
}
const projects: (
  | ReturnType<typeof series>
  | ReturnType<typeof film>
  | ReturnType<typeof designProject>
)[] = [
  series(
    "navy",
    "Navy",
    "Тёмно-синий костюм в движении. От общего плана с мячом до крупного плана воротника и швов.",
    ["С мячом", "Подача", "Воротник", "В движении"],
  ),
  series(
    "volley",
    "KELME",
    "Три расцветки волейбольной формы KELME. В одной серии собрал игровые позы, вид со спины и крупный план фактуры ткани.",
    ["С мячом", "Разминка", "Фактура", "Спинка"],
  ),
  series(
    "boots",
    "Шиповки",
    "Детские шиповки KELME на белом фоне. Для каждой расцветки выбрал свой ракурс, чтобы показать протектор, шнуровку и профиль.",
    ["Протектор", "Пара", "Шнуровка", "Профиль"],
    true,
  ),
  series(
    "packs",
    "Рюкзаки",
    "Два цвета рюкзака Baoding Seiser. На модели виден размер рюкзака, а в открытом виде — устройство основного отделения.",
    ["На плече", "Отделение", "На спине", "В руке"],
    true,
  ),
  film(
    "court",
    "Бросок",
    "Вертикальный ролик о баскетболе. Камера следует за игроком от первого удара мяча о паркет до броска над кольцом.",
    "00:22",
    "portrait",
  ),
  film(
    "winter",
    "GoodSports",
    "Новогодний ролик для GoodSports. Грузовик с подарками едет по заснеженному городу, а на площади уже ждут Санту.",
    "00:34",
    "",
    "Делал ролик на скорую руку, поэтому в финальной версии остались шероховатости.",
  ),
  {
    duration: "00:05",
    layout: "logo-film",
    notice: "",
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
    "site",
    "Портфолио",
    "Мой сайт о графическом и интерфейсном дизайне. На первом экране оживает монограмма SH, дальше можно посмотреть проекты, изучить мой опыт и выбрать услугу.",
    "design",
    ["Главная", "Опыт", "Услуги", "Контакты"],
    "В разработке",
  ),
  designProject(
    "catalog",
    "GoodSports",
    "Главная страница каталога спортивных товаров. Из новинок, подборок обуви и списка брендов можно сразу перейти к нужной экипировке.",
    "goodsports-catalog",
    ["Главная", "Подборки", "Хиты продаж", "Категории"],
    "В разработке",
  ),
  designProject(
    "class",
    "Class Control",
    "С нуля создал приложение для гибридных уроков с помощью вайбкодинга. Учитель видит экраны класса, ведёт трансляцию и рисует на доске. Проверил подключение трёх учеников через браузер, обмен сообщениями и синхронизацию доски.",
    null,
    ["Вход", "Панель учителя", "Доска", "Ученик"],
    "Electron · WebRTC",
  ),
  designProject(
    "team",
    "GoodSports Team",
    "Сделал этот лендинг за 20 минут, чтобы показать, как быстро могу собрать сайт для бренда. Команда выбирает форму, смотрит оптовые условия и оставляет заявку на нанесение номеров и герба.",
    "goodsports-team-redesign",
    ["Главная", "Условия", "Форма", "Команды"],
    "Демо · 20 минут",
  ),
  series(
    "shell",
    "Ветровки",
    "Три цвета, один студийный свет. На крупных планах видны крой плеча и воротник, в полный рост — длина и посадка ветровки.",
    ["Профиль", "Воротник", "Чёрная модель", "Синяя модель"],
  ),
  series(
    "strength",
    "Силовая",
    "Чёрная форма в светлой студии. Боковой свет от окна подчёркивает посадку футболки в движении и в паузах между подходами.",
    ["Подъём гантели", "В полный рост", "Вид со спины", "Перерыв"],
  ),
];
function designProject(
  id: string,
  title: string,
  description: string,
  repo: string | null,
  titles: string[],
  status: string,
) {
  return {
    title,
    description,
    status,
    layout: "screens " + id,
    name: "Дизайн" as const,
    icon: PanelsTopLeft,
    video: undefined,
    url: repo
      ? "https://suleyman-sheripov.github.io/" + repo + "/"
      : "https://github.com/suleyman-sheripov/ClassControl-by-Kilus",
    linkText: repo ? "Открыть сайт" : "Код на GitHub",
    sheets: titles.map((title, i) => ({
      image: base + "lookbook/" + id + "-" + (i + 1) + ".webp",
      title,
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
      className={["project-folder", p.video && "film", p.layout]
        .filter(Boolean)
        .join(" ")}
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
        landscape={"url" in p}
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
  if ("status" in p) return p.status;
  return p.video ? "Видео · " + p.duration : "04 фото";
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
        <a className="brand" href={base + "ai/"}>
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
              {"notice" in p && p.notice && (
                <p className="notice">
                  <strong>Внимание!</strong> {p.notice}
                </p>
              )}
              <p>{p.description}</p>
              {"url" in p && (
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.linkText}
                  <ArrowUpRight size={16} />
                </a>
              )}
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
                {p.sheets[view].title}
                {"notice" in p && p.notice && (
                  <small className="notice">Внимание! {p.notice}</small>
                )}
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
