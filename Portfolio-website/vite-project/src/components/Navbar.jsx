import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 glass">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Logo / Name */}
        <h1 className="text-xl font-bold text-cyan-400">
          Shaurya Oza
        </h1>

        {/* Desktop Menu (UNCHANGED) */}
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu (SAME LINKS, NO REMOVAL) */}
      {open && (
        <div className="md:hidden glass px-6 pb-6 space-y-4 text-sm">
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="block hover:text-cyan-400"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={() => setOpen(false)}
            className="block hover:text-cyan-400"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={() => setOpen(false)}
            className="block hover:text-cyan-400"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block hover:text-cyan-400"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  )
}
