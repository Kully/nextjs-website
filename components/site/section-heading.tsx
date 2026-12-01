type SectionHeadingProps = {
  id: string
  eyebrow: string
  title?: string
}

export function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <>
      <p
        id={title ? undefined : id}
        className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase"
      >
        {eyebrow}
      </p>
      {title && (
        <h2
          id={id}
          className="mt-3 font-serif text-3xl font-bold tracking-tight text-balance sm:text-4xl"
        >
          {title}
        </h2>
      )}
    </>
  )
}
