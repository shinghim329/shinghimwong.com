import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="about"
      className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-20 sm:py-28"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900 text-xl font-semibold text-white dark:bg-zinc-100 dark:text-black">
        {initials(profile.name)}
      </div>

      <div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          {profile.title}
        </p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
          {profile.location}
        </p>
      </div>

      <p className="max-w-2xl text-zinc-700 dark:text-zinc-300">
        {profile.bio}
      </p>

      <div className="flex flex-wrap gap-2">
        {profile.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-300"
        >
          Download Resume
        </a>
        <a
          href="#contact"
          className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
