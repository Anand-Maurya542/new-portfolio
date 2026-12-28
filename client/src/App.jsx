import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import About from './components/About'
import Education from './components/Education'
import Hobbies from './components/Hobbies'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen w-full bg-cream text-ink">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <div className="grid grid-cols-1 divide-y-2 divide-ink border-b-2 border-ink lg:grid-cols-2 lg:divide-x-2 lg:divide-y-0">
          <About />
          <Education />
        </div>
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
