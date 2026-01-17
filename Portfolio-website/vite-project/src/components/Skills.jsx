const skills = [
  "HTML", "CSS", "JavaScript",
  "React", "Node.js", "Express",
  "MongoDB", "MySQL",
  "PHP", "Tailwind CSS",
  "Git & GitHub"
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#020617]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <h2 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-8 sm:mb-12">
          Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {skills.map(skill => (
            <div
              key={skill}
              className="glass rounded-xl p-3 sm:p-4 text-center text-sm sm:text-base hover:border-cyan-400 hover:scale-105 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
