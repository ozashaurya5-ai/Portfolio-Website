export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16">
        
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-4 sm:mb-6">
            About Me
          </h2>

          <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
            I am a 3rd year Computer Science student passionate about web
            development. I enjoy building real-world projects using modern
            technologies and continuously improving my problem-solving skills.
            Currently, I am actively seeking an internship opportunity where
            I can learn, grow, and contribute.
          </p>
        </div>

        <div className="glass rounded-2xl p-6 sm:p-8">
          <ul className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base">
            <li>🎓 Computer Science Student</li>
            <li>💻 MERN Stack Learner</li>
            <li>🚀 Actively Looking for Internship</li>
            <li>📍 India (Remote / On-site)</li>
          </ul>
        </div>

      </div>
    </section>
  )
}
