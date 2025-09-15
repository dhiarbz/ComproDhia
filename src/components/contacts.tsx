"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github, Instagram, Send } from "lucide-react"

export default function Contact() {
  const socialLinks = [
    {
      icon: Mail,
      href: "mailto:dhiariboz@gmail.com",
      label: "Email",
      color: "hover:text-lime-600 hover:bg-transparent",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/dhia-tawakalna-578270240/",
      label: "LinkedIn",
      color: "hover:text-lime-600 hover:bg-transparent",
    },
    {
      icon: Github,
      href: "https://github.com/dhiarbz",
      label: "GitHub",
      color: "hover:text-lime-600 hover:bg-transparent",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/dhiarbz/",
      label: "Instagram",
      color: "hover:text-lime-600 hover:bg-transparent",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
            <h2 className="text-4xl font-bold text-lime-700">Contact Me</h2>
            <div className="hidden sm:block h-px flex-1 bg-lime-500"></div>
          </div>
          <p className="text-gray-700 text-lg mt-4 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology and
            machine learning.
          </p>
        </div>

        {/* <Card className="bg-transparent border-slate-700 mb-12">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-transparent rounded-full flex items-center justify-center mx-auto">
                <Send className="text-lime-700" size={32} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-lime-600 mb-2">Let's Work Together</h3>
                <p className="text-gray-700">
                  Ready to bring your ideas to life? I'm available for freelance projects, full-time opportunities, and
                  exciting collaborations.
                </p>
              </div>

              <Button asChild size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-semibold">
                <a href="mailto:dhiariboz@gmail.com">
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </a>
              </Button>
            </div>
          </CardContent>
        </Card> */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socialLinks.map((social) => (
            <Card
              key={social.label}
              className="bg-transparent border-gray-700 hover:border-lime-700/50 transition-all duration-300 group"
            >
              <CardContent className="p-6">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex flex-col items-center space-y-3 text-gray-600 transition-all duration-200 ${social.color}`}
                >
                  <social.icon size={32} />
                  <span className="font-medium text-sm">{social.label}</span>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 pt-8 border-t border-slate-700">
          <p className="text-gray-400">© 2024 Dhia Tawakalna. Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </section>
  )
}
