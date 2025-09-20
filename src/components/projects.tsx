"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import Image from 'next/image';
import { useState } from "react";

export default function Projects() {
  const [activeProject, setActiveProject] = useState("All")
  const projects = [
    {
      id: 1,
      title: "MemeAI Chatbot",
      description:
        "Developed a Meme Chatbot using GPT5 and deployed it with Flask and ReactJS for an interactive web-based interface.",
      image: "/assets/chatbot.png",
      technologies: ["Python", "ReactJS", "Flask"],
      githubUrl: "https://github.com/dhiarbz/Chatbot-Jokes",
      liveUrl: "#",
      category: "Machine Learning",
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
      category: "Machine Learning",
    },
    {
      id: 3,
      title: "KriptoCalc",
      description: "KriptoCalc is an all-in-one crypto calculator featuring a currency converter, a profit/loss calculator, a position size calculator, and a DCA calculator to support your crypto trading strategy.",
      image: "/assets/kripto.png",
      technologies: ["NextJS", "Tailwind CSS"],
      githubUrl: "https://github.com/dhiarbz/kripto-calc",
      liveUrl: "https://kripto-calc-24o4z05gp-111202214675-8344s-projects.vercel.app/",
      category: "Web",
    },
    {
      id: 4,
      title: "Website ITC 2024",
      description:
        "A Fullstack web application for the IT Competition event at Universitas Dian Nuswantoro, built with HTML, CSS, and JavaScript.",
      image: "/assets/itc.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubUrl: "#",
      liveUrl: "https://itc.hmtiudinus.org/",
      category: "Web"
    },
  ]

  const categories = ["All", "Machine Learning", "Web"]
  const filteredProjects = 
    activeProject === "All" ? projects : projects.filter((project) =>
    project.category === activeProject)

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
            <h2 className="text-4xl font-bold text-lime-700">My Projects</h2>
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
            <Button
              key ={category}
              onClick={() => setActiveProject(category)}
              variant= {activeProject === category ? "default" : "outline"}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeProject === category
                ? "bg-lime-600 text-white hover:bg-lime-700 shadow-lg"
                : "border-lime-600 text-lime-700 hover-bg-lime-50 bg-transparent"
              }`}
              >
              {category}
            </Button>
            ))}
          </div>
        </div>

        <div className="space-y-20">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              {/* Project Image */}
              <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <Card className="bg-transparent border-gray-700 overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={1200}
                        height={600}
                        className="object-cover group-hover:scale-105 transition-transform duration-500 "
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
