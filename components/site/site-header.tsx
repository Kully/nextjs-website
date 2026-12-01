"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const CALENDLY_URL = "https://calendly.com/adam-zyphr/discovery"

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Services" },
  { href: "/#stories", label: "Testimonials" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#team", label: "Team" },
]

const ACTIVE_LINE = 0.4

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * ACTIVE_LINE
      const current = ids.findLast((id) => {
        const element = document.getElementById(id)
        return element !== null && element.getBoundingClientRect().top <= line
      })
      setActive(current ?? null)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [ids])

  return active
}

const SECTION_IDS = NAV_LINKS.map(({ href }) => href.slice(2))

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex min-h-16 max-w-[1360px] items-center justify-between gap-4 px-4">
        <div className="relative flex items-center gap-2">
          <Link
            href="/#top"
            aria-label="Zyphr home"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur-xl transition-transform hover:scale-105"
          >
            <Image
              src="/images/logos/logo-icon-black.png"
              alt=""
              width={471}
              height={364}
              className="h-5 w-auto invert"
              priority
            />
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur-xl md:flex"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <NavLink
                key={href}
                href={href}
                label={label}
                isActive={active === href.slice(2)}
              />
            ))}
          </nav>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur-xl md:hidden"
          >
            <HugeiconsIcon
              icon={menuOpen ? Cancel01Icon : Menu01Icon}
              className="size-5"
            />
          </button>
          {menuOpen && (
            <nav
              id="mobile-nav"
              aria-label="Primary"
              className="absolute top-14 left-0 flex w-56 flex-col gap-1 rounded-2xl bg-popover p-2 ring-1 ring-white/15 md:hidden"
            >
              {NAV_LINKS.map(({ href, label }) => (
                <NavLink
                  key={href}
                  href={href}
                  label={label}
                  isActive={active === href.slice(2)}
                  onNavigate={() => setMenuOpen(false)}
                />
              ))}
            </nav>
          )}
        </div>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener"
          className={cn(
            buttonVariants({ size: "default" }),
            "rounded-full bg-brand px-4 text-white hover:bg-brand/85"
          )}
        >
          Let&apos;s Coffee &amp; Call
        </a>
      </div>
    </header>
  )
}

type NavLinkProps = {
  href: string
  label: string
  isActive: boolean
  onNavigate?: () => void
}

function NavLink({ href, label, isActive, onNavigate }: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-brand hover:text-white",
        isActive && "bg-brand text-white"
      )}
    >
      {label}
    </Link>
  )
}
