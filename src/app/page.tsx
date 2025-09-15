import Header from "@/components/header"
import Hero from "@/components/hero"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
// import Blogs from "@/components/blogs"
import Contact from "@/components/contacts"

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Dhia Tawakalna",
            jobTitle: "Machine Learning Engineer",
            description:
              "Machine Learning Engineer student specializing in Python, TensorFlow, and data science projects",
            url: "https://dhia-portfolio.vercel.app",
            sameAs: [
              "https://www.linkedin.com/in/dhia-tawakalna-578270240/",
              "https://github.com/dhiarbz",
              "https://www.instagram.com/dhiarbz/",
            ],
            knowsAbout: ["Machine Learning", "Python", "TensorFlow", "Data Science", "Web Development"],
          }),
        }}
      />

      <main className="min-h-screen bg-gray-50">
        <Header />
        <Hero />
        <Skills />
        <Projects />
        {/* <Blogs /> */}
        <Contact />
      </main>
    </>
  )
}
