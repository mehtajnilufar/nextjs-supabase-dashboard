import { Home, BookOpen, BarChart3, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 p-6 hidden md:flex flex-col justify-between">
      
      <div>
        <h1 className="text-2xl font-bold text-white mb-10">
          LearnX
        </h1>

        <nav className="space-y-4">
          <button className="flex items-center gap-3 text-zinc-300 hover:text-white transition">
            <Home size={20} />
            Dashboard
          </button>

          <button className="flex items-center gap-3 text-zinc-300 hover:text-white transition">
            <BookOpen size={20} />
            Courses
          </button>

          <button className="flex items-center gap-3 text-zinc-300 hover:text-white transition">
            <BarChart3 size={20} />
            Analytics
          </button>
        </nav>
      </div>

      <button className="flex items-center gap-3 text-zinc-400 hover:text-white transition">
        <Settings size={20} />
        Settings
      </button>
    </aside>
  );
}