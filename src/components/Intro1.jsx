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
              Bekasi, Indonesia
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(3.25rem,8vw,6.25rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-slate-100"
            >
              Fabian <span className="block">Tenzara</span>
            </h1>
            <p className="mt-6 text-xl leading-snug text-slate-200 sm:text-lg">
              "Don't let the perfect future you give the current you a hard time"
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              I currently enjoy to learn new interests such as sports, music, and history.
            </p>
            <ContactList />
        </div>

        <div className="group relative mx-auto w-full max-w-xs [perspective:1000px] md:mr-0 md:max-w-[19rem] lg:max-w-[22rem]">
            <div
              className="absolute -bottom-3 -right-3 h-full w-full rounded-[1.75rem] border border-emerald-400/40"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5]">
              <div className="absolute inset-0 [transform-style:preserve-3d] transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(180deg)] motion-reduce:transition-none">
                <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-slate-800 [backface-visibility:hidden]">
                  <Image
                    src={image}
                    alt="Fabian pic"
                    fill
                    priority
                    quality={100}
                    sizes="(min-width: 1024px) 352px, (min-width: 768px) 304px, 280px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-slate-800 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <Image
                    src="/images/image-ss.png"
                    alt="Fabian pic 2"
                    fill
                    quality={100}
                    sizes="(min-width: 1024px) 352px, (min-width: 768px) 304px, 280px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
