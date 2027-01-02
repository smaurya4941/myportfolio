import About from "./components/About/About"
import Certifications from "./components/Cerifications/Certifications"
import Education from "./components/Education/Education"
import Experience from "./components/Experience/Experience"
import Footer from "./components/Footer/Footer"
import Home from "./components/Home/Home"
import NavBar from "./components/NavBar/NavBar"
import Projects from "./components/Projects/Projects"
import SkillsSummary from "./components/SkillsSummary/SkillsSummary"

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-page text-text">
      <NavBar />
      <main className="mx-auto mt-4 flex w-full max-w-7xl flex-col gap-16 px-3 pb-6 sm:px-5 md:gap-24 lg:px-6">
        <Home />
        <Projects />
        <About />
        <SkillsSummary />
        <Education />
        <Experience />
        <Certifications />
        <Footer />
      </main>
    </div>
  )
}

export default App
