import './App.css'
import { Heading } from './components/heading.jsx'
import { Navbar } from './components/navbar.jsx'
import { StatCard } from './components/statistics.jsx'
import { AboutMe } from './components/about-me.jsx'
import { TodaysWins } from './components/todays-wins.jsx'
import { OffTheClock } from './components/off-the-clock.jsx'
import { Footer } from './components/footer.jsx'

const data = {
  name: "Davi",
  date: "Tuesday, November 24th",
}

const quotes = [
  'A LITTLE PROGRESS, EVERYDAY',
  'A space for your ideas, your goals, and the things you enjoy.',
  'Slow steps, Good things',
  'Ideas turning into little things',
  'Small steps, big possiblities.',
  'Little sparks for your next big thing.'
]

export default function App() {
  return (
    <>
      <Navbar />
      <Heading quotes={quotes} data={data} />
      <section className="stats-grid" aria-label="Dashboard statistics">
        <StatCard className="green" title='Projects' amount="03" id='01' quote='Ideas turning into little things.'/>
        <StatCard className="purple" title='Goals' amount="05" id='02' quote='Small steps, big possibilities.'/>
        <StatCard className="orange" title='Ideas saved' amount="12" id='03' quote='Little sparks for your next big thing.'/>
      </section>
      <section className="feature-grid">
        <AboutMe />
        <TodaysWins />
      </section>
      <OffTheClock />
      <Footer />
    </>
  )
}