import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { samavesham, samaveshamItinerary } from "../data/samavesham";

export function Samavesham() {
  return (
    <article>
      <header className="bg-[#1a2036] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
          <div className="lg:py-6">
            <h1 lang="sa" className="font-display text-4xl font-bold leading-tight text-[#f4cf8b] sm:text-5xl lg:text-6xl">
              {samavesham.name}
            </h1>
            <p className="mt-4 text-xl leading-snug text-white sm:text-2xl">{samavesham.tagline}</p>
            <ul className="mt-7 space-y-3 text-base">
              <li className="flex items-start gap-3">
                <CalendarDays aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#f4cf8b]" />
                {samavesham.dates}
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#f4cf8b]" />
                <div>{samavesham.venue}<br />{samavesham.campus}</div>
              </li>
            </ul>
          </div>
          <img
            src={samavesham.poster}
            alt={`Poster for ${samavesham.name} featuring Inclusiverse participants. Presented by Inclusiverse in collaboration with the Department of Statistics and Data Science.`}
            width={1600}
            height={1600}
            className="mx-auto block h-auto w-full max-w-lg rounded-xl"
          />
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section aria-labelledby="samavesham-about" className="mx-auto max-w-3xl">
          <h2 id="samavesham-about" className="mb-5 font-display text-3xl font-bold text-text-main">
            About <span lang="sa">{samavesham.name}</span>
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-gray-700 sm:text-lg">
            <p>
              What does it truly mean to belong? Is it simply being welcomed into a space, or is it having the freedom to express, participate, create and be celebrated for who you are? At Inclusiverse, we believe it is all of these things and more. Bringing this belief to life is <strong lang="sa">{samavesham.name}</strong>, a two-day celebration of inclusion, creativity and the connections that make us stronger together.
            </p>
            <p>
              Organised by Inclusiverse Club, CHRIST (Deemed to be University), Pune Lavasa Campus, <span lang="sa">{samavesham.name}</span> brings together children, university students and external participants to experience inclusion beyond conversations and conventional boundaries. It is a space where diverse voices meet, perspectives intertwine and every individual has an opportunity to be part of something meaningful.
            </p>
            <p>
              The celebrations will begin with an inaugural ceremony and a vibrant cultural showcase of music, dance and poetry, setting the stage for two days of shared experiences. The programme will feature parallel engagements, including an inclusive panel discussion that invites meaningful dialogue and a collaborative art competition that transforms individual expressions into a collective celebration of creativity.
            </p>
            <p>
              Taking inclusion onto the playing field, <strong>Unified Bocce and Adaptive Sports</strong> will bring participants together through teamwork, movement and the spirit of friendly competition. The experience will extend beyond the day’s activities with yoga and a community evening filled with storytelling, informal music, an open dance platform and a bonfire — creating moments of connection that go beyond words.
            </p>
            <p>
              As the summit draws to a close with its valedictory ceremony, what remains will be more than memories of two days. It will be the conversations initiated, the friendships formed and the perspectives broadened.
            </p>
            <p className="border-l-4 border-primary pl-5 font-semibold text-text-main">
              <span lang="sa">{samavesham.name}</span> is a reminder that inclusion is not about making everyone the same; it is about creating a world where everyone has the space to be themselves.
            </p>
          </div>
        </section>

        <section
          id="itinerary"
          aria-labelledby="samavesham-itinerary"
          className="mt-12 scroll-mt-24 rounded-3xl bg-[#f3f4f8] px-3 py-6 sm:px-7 sm:py-8 lg:mt-16"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2 sm:mb-7 sm:px-0">
            <h2 id="samavesham-itinerary" className="font-display text-2xl font-bold text-[#1a2036] sm:text-3xl">
              Event itinerary
            </h2>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-slate-700">
              <Clock3 aria-hidden="true" className="size-4 shrink-0" />
              All times in IST
            </p>
          </div>
          <div className="grid items-start gap-4 md:grid-cols-2 lg:gap-6">
            {samaveshamItinerary.map(({ day, date, activities }) => (
              <div key={day} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <header className="flex items-center gap-3 bg-[#1a2036] px-4 py-5 text-white sm:gap-4 sm:px-6">
                  <CalendarDays aria-hidden="true" className="size-7 shrink-0 text-[#f4cf8b]" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#f4cf8b]">{day}</h3>
                    <p className="mt-0.5 text-sm">{date}</p>
                  </div>
                </header>
                <ol role="list" className="divide-y divide-slate-100 px-3 py-2 sm:px-6 sm:py-3">
                  {activities.map(([time, activity]) => (
                    <li
                      key={time}
                      className="grid min-h-13 grid-cols-[5rem_0.875rem_minmax(0,1fr)] items-center gap-x-2 sm:grid-cols-[5.5rem_1rem_minmax(0,1fr)] sm:gap-x-3"
                    >
                      <span className="justify-self-start whitespace-nowrap rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold tabular-nums text-slate-700">
                        {time}
                      </span>
                      <span aria-hidden="true" className="relative grid h-full place-items-center">
                        <span className="absolute inset-y-0 w-px bg-slate-200" />
                        <span className="relative size-2.5 rounded-full border-2 border-[#956819] bg-white" />
                      </span>
                      <span className="py-3 text-sm leading-snug font-medium text-[#1a2036] lg:text-base">{activity}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
