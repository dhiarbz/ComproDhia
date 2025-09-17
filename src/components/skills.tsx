"use client"

import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function Skills() {
  const skills = [
    { name: "Python", icon: "/assets/icons8-python.svg" },
    { name: "HTML", icon: "/assets/icons8-html-5.svg" },
    { name: "CSS", icon: "/assets/icons8-css.svg" },
    { name: "JavaScript", icon: "/assets/icons8-javascript.svg" },
    { name: "TailwindCSS", icon: "/assets/icons8-tailwindcss.svg" },
    { name: "GitHub", icon: "/assets/icons8-github.svg" },
    { name: "Laravel", icon: "/assets/laravel.svg" },
    { name: "Next", icon: "/assets/next.svg" },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
            <h2 className="text-4xl text-lime-700">Tools & Technologies</h2>
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <Card
              key={skill.name}
              className="bg-transparent border-gray-700 hover:border-lime-500/50 transition-all duration-300 hover:scale-105 group"
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <Image
                    src={skill.icon || "/placeholder.svg"}
                    alt={`${skill.name} icon`}
                    width={64}
                    height={64}
                    className="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="font-mono font-semibold text-gray-700 group-hover:text-lime-400 transition-colors">
                  {skill.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
