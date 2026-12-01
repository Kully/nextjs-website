"use client"

import { useState, type FormEvent } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const ENDPOINT = "https://api.web3forms.com/submit"
// Public by design: Web3Forms ties this key to the recipient address only.
const ACCESS_KEY = "d6fb5d66-b121-4395-889a-f0ddfe8207dc"
const CALENDLY_URL = "https://calendly.com/adam-zyphr/discovery"
const INDUSTRIES = [
  "Healthcare",
  "NGO",
  "Fintech",
  "Renewables",
  "Electric Utilities",
  "TechBio",
  "Architecture",
  "Other",
]

const LINK_CLASS =
  "text-foreground underline underline-offset-4 hover:text-brand"
const CONTROL_CLASS =
  "w-full rounded-lg bg-background px-3 py-2 text-foreground ring-1 ring-foreground/15 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"

type Status = {
  state: "idle" | "pending" | "success" | "error"
  message: string
}

const STATUS_MESSAGES = {
  pending: "Sending...",
  success: "Thanks, your message was sent.",
  error: "Something went wrong. Please email adam@zyphr.ca instead.",
}

function buildPayload(form: HTMLFormElement) {
  const data = Object.fromEntries(new FormData(form)) as Record<string, string>
  return {
    ...data,
    access_key: ACCESS_KEY,
    from_name: "Zyphr website",
    subject: `Zyphr inquiry: ${data.industry} - ${data.name}`,
  }
}

function useContactSubmit() {
  const [status, setStatus] = useState<Status>({ state: "idle", message: "" })

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus({ state: "pending", message: STATUS_MESSAGES.pending })
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(buildPayload(form)),
      })
      const result = await response.json()
      if (!response.ok || !result.success) {
        throw new Error(
          result.message ?? `Request failed with status ${response.status}`
        )
      }
      form.reset()
      setStatus({ state: "success", message: STATUS_MESSAGES.success })
    } catch (error) {
      console.error("Contact form submission failed:", error)
      setStatus({ state: "error", message: STATUS_MESSAGES.error })
    }
  }

  return { status, onSubmit }
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}

export function ContactSection() {
  const { status, onSubmit } = useContactSubmit()

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-muted/40 py-16 md:py-24"
    >
      <div className="mx-auto max-w-2xl px-4">
        <h2
          id="contact-title"
          className="font-serif text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Get in touch
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          If you&apos;re curious about seeing how we could work together, get in
          touch with Adam by either booking a{" "}
          <a
            className={LINK_CLASS}
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener"
          >
            discovery call
          </a>{" "}
          or filling out the form below.
        </p>
        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name">
              <input
                className={CONTROL_CLASS}
                type="text"
                name="name"
                autoComplete="name"
                required
              />
            </Field>
            <Field label="Email">
              <input
                className={CONTROL_CLASS}
                type="email"
                name="email"
                autoComplete="email"
                required
              />
            </Field>
          </div>
          <Field label="Industry">
            <select
              className={CONTROL_CLASS}
              name="industry"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Choose one
              </option>
              {INDUSTRIES.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Message (please let us know what you are looking for or how you think we could help)">
            <textarea
              className={CONTROL_CLASS}
              name="message"
              rows={5}
              required
            />
          </Field>
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
          />
          <button
            type="submit"
            disabled={status.state === "pending"}
            className={cn(
              buttonVariants({ size: "lg" }),
              "self-start rounded-full bg-brand px-6 text-white hover:bg-brand/85"
            )}
          >
            Send message
          </button>
          <p
            role="status"
            aria-live="polite"
            className={cn(
              "text-sm",
              status.state === "success" && "text-green-500",
              status.state === "error" && "text-red-500"
            )}
          >
            {status.message}
          </p>
        </form>
        <p className="mt-4 text-lg text-muted-foreground">
          PS. If you just want to email, you can do that too at{" "}
          <a className={LINK_CLASS} href="mailto:adam@zyphr.ca">
            adam@zyphr.ca
          </a>
        </p>
      </div>
    </section>
  )
}
