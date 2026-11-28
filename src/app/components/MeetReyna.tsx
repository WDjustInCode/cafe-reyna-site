import Image from 'next/image';

export function MeetReyna() {
  return (
    <section
      id="meet-reyna"
      aria-label="Meet Reyna"
      className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16"
    >
      <header className="space-y-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#7a6a5a]">
          Our Story
        </p>
        <h2 className="heading-section">Meet Reyna</h2>
        <Image
          src="/reyna.webp"
          alt="Reyna, the namesake of Café Reyna, smiling at a café table"
          width={566}
          height={671}
          sizes="(min-width: 768px) 320px, 100vw"
          className="w-full max-w-[320px] rounded-2xl border border-[#e3d7c5] object-cover"
        />
      </header>

      <div className="space-y-5 text-base leading-[1.7] text-[#4a4037]">
        <p>
          Café Reyna is named for Reyna, because without her, none of this
          would be possible. She grew up in Marcala, Honduras, where her father
          farmed coffee. At just thirteen, she came to California to live with
          her aunt and cousin, speaking only Spanish. She learned a new
          language and built a new life from the ground up.
        </p>
        <p>
          Coffee still runs in the family. Today our beans come from two farms
          in the Montecillos region: Los Arroyos, run by her nephew Walter and
          his girlfriend Cecilia, and Finca Deborah, Cecilia&rsquo;s own farm.
          We buy the beans green and have them roasted in small batches in
          Farmville, North Carolina.
        </p>
        <p>
          And the name? <em>Reina</em> is Spanish for queen. We spelled it her
          way, with a y. To us, she&rsquo;s the original coffee queen.
        </p>
      </div>
    </section>
  );
}
