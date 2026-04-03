'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/work',  label: 'Work'  },
  { href: '/about', label: 'About' },
  { href: '/etc',   label: 'Etc.'  },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 bg-[#f8f7f5]/90 backdrop-blur-sm"
      style={{ height: 'var(--nav-height)' }}
    >
      <Link
        href="/work"
        className="text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-40 transition-opacity"
      >
        Vanessa Hopkins
      </Link>

      <nav>
        <ul className="flex items-center gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={[
                    'text-[11px] tracking-[0.12em] uppercase transition-opacity',
                    active ? 'opacity-100 font-medium' : 'opacity-35 hover:opacity-100',
                  ].join(' ')}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
