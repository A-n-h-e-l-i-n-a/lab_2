import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

function App() {
  const skills = ['HTML', 'Git', 'Основи мережевої безпеки'];

  return (
    <div>
      <Header
        name="Демура Ангеліна Дмитрівна"
        position="Студентка 2 курсу, спеціальність «Кібербезпека»"
      />
      <main>
        <About />
        <Experience />
        <Education />
        <Skills list={skills} />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;