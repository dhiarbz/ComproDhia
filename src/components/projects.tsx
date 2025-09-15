"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Mental Health Chatbot",
      description:
        "Developed a Mental Health Chatbot using TensorFlow Keras and deployed it with Streamlit for an interactive web-based interface.",
      image: "/assets/chatbot.jpeg",
      technologies: ["Python", "TensorFlow", "Streamlit"],
      githubUrl: "https://github.com/dhiarbz/chatbot-mental-health",
      liveUrl: "https://chatbot-mental-health-cjhxhjcudvhnpcueqb3en9.streamlit.app",
    },
    {
      id: 2,
      title: "Resepio",
      description:
        "Developed a web-based food recipe recommendation system that suggests recipes based on available ingredients. The system leverages TF-IDF and Cosine Similarity algorithms.",
      image: "/assets/resepio.png",
      technologies: ["Python", "Flask"],
      githubUrl: "https://github.com/dhiarbz/Rekomendasi-Resep",
      liveUrl: "https://github.com/dhiarbz/Rekomendasi-Resep",
    },
    {
      id: 3,
      title: "KriptoCalc",
      description:
        "A fully responsive e-commerce website clone built with modern web technologies. Features include product showcase, responsive design, and modern UI/UX.",
      image: "/assets/image.png",
      technologies: ["HTML", "CSS", "Tailwind CSS"],
      githubUrl: "https://github.com/dhiarbz/kripto-calc",
      liveUrl: "#",
    },
    {
      id: 4,
      title: "Chabot Jokes",
      description:
        "A Food Delivery AI Startup's fully responsive website, built using HTML5, CSS3, and JavaScript with modern design principles.",
      image: "/food-delivery-website-with-modern-design.jpg",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/prakash-naikwadi/omnifood-start-up-html-css-js",
      liveUrl: "https://omnifood-ai-startup.netlify.app/",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
            <h2 className="text-4xl font-bold text-lime-700">My Projects</h2>
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
          </div>
        </div>

        <div className="space-y-20">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              {/* Project Image */}
              <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <Card className="bg-transparent border-gray-700 overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 "
                      />
                      <div className="absolute inset-0 bg-lime-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Project Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                <div>
                  <h3 className="text-3xl font-bold text-lime-700 mb-4">
                    {String(project.id).padStart(2, "0")}. {project.title}
                  </h3>
                  <Card className="bg-transparent border-gray-700">
                    <CardContent className="p-6">
                      <p className="text-gray-600 leading-relaxed">{project.description}</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm font-mono text-lime-400 bg-lime-500/10 rounded-full border border-lime-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-lime-500 text-lime-400 hover:bg-lime-500/10 bg-transparent"
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-lime-500 text-lime-400 hover:bg-lime-500/10 bg-transparent"
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
