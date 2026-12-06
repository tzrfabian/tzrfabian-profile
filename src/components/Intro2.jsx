import ExpEdu from './ExpEduSection';

export default function Intro2() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-slate-700/70 px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 md:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1.35fr)] md:gap-12">
          <h2
            id="about-heading"
            className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl"
          >
            About me
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg">
            My full name is Muhammad Habib Fabian Tenzara. I’m a collaborative developer who likes learning by building. Away from work, I keep up with the technology around me—from computer components and games to consoles and mobile devices. I’m currently building my skills in JavaScript, TypeScript, and Python.
          </p>
        </div>

        <ExpEdu />
      </div>
    </section>
  );
}
