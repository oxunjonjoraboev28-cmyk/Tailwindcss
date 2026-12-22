import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, Home, Send } from "lucide-react";
import { problems } from "./data";

const link = ({ isActive }) =>
  `flex items-center gap-3 py-4 ${isActive ? "text-indigo-600" : "hover:text-indigo-600"}`;

export default function Sidebar() {
  const [open, setOpen] = useState(null);

  return (
    <nav className="w-full md:w-80 shrink-0 self-start rounded-xl bg-neutral-100 px-5 divide-y divide-neutral-200">
      <NavLink to="/" className={link}><Home size={20} /> Bosh sahifa</NavLink>

      {problems.map(({ id, title, icon: Icon, about }) => (
        <div key={id}>
          <button onClick={() => setOpen(open === id ? null : id)} aria-expanded={open === id}
            className="flex w-full items-center gap-3 py-4 cursor-pointer">
            <Icon size={20} /> {title}
            <ChevronDown size={20} className={`ml-auto transition ${open === id ? "rotate-180" : ""}`} />
          </button>
          {open === id && (
            <div className="pb-4 pl-8 text-sm">
              <p className="mb-2 text-neutral-500">{about}</p>
              <NavLink to={`/muammo/${id}`} className={({ isActive }) => isActive ? "text-indigo-600 font-medium" : "underline"}>
                Yechimni ko'rish
              </NavLink>
            </div>
          )}
        </div>
      ))}

      <NavLink to="/yuborish" className={link}><Send size={20} /> Muammo yozish</NavLink>
    </nav>
  );
}
