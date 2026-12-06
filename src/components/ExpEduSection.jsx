export default function ExpEdu() {
  return (
    <div className="mt-14 grid gap-12 border-t border-slate-700/70 pt-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.65fr)] lg:gap-16">
      <section aria-labelledby="experience-heading">
        <h3
          id="experience-heading"
          className="text-2xl font-semibold text-slate-100"
        >
          Work experience
        </h3>

        <div className="mt-6 space-y-7">
          <article className="border-b border-slate-700/70 pb-7">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h4 className="font-medium text-slate-100">
                Internal Developer
                <span className="font-normal text-gray-400"> at PT Agrodana Futures</span>
              </h4>
              <p className="text-sm text-gray-400">
                <time dateTime="2024-12">Dec 2024</time> – Present
              </p>
            </div>
            <p className="mt-1 text-sm text-gray-400">Jakarta, Indonesia</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-300 sm:text-base">
              <li>Develop internal tools, automations, and APIs for data and business workflows.</li>
              <li>Build LLM-based chatbots and maintain the company website.</li>
              <li>Manage applications, deployed APIs, and databases with Easypanel.</li>
              <li>Manage and update the company website using WordPress.</li>
              <li>Manage and maintain applications, deployed APIs, and database services using Easypanel (Docker-based)</li>
            </ul>
          </article>

          <article>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h4 className="font-medium text-slate-100">
                DevOps Intern
                <span className="font-normal text-gray-400"> at PT Phintraco Consulting</span>
              </h4>
              <p className="text-sm text-gray-400">
                <time dateTime="2022-02">Feb 2022</time> – <time dateTime="2023-02">Feb 2023</time>
              </p>
            </div>
            <p className="mt-1 text-sm text-gray-400">Jakarta, Indonesia</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-300 sm:text-base">
              <li>Worked for the MyTelkomsel mobile application as part of the Operation & Support Team.</li>
              <li>Assisted with deploying APIs & services, building the app, and supporting feature testing.</li>
              <li>Supported application system testing, including FUT, UAT, and Non-Functional Testing.</li>
              <li>Monitored the application's performance.</li>
            </ul>
          </article>
        </div>
      </section>

      <section aria-labelledby="education-heading">
        <h3
          id="education-heading"
          className="text-2xl font-semibold text-slate-100"
        >
          Education
        </h3>

        <div className="mt-6 space-y-6">
          <article className="border-b border-slate-700/70 pb-6">
            <h4 className="font-medium text-slate-100">BINUS University</h4>
            <p className="mt-1 text-sm text-gray-400">Jakarta, Indonesia</p>
            <p className="mt-2 text-sm text-gray-400">
              <time dateTime="2019-08">Aug 2019</time> – <time dateTime="2023-09">Sep 2023</time>
            </p>
          </article>

          <article>
            <h4 className="font-medium text-slate-100">Hacktiv8 Indonesia</h4>
            <p className="mt-1 text-sm text-gray-400">Jakarta, Indonesia</p>
            <p className="mt-2 text-sm text-gray-400">
              <time dateTime="2024-06">Jun 2024</time> – <time dateTime="2024-10">Oct 2024</time>
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}