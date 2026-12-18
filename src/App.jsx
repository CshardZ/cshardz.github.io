import { useEffect, useState } from 'react'
import { Sun, Moon, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import data from './data.json'

const Dev = () => <span className="text-[13px] font-extrabold tracking-tight">DEV</span>
const icons = { linkedin: Linkedin, github: Github, mail: Mail, devto: Dev }

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
  }, [dark])

  const initials = data.name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  const chip = 'glass rounded-lg'

  return (
    <div className="page-shell relative flex h-dvh items-center justify-center overflow-hidden px-4 pb-3 pt-16 font-sans sm:px-5">
      <div aria-hidden className="ambient-layer pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="background-orb absolute -left-44 -top-40 h-[36rem] w-[36rem] rounded-full blur-[80px]" style={{ background: 'radial-gradient(circle, var(--orb-one) 0%, transparent 68%)' }} />
        <div className="background-orb absolute -bottom-44 -right-40 h-[38rem] w-[38rem] rounded-full blur-[80px]" style={{ background: 'radial-gradient(circle, var(--orb-two) 0%, transparent 68%)' }} />
        <div className="background-orb absolute left-[32%] top-[24%] h-[30rem] w-[30rem] rounded-full blur-[80px]" style={{ background: 'radial-gradient(circle, var(--orb-three) 0%, transparent 68%)' }} />
      </div>

      <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-end p-3 sm:p-4">
        <button
          type="button"
          onClick={() => setDark(!dark)}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={dark}
          className={`${chip} theme-toggle relative flex h-10 w-10 cursor-pointer items-center justify-center`}
        >
          <Sun size={18} aria-hidden="true" className={`theme-icon ${dark ? 'theme-icon-visible' : ''}`} />
          <Moon size={18} aria-hidden="true" className={`theme-icon ${dark ? '' : 'theme-icon-visible'}`} />
        </button>
      </header>

      <main className="relative z-10 w-full max-w-xl">
        <article className="glass profile-card rise overflow-hidden rounded-lg">
          <div
            className="profile-banner"
            style={{
              backgroundImage:
                'linear-gradient(120deg, var(--banner-glow), transparent 58%), radial-gradient(circle at 20% 20%, var(--banner-glow), transparent 55%), linear-gradient(135deg, var(--banner-start), var(--banner-end))',
              borderBottom: '1px solid var(--edge)',
            }}
          />

          <div className="profile-avatar-wrap flex justify-center">
            <div className="avatar-shell glass rounded-full p-1">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[var(--avatar-bg)] text-2xl font-extrabold tracking-tight sm:h-24 sm:w-24">
                {data.avatar ? <img src={data.avatar} alt={data.name} className="h-full w-full object-cover" /> : initials}
              </div>
            </div>
          </div>

          <div className="profile-content px-5 pb-8 text-center sm:px-7">
            <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">{data.name}</h1>
            <p className="mt-0.5 text-sm font-medium text-mute">{data.role}</p>

            <section aria-label="Profile summary" className="glass about-panel mt-4 rounded-lg p-5 text-center sm:mt-5 sm:p-6">
              <div className="space-y-2 text-sm leading-relaxed">
                {data.about.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </section>
          </div>
        </article>

        <nav className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-3" aria-label="Links">
          {data.links.map(({ label, icon, url }) => {
            const Icon = icons[icon] ?? ArrowUpRight
            const external = url.startsWith('http')
            return (
              <a
                key={label}
                href={url}
                {...(external && { target: '_blank', rel: 'noreferrer' })}
                className="glass tile flex flex-col items-center gap-1.5 rounded-lg px-1.5 py-2.5 text-xs font-semibold sm:gap-2 sm:px-3 sm:py-3"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--icon-bg)]"><Icon size={17} /></span>
                {label}
              </a>
            )
          })}
        </nav>
      </main>
    </div>
  )
}
