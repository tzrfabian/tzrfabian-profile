import Image from "next/image";
import image from "../../public/img_pic.jpg";
import ContactList from "./ContactList";

export default function Intro1() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(15rem,0.8fr)] lg:gap-20">
        <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 font-mono text-sm text-cyan-200">
              <span className="h-px w-8 bg-emerald-400" aria-hidden="true" />
              Jakarta, Indonesia
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(3.25rem,8vw,6.25rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-slate-100"
            >
              Fabian <span className="block">Tenzara</span>
            </h1>
            <p className="mt-6 text-xl leading-snug text-slate-200 sm:text-2xl">
              I build web apps, APIs, and automations.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              Currently sharpening my skills in JavaScript, TypeScript, and Python.
            </p>
            <ContactList />
        </div>

        <div className="relative mx-auto w-full max-w-xs md:mr-0 md:max-w-[19rem] lg:max-w-[22rem]">
            <div
              className="absolute -bottom-3 -right-3 h-full w-full rounded-[1.75rem] border border-emerald-400/40"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-800">
              <Image
                src={image}
                alt="Fabian Tenzara outdoors"
                fill
                priority
                quality={100}
                sizes="(min-width: 1024px) 352px, (min-width: 768px) 304px, 280px"
                className="object-cover object-center"
              />
            </div>
        </div>
      </div>
    </section>
  );
}
