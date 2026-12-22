import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import { HomePage, ProblemPage, SendPage, NotFound } from "./pages";

export default function App() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 p-4 md:flex-row md:p-8">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/muammo/:id" element={<ProblemPage />} />
          <Route path="/yuborish" element={<SendPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
