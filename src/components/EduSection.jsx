export function EducationCard() {
    return (
        <article className="home-card animate-fadeslidedown min-w-0 overflow-x-hidden text-left">
              <h3 className="text-2xl text-slate-100 font-semibold mb-2">Education</h3>
              <hr className="border-gray-500 mb-4"/>
              <div className="space-y-4 text-gray-300">
                <div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div className="font-medium text-slate-100">BINUS University</div>
                    <div className="shrink-0 text-sm text-gray-400">Aug 2019 - Sep 2023</div>
                  </div>
                    <div className="text-sm">Jakarta, Indonesia</div>
                  <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-400 text-sm md:text-base">
                  </ul>
                </div>

                <div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div className="font-medium text-slate-100">Hacktiv8 Indonesia</div>
                    <div className="shrink-0 text-sm text-gray-400">Jun 2024 - Oct 2024</div>
                  </div>
                    <div className="text-sm">Jakarta, Indonesia</div>
                  <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-400 text-sm md:text-base">
                  </ul>
                </div>
              </div>
        </article>
    )
}