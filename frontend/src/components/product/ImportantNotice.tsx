export function ImportantNotice({ text }: { text: string }) {
  return (
    <section
      id="activation-notice"
      aria-labelledby="activation-notice-title"
      className="flex scroll-mt-[170px] gap-4 border-2 border-yellow bg-brand-dark px-[22px] py-4"
    >
      <span
        aria-hidden="true"
        className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-yellow font-serif text-[14px] font-extrabold text-brand-dark italic"
      >
        i
      </span>
      <div>
        <h2 id="activation-notice-title" className="text-[15px] font-extrabold text-yellow">
          Important Notice:
        </h2>
        <p className="mt-1 text-[13px]">{text}</p>
      </div>
    </section>
  )
}
