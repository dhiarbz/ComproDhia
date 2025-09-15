"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Blogs() {
  const blogs = [
    {
      title: "Scope, Scope Chain, and Lexical Environment In JavaScript",
      excerpt:
        "It provides extra security to our variables by avoiding unwanted modifications from other parts of the program. It also gives us the power...",
      image: "/javascript-code-on-dark-background-with-syntax-hig.jpg",
      url: "https://prakashnaikwadi.hashnode.dev/scope-scope-chain-and-lexical-environment-in-javascript",
      date: "Sep 2022",
    },
  ]

  return (
    <section id="blogs" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="hidden sm:block h-px flex-1 bg-emerald-500"></div>
            <h2 className="text-4xl font-bold text-white">Blogs</h2>
            <div className="hidden sm:block h-px flex-1 bg-emerald-500"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <Card
              key={index}
              className="bg-slate-800 border-slate-700 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 group overflow-hidden"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-500 text-slate-900 px-2 py-1 rounded text-sm font-medium">
                    {blog.date}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
                    {blog.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">{blog.excerpt}</p>

                  <Button
                    asChild
                    variant="ghost"
                    className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 p-0 h-auto font-medium"
                  >
                    <a
                      href={blog.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      Read more
                      <ArrowRight size={16} />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 text-lg">More blogs coming soon...</p>
        </div>
      </div>
    </section>
  )
}
