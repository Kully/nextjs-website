import Image from "next/image"

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/zyphr-solutions-inc/",
    icon: "/images/icons/social-linkedin.svg",
  },
  {
    label: "GitHub",
    href: "https://github.com/zyphr-solutions/",
    icon: "/images/icons/social-github.svg",
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4">
        <p className="text-sm text-muted-foreground">
          &copy; Zyphr Solutions Inc. All Rights Reserved.
        </p>
        <nav aria-label="Contact and social" className="flex gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener"
              aria-label={label}
              className="opacity-70 transition-opacity hover:opacity-100"
            >
              <Image
                src={icon}
                alt=""
                width={24}
                height={24}
                className="dark:invert"
              />
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-6 max-w-[1360px] px-4 text-xs text-muted-foreground">
        Disclaimer: All the copy on this website was written by a human and not
        by an LLM.
      </p>
    </footer>
  )
}
