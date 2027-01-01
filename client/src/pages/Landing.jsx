import { Link } from 'react-router-dom'
import {
  FaArrowRight,
  FaBriefcase,
  FaChartLine,
  FaCheckCircle,
  FaClipboardList,
  FaSearch,
} from 'react-icons/fa'
import Wrapper from '../assets/wrappers/LandingPage'
import { Logo } from '../components'

const previewJobs = [
  {
    id: 1,
    company: 'Northstar Labs',
    role: 'Senior Product Designer',
    meta: 'Remote · Full-time',
    status: 'Interview',
    avatar: 'NL',
    tone: 'tone-one',
  },
  {
    id: 2,
    company: 'Vertex Studio',
    role: 'Frontend Engineer',
    meta: 'Hybrid · New York',
    status: 'Applied',
    avatar: 'VS',
    tone: 'tone-two',
  },
  {
    id: 3,
    company: 'Harbor & Co.',
    role: 'Product Manager',
    meta: 'Remote · Contract',
    status: 'Offer',
    avatar: 'HC',
    tone: 'tone-three',
  },
]

const features = [
  {
    icon: <FaClipboardList />,
    title: 'Track every application',
    text: 'Keep roles, notes, and next steps in one clear pipeline instead of scattered tabs and spreadsheets.',
  },
  {
    icon: <FaChartLine />,
    title: 'See your progress',
    text: 'Spot momentum with simple stats for pending applications, interviews, and offers at a glance.',
  },
  {
    icon: <FaSearch />,
    title: 'Stay organized',
    text: 'Search, filter, and sort your opportunities so the right next step is always easy to find.',
  },
]

const Landing = () => {
  return (
    <Wrapper>
      <nav className='landing-nav container'>
        <Logo />
        <Link to='/register' className='nav-signin'>
          Sign in
        </Link>
      </nav>

      <main>
        <section className='hero container'>
          <div className='hero-copy'>
            <p className='eyebrow'>
              <span className='eyebrow-dot' />
              Job search, organized
            </p>
            <h1>
              Track every application.
              <span>Land the right role.</span>
            </h1>
            <p className='hero-text'>
              KaziTrack gives your job search a clear home. Keep every application,
              interview, and follow-up moving forward without the chaos.
            </p>
            <div className='hero-actions'>
              <Link to='/register' className='btn btn-hero'>
                Get started
                <FaArrowRight aria-hidden='true' />
              </Link>
              <a href='#features' className='btn btn-hero btn-ghost'>
                See how it works
              </a>
            </div>
            <ul className='hero-points'>
              <li>Demo account ready</li>
              <li>Clear application stats</li>
              <li>Simple, focused workflow</li>
            </ul>
          </div>

          <div
            className='hero-visual'
            role='img'
            aria-label='Preview of the KaziTrack dashboard showing tracked job applications'
          >
            <div className='visual-glow' aria-hidden='true' />
            <div className='preview-card'>
              <div className='preview-head'>
                <div className='window-dots' aria-hidden='true'>
                  <span />
                  <span />
                  <span />
                </div>
                <span className='preview-title'>My applications</span>
                <span className='preview-chip'>All roles</span>
              </div>
              <div className='preview-list'>
                {previewJobs.map((job) => (
                  <div className='job-row' key={job.id}>
                    <span className={`job-avatar ${job.tone}`}>
                      {job.avatar}
                    </span>
                    <div className='job-info'>
                      <strong>{job.role}</strong>
                      <span>
                        {job.company} · {job.meta}
                      </span>
                    </div>
                    <span className={`job-status ${job.status.toLowerCase()}`}>
                      {job.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className='floating-card stats-card'>
              <span className='floating-label'>This month</span>
              <strong>24</strong>
              <span className='floating-sub'>applications tracked</span>
              <div className='mini-bars' aria-hidden='true'>
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className='floating-card offer-card'>
              <span className='offer-icon'>
                <FaBriefcase aria-hidden='true' />
              </span>
              <div>
                <strong>Offer received</strong>
                <span>Product Designer</span>
              </div>
            </div>
          </div>
        </section>

        <section id='features' className='features container'>
          <div className='features-head'>
            <p className='eyebrow'>Everything in one view</p>
            <h2>A calmer way to run your job search.</h2>
          </div>
          <div className='feature-grid'>
            {features.map((feature) => (
              <article className='feature-card' key={feature.title}>
                <span className='feature-icon'>{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className='landing-footer container'>
        <span>
          <strong>KaziTrack</strong> — keep your search moving.
        </span>
        <span className='footer-note'>
          <FaCheckCircle aria-hidden='true' /> Built for focused job tracking
        </span>
      </footer>
    </Wrapper>
  )
}

export default Landing
