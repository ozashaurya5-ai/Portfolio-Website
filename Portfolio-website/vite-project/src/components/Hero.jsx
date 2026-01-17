export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-4 sm:px-6 relative overflow-hidden pt-24">
      
      {/* Glow */}
      <div className="absolute 
        w-[300px] h-[300px] 
        sm:w-[400px] sm:h-[400px] 
        md:w-[500px] md:h-[500px] 
        bg-cyan-500/30 blur-[150px] rounded-full">
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold">
          Hi, I’m <span className="text-cyan-400">Shaurya Oza</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
          3rd Year Computer Science Student | Aspiring Full Stack Developer
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          <a
            href="#projects"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-cyan-400 text-black rounded-xl font-semibold hover:scale-105 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 sm:px-8 py-3 sm:py-4 glass rounded-xl hover:border-cyan-400 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}
