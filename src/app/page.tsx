import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import About from '@/components/About'
import Contact from '@/components/Contact'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'

// The site is also served on caye.sh and caye.tv; point search engines at iamcaye.com.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafaf8] dark:bg-[#111111]">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
