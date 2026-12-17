import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

function App() {
  const skills = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Git та GitHub', 'Python', 'MySQL']

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans">
      <Header
        name="Ангеліна Демура"
        position="Студентка кафедри захисту інформації"
      />
      <main className="max-w-5xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-2">
        <About />
        <Experience />
        <Education />
        <Skills skills={skills} />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}

export default App
