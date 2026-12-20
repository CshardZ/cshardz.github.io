import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import data from './data.json'

const Dev = () => <span className="text-[14px] font-extrabold tracking-tight">DEV</span>
const icons = { linkedin: Linkedin, github: Github, mail: Mail, devto: Dev }

export default function App() {
  const initials = data.name.split(' ').map((w) => w[0]).slice(0, 2).join('')

  return (
    <div className="page-shell relative flex min-h-dvh items-center justify-center overflow-x-hidden px-4 py-6 font-sans sm:px-5">
      <div aria-hidden className="ambient-layer pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="background-orb absolute -left-44 -top-40 h-[36rem] w-[36rem] rounded-full blur-[80px]" style={{ background: 'radial-gradient(circle, var(--orb-one) 0%, transparent 68%)' }} />
        <div className="background-orb absolute -bottom-44 -right-40 h-[38rem] w-[38rem] rounded-full blur-[80px]" style={{ background: 'radial-gradient(circle, var(--orb-two) 0%, transparent 68%)' }} />
        <div className="background-orb absolute left-[32%] top-[24%] h-[30rem] w-[30rem] rounded-full blur-[80px]" style={{ background: 'radial-gradient(circle, var(--orb-three) 0%, transparent 68%)' }} />
      </div>

      <main className="relative z-10 grid w-full max-w-5xl grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-x-5 md:gap-y-3">
        <div className="profile-stack w-full max-w-xl justify-self-center md:max-w-none">
          <article className="glass profile-card rise w-full overflow-hidden rounded-lg">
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
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[var(--avatar-bg)] text-[25px] font-extrabold tracking-tight sm:h-24 sm:w-24">
                  {data.avatar ? <img src={data.avatar} alt={data.name} className="h-full w-full object-cover" /> : initials}
                </div>
              </div>
            </div>

            <div className="profile-content px-5 pb-8 text-center sm:px-7">
              <h1 className="text-[21px] font-extrabold tracking-tight sm:text-[25px]">{data.name}</h1>
              <p className="mt-0.5 text-[15px] font-medium text-mute">{data.role}</p>

              <section aria-label="Profile summary" className="glass about-panel mt-4 rounded-lg p-5 text-center sm:mt-5 sm:p-6">
                <div className="space-y-2 text-[15px] leading-relaxed">
                  {data.about.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </section>

              <section aria-labelledby="featured-heading" className="mt-4">
                <h2 id="featured-heading" className="mb-3 text-center text-[17px] font-extrabold tracking-tight">Featured</h2>
                <div className="grid grid-cols-2 gap-3 text-left">
                  {data.featured.map(({ title, description, url }) => (
                    <a
                      key={title}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="education-item project-card block rounded-md p-3 sm:p-4"
                    >
                      <h3 className="text-[15px] font-bold">{title}</h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-mute">{description}</p>
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </article>

          <nav className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Links">
            {data.links.map(({ label, icon, url }) => {
              const Icon = icons[icon] ?? ArrowUpRight
              const external = url.startsWith('http')
              return (
                <a
                  key={label}
                  href={url}
                  {...(external && { target: '_blank', rel: 'noreferrer' })}
                  className="glass tile flex flex-col items-center gap-1.5 rounded-md px-1.5 py-2.5 text-[13px] font-semibold sm:gap-2 sm:px-3 sm:py-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--icon-bg)]"><Icon size={17} /></span>
                  {label}
                </a>
              )
            })}
          </nav>
        </div>

        <div className="details-column rise flex w-full flex-col gap-3">
          <section aria-labelledby="experience-heading" className="glass experience-panel rounded-lg p-5 sm:p-6">
            <h2 id="experience-heading" className="text-[19px] font-extrabold tracking-tight sm:text-[21px]">Experience</h2>
            <div className="experience-list mt-4 space-y-3">
              {data.experience.length > 0 ? data.experience.map(({ role, company, dateRange, description }, index) => (
                <article key={`${role}-${company}-${index}`} className="experience-item rounded-lg p-4">
                  <div className="experience-meta flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-[15px] font-bold">{role}</h3>
                    <p className="text-[13px] font-medium text-mute">{dateRange}</p>
                  </div>
                  <p className="mt-1 text-[15px] font-semibold text-mute">{company}</p>
                  {description && <p className="mt-2 text-[15px] leading-relaxed">{description}</p>}
                </article>
              )) : (
                <p className="rounded-lg border border-[var(--edge)] bg-white/20 p-4 text-[15px] leading-relaxed text-mute">
                  No experience entries yet.
                </p>
              )}
            </div>
          </section>

          <section aria-labelledby="education-heading" className="glass education-panel rounded-lg p-5 sm:p-6">
            <h2 id="education-heading" className="text-[19px] font-extrabold tracking-tight sm:text-[21px]">Education</h2>
            <div className="mt-4 space-y-3">
              {data.education.map(({ degree, institute, dateRange }) => (
                <article key={`${degree}-${institute}`} className="education-item rounded-lg p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-[15px] font-bold">{degree}</h3>
                    <p className="text-[13px] font-medium text-mute">{dateRange}</p>
                  </div>
                  <p className="mt-1 text-[15px] font-semibold text-mute">{institute}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
