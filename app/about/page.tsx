import type { Metadata } from 'next'
import { about } from '@/lib/data'

export const metadata: Metadata = { title: 'About — Vanessa Hopkins' }

export default function AboutPage() {
  return (
    <div className="pt-[var(--nav-height)] min-h-screen px-8 md:px-16 page-enter">
      <div className="grid grid-cols-1 md:grid-cols-[5fr_4fr] gap-20 py-20 max-w-6xl">

        {/* Bio */}
        <div>
          <h1 className="text-[10px] tracking-[0.2em] uppercase opacity-30 mb-10">About</h1>
          <div className="space-y-5 text-[17px] md:text-[18px] leading-[1.65] tracking-tight font-light max-w-[52ch]">
            {about.bio.map((para, i) => <p key={i}>{para}</p>)}
          </div>

          {/* Contact */}
          <div className="mt-14 flex flex-wrap gap-6">
            {about.email && (
              <a
                href={`mailto:${about.email}`}
                className="text-[11px] tracking-[0.15em] uppercase border-b border-current pb-0.5 hover:opacity-40 transition-opacity"
              >
                {about.email}
              </a>
            )}
            {about.instagram && (
              <a
                href={`https://instagram.com/${about.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.15em] uppercase border-b border-current pb-0.5 hover:opacity-40 transition-opacity"
              >
                @{about.instagram}
              </a>
            )}
            {about.cv && (
              <a
                href={about.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.15em] uppercase border-b border-current pb-0.5 hover:opacity-40 transition-opacity"
              >
                Download CV
              </a>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-14 pt-16 md:pt-14">
          {about.services.length > 0 && (
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase opacity-30 mb-5">Services</p>
              <ul className="space-y-2">
                {about.services.map((s, i) => (
                  <li key={i} className="text-[13px] opacity-65">{s}</li>
                ))}
              </ul>
            </div>
          )}
          {about.clients.length > 0 && (
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase opacity-30 mb-5">Selected Clients</p>
              <ul className="space-y-2">
                {about.clients.map((c, i) => (
                  <li key={i} className="text-[13px] opacity-65">{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
