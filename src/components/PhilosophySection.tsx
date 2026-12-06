export function PhilosophySection() {
  const principles = [
    {
      index: '01',
      title: 'Site as Foundation',
      detail: 'Every structure begins as a geological survey—tracing light angles, wind corridors, and horizon lines before a single wall is drawn.',
    },
    {
      index: '02',
      title: 'Material Honesty',
      detail: 'Raw concrete, oiled timber, slate, and blackened steel are left to weather naturally, registering time rather than concealing it.',
    },
    {
      index: '03',
      title: 'Measured Negative Space',
      detail: 'Silence is an active structural element. Courtyards, thresholds, and shadow planes give form room to breathe.',
    },
  ];

  return (
    <section
      id="philosophy"
      className="relative py-28 md:py-40 px-6 md:px-16 overflow-hidden bg-[var(--c-bg)] border-t border-black/10"
    >
      <div aria-hidden="true" className="absolute inset-0 drafting-grid pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 mb-4">
            Studio Ethos
          </p>
          <h2 className="display-font text-3xl md:text-5xl font-semibold tracking-tight text-[#0A0A0A] mb-6 [text-wrap:balance]">
            Form follows <span className="text-neutral-500 italic font-normal">fiction.</span>
          </h2>
          <p className="text-base md:text-lg text-neutral-600 leading-relaxed">
            We do not just build structures; we draft spatial narratives. Every line we draw is a sentence in the ongoing story of its landscape.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 border-t border-black/10 pt-12">
          {principles.map((item) => (
            <div key={item.index} className="space-y-3">
              <span className="mono-font text-xs text-neutral-500 block">{item.index}.</span>
              <h3 className="display-font text-lg font-semibold tracking-tight text-[#0A0A0A]">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
