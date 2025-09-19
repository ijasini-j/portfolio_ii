import { Code, Brain, Users, RefreshCw } from "lucide-react"
import { qualities } from "../../constants"

// icon lookup
const iconMap = { Code, Brain, Users, RefreshCw }

const Qualities = () => {
  return (
    <section id="qualities" className="px-6 py-20 bg-transparent">
      <h2 className="text-3xl font-bold text-center mb-12 text-[#EC1963]">
        What I Bring as a Full-Stack Developer
      </h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {qualities.map((q, index) => {
          const Icon = iconMap[q.icon]
          return (
            <div
              key={index}
              className="quality-card relative p-6 rounded-2xl shadow-lg
                        bg-white/10 backdrop-blur-xl border border-white/30
                          hover:shadow-2xl hover:scale-105 transition transform
                          overflow-hidden"

            >
              {/* Glint overlay */}
              <span className="glint-edge absolute inset-0 rounded-2xl border-2 border-transparent"></span>

              <div className="flex justify-center mb-4">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white text-center">
                {q.title}
              </h3>
              <p className="text-white text-center opacity-80">
                {q.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Qualities
