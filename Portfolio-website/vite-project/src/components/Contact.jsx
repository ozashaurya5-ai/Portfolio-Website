import { Mail, Linkedin, Github } from "lucide-react"

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#020617] to-black"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-cyan-400 mb-4 sm:mb-6">
          Let’s Connect
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base">
          Feel free to reach out for opportunities, discussions, or project ideas.
        </p>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Email */}
          <a
            href="ozashaurya2@email.com"
            className="glass rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-3 sm:gap-4 hover:scale-105 transition"
          >
            <Mail className="text-cyan-400 w-7 h-7 sm:w-8 sm:h-8" />
            <span className="font-medium text-sm sm:text-base break-all">
              ozashaurya2@email.com
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/shaurya-oza-546abb2b9/"
            target="_blank"
            className="glass rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-3 sm:gap-4 hover:scale-105 transition"
          >
            <Linkedin className="text-cyan-400 w-7 h-7 sm:w-8 sm:h-8" />
            <span className="font-medium text-sm sm:text-base">
              LinkedIn
            </span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="glass rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-3 sm:gap-4 hover:scale-105 transition"
          >
            <Github className="text-cyan-400 w-7 h-7 sm:w-8 sm:h-8" />
            <span className="font-medium text-sm sm:text-base">
              GitHub
            </span>
          </a>

        </div>
      </div>
    </section>
  )
}
