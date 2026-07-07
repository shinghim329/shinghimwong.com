import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>

      <div className="mt-8 flex flex-col gap-8">
        {experience.map((item) => (
          <div
            key={`${item.role}-${item.company}`}
            className="flex flex-col gap-1 border-l-2 border-zinc-200 pl-6 dark:border-zinc-800"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold">
                {item.role} · {item.company}
              </h3>
              <span className="text-sm text-zinc-500 dark:text-zinc-500">
                {item.period}
              </span>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
