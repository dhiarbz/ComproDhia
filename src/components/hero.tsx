"use client"

import type React from "react"

import { Github, Linkedin, Instagram, Mail, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { TypeAnimation } from "react-type-animation"

export default function Hero() {
  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/dhia-tawakalna-578270240/", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/dhiarbz", label: "GitHub" },
    { icon: Instagram, href: "https://www.instagram.com/dhiarbz/", label: "Instagram" },
    { icon: Mail, href: "mailto:dhiariboz@gmail.com", label: "Email" },
  ]

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 bg-gradient-to-br from-gray-50 to-gray-100"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-lime-700 font-mono text-lg font-semibold">Hi, my name is</p>
              <div className="text-lg sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              <TypeAnimation
                sequence={[
                  // Same substring at the start will only be typed out once, initially
                  'Dhia Tawakalna',
                  1000, 
                ]}
                wrapper="span"
                speed={50}
                style={{ fontSize: '1em', display: 'inline-block' }}
                repeat={Infinity}
              />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-lime-700 leading-tight">
                Software Engineer.
              </h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
              I am currently a sixth-semester Informatics Engineering student at Universitas Dian Nuswantoro, where I am
              building a strong foundation in technology while actively engaging in real-world projects. I have a strong
              interest in Software Engineering.
            </p>

            <div className="bg-lime-100 border-2 border-lime-600 rounded-lg p-4 inline-block">
              <span className="text-lime-800 font-mono font-bold">Open for Work & Collaboration.</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-transparent border-2 border-lime-600 text-lime-800 hover:bg-lime-50 hover:border-lime-700 font-mono transition-all duration-200"
              >
                <a href="#skills" onClick={(e) => handleSmoothScroll(e, "#skills")}>
                  Check out My Skills!
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-gray-500 hover:text-lime-700 hover:bg-gray-100 rounded-lg transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div
                className="w-80 h-80 rounded-full p-1"
                style={{ background: `linear-gradient(135deg, #65a30d, #84cc16)` }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                  <Image
                    src="/assets/profile.png"
                    alt="Dhia Tawakalna - Machine Learning Engineer"
                    width={288}
                    height={288}
                    className="rounded-full object-cover"
                    priority
                    quality={90}
                  />
                </div>
              </div>
              <div className="animate-bounce absolute -bottom-4 -right-4 size-14 bg-lime-600 rounded-full flex items-center justify-center">
                <ArrowDown className="text-white" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
