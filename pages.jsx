import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { problems } from "./data";

// localStorage'da saqlanadigan state
function useSaved(key) {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key) || "[]"));
  const save = (next) => {
    setValue(next);
    localStorage.setItem(key, JSON.stringify(next));
  };
  return [value, save];
}

export function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Qaysi muammoni hal qilamiz?</h1>
      <p className="mt-2 text-neutral-500">Mavzuni tanlang va qadamlarni birma-bir bajaring.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {problems.map(({ id, title, about, icon: Icon }) => (
          <Link key={id} to={`/muammo/${id}`} className="rounded-xl border border-neutral-200 p-5 hover:border-indigo-600">
            <Icon className="text-indigo-600" />
            <h2 className="mt-3 font-semibold">{title}</h2>
            <p className="text-sm text-neutral-500">{about}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export function ProblemPage() {
  const { id } = useParams();
  const problem = problems.find((p) => p.id === id);
  if (!problem) return <NotFound />;
  return <Checklist key={id} problem={problem} />;
}

function Checklist({ problem }) {
  const [done, setDone] = useSaved(`done-${problem.id}`);
  const toggle = (step) =>
    setDone(done.includes(step) ? done.filter((s) => s !== step) : [...done, step]);

  return (
    <>
      <h1 className="text-3xl font-bold">{problem.title}</h1>
      <p className="mt-2 text-neutral-500">{problem.about}</p>
      <p className="mt-6 font-medium text-indigo-600">{done.length} / {problem.steps.length} bajarildi</p>
      {problem.steps.map((step) => (
        <label key={step} className="flex gap-3 border-b border-neutral-200 py-3 cursor-pointer">
          <input type="checkbox" checked={done.includes(step)} onChange={() => toggle(step)} />
          <span className={done.includes(step) ? "line-through text-neutral-400" : ""}>{step}</span>
        </label>
      ))}
    </>
  );
}

export function SendPage() {
  const [list, setList] = useSaved("my-problems");
  const [text, setText] = useState("");

  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setList([{ id: Date.now(), text: text.trim() }, ...list]);
    setText("");
  };

  return (
    <>
      <h1 className="text-3xl font-bold">Muammongizni yozing</h1>
      <form onSubmit={add} className="mt-6 flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Masalan: ko'chada chiroq yo'q"
          className="flex-1 min-w-0 rounded-lg border border-neutral-300 px-4 py-2" />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white cursor-pointer">Qo'shish</button>
      </form>
      {list.map((item) => (
        <div key={item.id} className="flex justify-between gap-3 border-b border-neutral-200 py-3">
          <span>{item.text}</span>
          <button onClick={() => setList(list.filter((x) => x.id !== item.id))} className="text-red-600 cursor-pointer">O'chirish</button>
        </div>
      ))}
    </>
  );
}

export function NotFound() {
  return <h1 className="text-2xl font-bold">Sahifa topilmadi. <Link to="/" className="text-indigo-600 underline">Bosh sahifaga qaytish</Link></h1>;
}
