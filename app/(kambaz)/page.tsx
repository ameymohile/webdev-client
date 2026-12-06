import Link from "next/link";
import { FaAlignJustify } from "react-icons/fa6";

export const metadata = {
  title: "Kambaz Quizzes | CS 5610 Final Project",
};

const TEAM = [
  "Amey Kedar Mohile",
  "Deep Dushyantkumar Bhatt",
  "Subhiksha Muthukrishnan",
];

const REPOS = [
  {
    label: "Front end",
    url: "https://github.com/ameymohile/webdev-client/tree/project",
  },
  {
    label: "Server",
    url: "https://github.com/ameymohile/webdev-server/tree/project",
  },
];

export default function Landing() {
  return (
    <div id="wd-landing" className="max-w-4xl">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify className="me-4 mb-1 inline text-xl" />
        Kambaz Quizzes
      </h2>
      <p className="text-neutral-500">
        CS 5610-09 Web Development, Final Project
      </p>
      <hr className="my-3" />

      <h3 className="mb-2 mt-4 text-xl font-semibold">Team</h3>
      <ul id="wd-team" className="border border-neutral-300">
        {TEAM.map((name) => (
          <li
            key={name}
            className="flex flex-col justify-between gap-1 border-b border-neutral-300 border-l-[3px] border-l-green-600 px-3 py-2 last:border-b-0 sm:flex-row"
          >
            <span>{name}</span>
            <span className="text-neutral-500">CS 5610-09</span>
          </li>
        ))}
      </ul>

      <h3 className="mb-2 mt-6 text-xl font-semibold">GitHub Repositories</h3>
      <ul id="wd-repos" className="border border-neutral-300">
        {REPOS.map((repo) => (
          <li
            key={repo.label}
            className="flex flex-col justify-between gap-1 border-b border-neutral-300 border-l-[3px] border-l-green-600 px-3 py-2 last:border-b-0 sm:flex-row"
          >
            <span>{repo.label}</span>
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="break-all text-red-600 no-underline hover:underline"
            >
              {repo.url}
            </a>
          </li>
        ))}
      </ul>

      <Link
        href="/account/signin"
        id="wd-landing-signin"
        className="mt-6 inline-block rounded bg-red-600 px-4 py-2 text-white no-underline hover:bg-red-700"
      >
        Sign in to Kambaz
      </Link>
    </div>
  );
}
