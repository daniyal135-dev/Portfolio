import NetworkBackground from '@/components/NetworkBackground'
import RevealObserver from '@/components/RevealObserver'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'
import WorkTogether from '@/components/WorkTogether'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <NetworkBackground />
      <RevealObserver />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
        <WorkTogether />
        <Footer />
      </main>
    </>
  )
}
