import Image from "next/image";
import profilePhoto from "../../public/img_pic.jpg";

export default function ProfileHero() {
  return (
    <header className="relative flex flex-col items-center justify-center py-8 md:col-span-2">
      <div
        className="pointer-events-none absolute inset-x-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden
      />
      <div className="relative animate-fadeslideup">
        <Image
          src={profilePhoto}
          alt="Fabian Tenzara"
          priority
          className="h-52 w-52 rounded-full border-2 border-slate-600/80 bg-gray-500 object-cover shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-105 md:h-52 md:w-52"
        />
      </div>
    </header>
  );
}
