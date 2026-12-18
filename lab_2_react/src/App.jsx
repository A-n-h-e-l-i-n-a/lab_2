import { useEffect, useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Contacts from './components/Contacts'
import Reviews from './components/Reviews'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  const skills = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Git та GitHub', 'Python', 'MySQL']

  // ЛР4: стан теми ('light' або 'dark')
  const [theme, setTheme] = useState('light')

  // Автоматичне перемикання за часом при першому завантаженні
  useEffect(() => {
    const hours = new Date().getHours()
    setTheme(hours >= 7 && hours < 21 ? 'light' : 'dark')
  }, [])

  // Ручне перемикання кнопкою
  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors">
        <Header
          name="Ангеліна Демура"
          position="Студентка кафедри захисту інформації"
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main className="max-w-5xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-2">
          <About />
          <Experience />
          <Education />
          <Skills skills={skills} />
          <Contacts />
          <Reviews />
        </main>
        <Footer />
        <ContactForm />
      </div>
    </div>
  )
}

export default App
