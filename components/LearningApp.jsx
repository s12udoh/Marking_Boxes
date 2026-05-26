"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Heart,
  Home,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X
} from "lucide-react";
import { lessons } from "../data/lessons";

const STORAGE_KEY = "gentle-dockerfile-progress";

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Section({ title, children, icon }) {
  return (
    <section className="animate-rise rounded-lg border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-peach text-ink dark:bg-amber-300 dark:text-slate-950">
          {icon}
        </span>
        <h2 className="text-2xl font-bold text-ink dark:text-white">{title}</h2>
      </div>
      <div className="text-xl leading-9 text-slate-700 dark:text-slate-200">{children}</div>
    </section>
  );
}

function Quiz({ lessonName, questions }) {
  const [answers, setAnswers] = useState({});

  return (
    <div className="space-y-5">
      {questions.map((item, questionIndex) => {
        const picked = answers[questionIndex];
        return (
          <div key={`${lessonName}-${item.question}`} className="rounded-lg bg-skysoft/55 p-4 dark:bg-slate-800">
            <p className="mb-3 text-xl font-bold text-ink dark:text-white">{item.question}</p>
            <div className="grid gap-3">
              {item.options.map((option, optionIndex) => {
                const isPicked = picked === optionIndex;
                const isCorrect = optionIndex === item.answer;
                const showCorrect = picked !== undefined && isCorrect;
                const showWrong = isPicked && !isCorrect;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAnswers((old) => ({ ...old, [questionIndex]: optionIndex }))}
                    className={cx(
                      "rounded-lg border-2 px-4 py-3 text-left text-lg font-semibold transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-leaf/30",
                      "bg-white text-ink dark:bg-slate-950 dark:text-white",
                      showCorrect && "border-leaf bg-emerald-50 dark:bg-emerald-950",
                      showWrong && "border-rose-400 bg-rose-50 dark:bg-rose-950",
                      !showCorrect && !showWrong && "border-transparent"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {picked !== undefined && (
              <p className="mt-3 text-lg font-bold text-ink dark:text-white">
                {picked === item.answer ? "Yes. That is right." : "Not quite. Try the kindest, simplest answer."}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Sidebar({ filteredLessons, activeName, completed, onPick, open, setOpen }) {
  return (
    <aside
      className={cx(
        "fixed inset-y-0 left-0 z-40 w-80 transform overflow-y-auto border-r border-stone-200 bg-cream p-4 transition-transform duration-300 dark:border-slate-700 dark:bg-slate-950 lg:static lg:block lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <p className="text-xl font-bold text-ink dark:text-white">Lessons</p>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="rounded-lg p-3 text-ink hover:bg-white dark:text-white dark:hover:bg-slate-800"
        >
          <X />
        </button>
      </div>
      <div className="mb-4 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
        <div className="flex items-center gap-2 text-lg font-bold text-ink dark:text-white">
          <BookOpen size={22} />
          Dockerfile Words
        </div>
        <p className="mt-2 text-base leading-7 text-slate-600 dark:text-slate-300">Pick one word. Learn slowly. You can do this.</p>
      </div>
      <nav className="grid gap-2">
        {filteredLessons.map((lesson) => {
          const done = completed.includes(lesson.name);
          const active = activeName === lesson.name;
          return (
            <button
              key={lesson.name}
              type="button"
              onClick={() => {
                onPick(lesson.name);
                setOpen(false);
              }}
              className={cx(
                "flex items-center justify-between rounded-lg px-4 py-3 text-left text-lg font-bold transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-leaf/30",
                active ? "bg-leaf text-white shadow-soft" : "bg-white text-ink hover:bg-skysoft dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              )}
            >
              <span>{lesson.name}</span>
              {done ? <CheckCircle2 size={22} /> : <Circle size={20} />}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default function HomePage() {
  const [started, setStarted] = useState(false);
  const [activeName, setActiveName] = useState("FROM");
  const [query, setQuery] = useState("");
  const [completed, setCompleted] = useState([]);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCompleted(parsed.completed || []);
        setActiveName(parsed.activeName || "FROM");
        setStarted(Boolean(parsed.started));
        setDark(Boolean(parsed.dark));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ completed, activeName, started, dark }));
  }, [completed, activeName, started, dark]);

  const activeIndex = lessons.findIndex((lesson) => lesson.name === activeName);
  const activeLesson = lessons[activeIndex] || lessons[0];
  const progress = Math.round((completed.length / lessons.length) * 100);

  const filteredLessons = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return lessons;
    return lessons.filter((lesson) => `${lesson.name} ${lesson.plainName}`.toLowerCase().includes(text));
  }, [query]);

  function markComplete() {
    setCompleted((old) => (old.includes(activeLesson.name) ? old : [...old, activeLesson.name]));
  }

  function move(direction) {
    const nextIndex = (activeIndex + direction + lessons.length) % lessons.length;
    setActiveName(lessons[nextIndex].name);
    setStarted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!started) {
    return (
      <main className="min-h-screen bg-cream text-ink dark:bg-slate-950 dark:text-white">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-5 py-10">
          <div className="mb-8 flex justify-end">
            <button
              type="button"
              aria-label="Change light or dark mode"
              onClick={() => setDark((value) => !value)}
              className="rounded-lg bg-white p-4 text-ink shadow-sm dark:bg-slate-900 dark:text-white"
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="animate-rise">
              <div className="mb-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-lg font-bold shadow-sm dark:bg-slate-900">
                <Heart className="text-rose-500" />
                Gentle learning space
              </div>
              <h1 className="text-5xl font-black leading-tight md:text-6xl">Learn Dockerfile words slowly and kindly.</h1>
              <p className="mt-6 max-w-2xl text-2xl leading-10 text-slate-700 dark:text-slate-200">
                This app teaches one small word at a time. You do not need experience. You do not need to be fast. We will use simple examples from everyday life.
              </p>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="mt-8 inline-flex items-center gap-3 rounded-lg bg-leaf px-8 py-5 text-2xl font-black text-white shadow-soft transition hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-leaf/30"
              >
                Start Learning
                <ArrowRight />
              </button>
            </section>
            <section className="animate-floaty rounded-lg border border-stone-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-lg bg-peach text-ink dark:bg-amber-300">
                <Sparkles size={42} />
              </div>
              <h2 className="text-3xl font-black">What you will do</h2>
              <div className="mt-5 grid gap-4 text-2xl leading-9 text-slate-700 dark:text-slate-200">
                <p>Read a short meaning.</p>
                <p>See a real life example.</p>
                <p>Look at tiny code.</p>
                <p>Answer easy questions.</p>
              </div>
            </section>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream text-ink dark:bg-slate-950 dark:text-white">
      {menuOpen && <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setMenuOpen(false)} />}
      <div className="lg:flex">
        <Sidebar
          filteredLessons={filteredLessons}
          activeName={activeLesson.name}
          completed={completed}
          onPick={setActiveName}
          open={menuOpen}
          setOpen={setMenuOpen}
        />
        <div className="min-h-screen flex-1">
          <header className="sticky top-0 z-20 border-b border-stone-200 bg-cream/95 px-4 py-3 backdrop-blur dark:border-slate-700 dark:bg-slate-950/95">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3">
              <button
                type="button"
                aria-label="Open lesson menu"
                onClick={() => setMenuOpen(true)}
                className="rounded-lg bg-white p-3 shadow-sm dark:bg-slate-900 lg:hidden"
              >
                <Menu />
              </button>
              <button
                type="button"
                onClick={() => setStarted(false)}
                className="rounded-lg bg-white p-3 shadow-sm dark:bg-slate-900"
                aria-label="Go home"
              >
                <Home />
              </button>
              <label className="relative min-w-0 flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={22} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search a word"
                  className="w-full rounded-lg border-2 border-transparent bg-white py-4 pl-12 pr-4 text-xl font-semibold text-ink shadow-sm outline-none focus:border-leaf dark:bg-slate-900 dark:text-white"
                />
              </label>
              <button
                type="button"
                aria-label="Change light or dark mode"
                onClick={() => setDark((value) => !value)}
                className="rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900"
              >
                {dark ? <Sun /> : <Moon />}
              </button>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-4 py-6">
            <div className="mb-6 rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xl font-black">Your progress</p>
                <p className="text-xl font-black text-leaf dark:text-emerald-300">{progress}% complete</p>
              </div>
              <div className="h-4 overflow-hidden rounded-full bg-stone-200 dark:bg-slate-700">
                <div className="h-full rounded-full bg-leaf transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <article className="space-y-5">
              <section className="rounded-lg bg-leaf p-6 text-white shadow-soft">
                <p className="text-xl font-bold opacity-90">Lesson {activeIndex + 1} of {lessons.length}</p>
                <h1 className="mt-2 text-5xl font-black leading-tight">{activeLesson.name}</h1>
                <p className="mt-3 text-2xl font-bold">{activeLesson.plainName}</p>
              </section>

              <Section title="What It Means" icon={<BookOpen />}>
                <p>{activeLesson.meaning}</p>
              </Section>

              <Section title="Why People Use It" icon={<Sparkles />}>
                <p>{activeLesson.why}</p>
              </Section>

              <Section title="Real Life Example" icon={<Heart />}>
                <p>{activeLesson.realLife}</p>
              </Section>

              <Section title="Simple Code Example" icon={<BookOpen />}>
                <pre className="overflow-x-auto rounded-lg bg-slate-950 p-5 text-lg leading-8 text-emerald-100"><code>{activeLesson.code}</code></pre>
              </Section>

              <Section title="Step By Step" icon={<CheckCircle2 />}>
                <ol className="grid gap-3">
                  {activeLesson.breakdown.map((line, index) => (
                    <li key={line} className="flex gap-3 rounded-lg bg-stone-50 p-3 dark:bg-slate-800">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-leaf text-base font-black text-white">{index + 1}</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section title="Common Mistake" icon={<X />}>
                <p>{activeLesson.mistake}</p>
              </Section>

              <Section title="Quick Summary" icon={<CheckCircle2 />}>
                <p className="font-bold">{activeLesson.summary}</p>
              </Section>

              <Section title="Quiz" icon={<Search />}>
                <Quiz lessonName={activeLesson.name} questions={activeLesson.quiz} />
              </Section>

              <section className="rounded-lg bg-peach p-6 text-ink shadow-sm dark:bg-amber-300 dark:text-slate-950">
                <h2 className="text-3xl font-black">Good job.</h2>
                <p className="mt-3 text-2xl leading-9 font-semibold">You are learning step by step. Slow learning still counts.</p>
              </section>

              <div className="flex flex-col gap-3 rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className="inline-flex items-center justify-center gap-3 rounded-lg bg-skysoft px-6 py-4 text-xl font-black text-ink transition hover:-translate-y-0.5 dark:bg-slate-800 dark:text-white"
                >
                  <ArrowLeft />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={markComplete}
                  className="inline-flex items-center justify-center gap-3 rounded-lg bg-leaf px-6 py-4 text-xl font-black text-white transition hover:-translate-y-0.5"
                >
                  <CheckCircle2 />
                  Mark Complete
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className="inline-flex items-center justify-center gap-3 rounded-lg bg-skysoft px-6 py-4 text-xl font-black text-ink transition hover:-translate-y-0.5 dark:bg-slate-800 dark:text-white"
                >
                  Next
                  <ArrowRight />
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}

