import { Button } from "@/components/ui/Button";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { images } from "@/content/images";

export function Intro({ statement, body }: { statement: string; body: string[] }) {
  return (
    <Section labelledBy="intro-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <h2 id="intro-title" className="text-h1 max-w-[16ch]">{statement}</h2>
        </Reveal>
        <div className="grid content-end gap-5 text-[1.05rem] leading-relaxed text-slate lg:col-span-4 lg:col-start-9">
          {body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="pt-2">
            <Button href="/about" variant="quiet">About the firm</Button>
          </div>
        </div>
      </div>

      {/* Two photographs moving at different speeds give the composition depth. */}
      <div className="mt-16 grid grid-cols-12 gap-4 sm:gap-6 lg:mt-24 lg:gap-8">
        <ParallaxImage
          image={images.office}
          sizes="(min-width: 1024px) 58vw, 70vw"
          strength={0.08}
          className="col-span-8 aspect-[4/5] sm:aspect-[4/3] lg:col-span-7"
        />
        <div className="col-span-4 flex flex-col justify-end gap-5 lg:col-span-4 lg:col-start-9 lg:translate-y-16">
          <ParallaxImage
            image={images.consultation}
            sizes="(min-width: 1024px) 30vw, 30vw"
            strength={0.18}
            className="aspect-[3/4]"
          />
          <p className="hidden max-w-[30ch] text-[0.9rem] text-slate lg:block">
            Most first meetings happen at our office in Connaught Place. Many clients never need to visit again.
          </p>
        </div>
      </div>
    </Section>
  );
}
