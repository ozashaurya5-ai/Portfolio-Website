export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <h2 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-8 sm:mb-12">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">

          {/* Project 1 */}
          <div className="glass rounded-2xl p-6 sm:p-8 hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl font-semibold">
              Movie Ticket Booking Website
            </h3>
            <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
              Developed a movie ticket booking system using PHP and MySQL,
              featuring movie listings, seat selection, and booking management.
            </p>
          </div>

          {/* Project 2 */}
          <div className="glass rounded-2xl p-6 sm:p-8 hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl font-semibold">
              ToDo List Web Application
            </h3>
            <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
              Built a full-stack ToDo application using the MERN stack
              (React, Node.js, Express, MongoDB) with CRUD functionality.
            </p>
          </div>

          {/* Project 3 */}
          <div className="glass rounded-2xl p-6 sm:p-8 hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl font-semibold">
              Weather Application
            </h3>
            <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
              Created a weather application using HTML, CSS, and JavaScript
              by integrating a public weather API to display real-time data.
            </p>
          </div>

          {/* Project 4 */}
          <div className="glass rounded-2xl p-6 sm:p-8 hover:scale-105 transition">
            <h3 className="text-xl sm:text-2xl font-semibold">
              Portfolio Website
            </h3>
            <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
              Designed and developed a modern, fully responsive portfolio
              website using React and Tailwind CSS.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
