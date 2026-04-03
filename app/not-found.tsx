import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 text-center px-8">
      <p className="text-[10px] tracking-[0.2em] uppercase opacity-30">404</p>
      <h1 className="text-2xl font-medium tracking-tight">Page not found</h1>
      <Link href="/work" className="text-[11px] tracking-[0.15em] uppercase border-b border-current pb-0.5 hover:opacity-40 transition-opacity">
        Back to work
      </Link>
    </div>
  )
}
