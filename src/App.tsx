import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { Hero } from './components/Hero'
import { TechMarquee } from './components/TechMarquee'
import { About } from './components/About'
import { Services } from './components/Services'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'

// Root App component — composes all portfolio sections into one page.
// Sections render in order: Nav -> Hero -> TechMarquee -> About -> Services
// -> Skills -> Projects -> Experience -> Education -> Contact -> Footer.
export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Shows a scroll-progress bar at the top of the page */}
      <ScrollProgress />
      {/* Sticky navigation bar with menu links and mobile toggle */}
      <Nav />
      <main className="pt-16 md:pt-20">
        {/* Hero section: intro, headline, stats, terminal card */}
        <Hero />
        {/* Marquee scrolling list of tech stack items */}
        <TechMarquee />
        {/* About section: bio, photo, highlights */}
        <About />
        {/* Services section: pipeline engineering, data modeling, quality */}
        <Services />
        {/* Skills section: tool cards with spotlight hover effect */}
        <Skills />
        {/* Projects section: case-study project cards */}
        <Projects />
        {/* Experience section: career timeline */}
        <Experience />
        {/* Education section: degrees and certifications */}
        <Education />
        {/* Contact section: CV download, LinkedIn, GitHub, email, photo */}
        <Contact />
      </main>
      {/* Footer with copyright and social links */}
      <Footer />
      {/* Back-to-top floating button */}
      <BackToTop />
    </div>
  )
}
