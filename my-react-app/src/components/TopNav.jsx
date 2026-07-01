import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const nav = [
  { to: '/', label: 'Dashboard' },
  { to: '/ai-assistant', label: 'AI Assistant' },
  { to: '/code-editor', label: 'Editor' },
  { to: '/ai-reviewer', label: 'Reviewer' },
  { to: '/roadmaps', label: 'Roadmaps' },
  { to: '/skills', label: 'Skills' },
  { to: '/challenges', label: 'Challenges' },
  { to: '/project-ideas', label: 'Project Ideas' },
  { to: '/resume-builder', label: 'Resume' },
  { to: '/portfolio-generator', label: 'Portfolio' },
];

export default function TopNav({ theme, onToggleTheme, role }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="h-10 w-10 rounded-2xl bg-gradient-to-br from-fuchsia-500/80 to-indigo-500/80 shadow-[0_0_30px_rgba(192,132,252,0.35)] border border-white/10"
              />
              <div className="absolute inset-0 flex items-center justify-center text-lg">📖</div>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white/90">CodeVerse AI</div>
              <div className="text-xs text-white/55">Student • {role}</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2 overflow-x-auto">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} label={item.label} />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/85 hover:bg-white/10 transition"
            >
              Theme: {theme === 'dark' ? 'Dark' : 'Light'}
            </button>

            <Link
              to="/admin"
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/85 hover:bg-white/10 transition"
            >
              Admin
            </Link>
          </div>
        </div>

        <div className="md:hidden pb-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            {nav.slice(0, 6).map((item) => (
              <NavLink key={item.to} to={item.to} label={item.label} compact />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, label, compact }) {
  return (
    <Link
      to={to}
      className={
        compact
          ? 'whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/85 hover:bg-white/10 transition'
          : 'whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/85 hover:bg-white/10 transition'
      }
    >
      {label}
    </Link>
  );
}

