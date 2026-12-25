'use client'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { to } from '@/lib/to'
import { Brand } from './parts'

const LINKS = [
  ['Projects', '/projects'],
  ['Divisions', '/#divisions'],
  ['Contact', '/contact'],
]

export function Navigation({ name }: { name: string }) {
  const path = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()
  // The menu belongs to small screens. Left open on a wide one it would block the page unseen.
  useEffect(() => {
    const wide = matchMedia('(min-width: 720px)')
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])
  const links = LINKS.map(([text, url]) => (
    <a
      key={url}
      href={to(url)}
      onClick={close}
      aria-current={path === url ? 'page' : path.startsWith(url + '/') ? 'true' : undefined}
    >
      {text}
    </a>
  ))
  return (
    <>
      <nav aria-label="Main">{links}</nav>
      <button className="toggle" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        Menu
      </button>
      <dialog ref={menu} aria-label="Menu">
        <div className="bar">
          <Brand name={name} />
          <button className="toggle" onClick={close}>
            Close
          </button>
        </div>
        <nav aria-label="Menu">{links}</nav>
      </dialog>
    </>
  )
}
