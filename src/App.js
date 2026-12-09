import { useContext } from 'react'
import { ThemeContext } from './contexts/theme'
import SeasonalMessage from './components/SeasonalMessage/SeasonalMessage'
import Header from './components/Header/Header'
import About from './components/About/About'
import Experience from './components/Experience/Experience'
import Education from './components/Education/Education'
import Skills from './components/Skills/Skills'
import Interests from './components/Interests/Interests'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Background from './components/Background/Background'
import './App.css'

const App = () => {
  const [{ themeName }] = useContext(ThemeContext)

return (
  <div id='top' className={`${themeName} app`}>

    <div className='background-layer' aria-hidden='true'>
      <Background />
    </div>

    <div className='page-content'>
      <SeasonalMessage />

      <Header />

      <main>
        <About />
        <Experience />
        <Education />
        <Skills />
        <Interests />
        <Contact />
      </main>

      <ScrollToTop />
      <Footer />
    </div>

  </div>
)
}

export default App
