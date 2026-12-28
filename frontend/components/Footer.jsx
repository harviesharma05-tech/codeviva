import Link from "next/link";

const socials = ["GH", "IN", "X"];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
        <p className="text-sm text-gray-600">
          © 2026 CodeViva. All rights reserved.
        </p>
        <ul className="flex gap-4 text-sm">
          <li>
            <Link href="/about" className="text-gray-600 hover:text-indigo-600">
              About
            </Link>
          </li>
          <li>
            <Link href="/login" className="text-gray-600 hover:text-indigo-600">
              Login
            </Link>
          </li>
          <li>
            <Link href="#" className="text-gray-600 hover:text-indigo-600">
              Privacy
            </Link>
          </li>
        </ul>
        <div className="flex gap-2">
          {socials.map((s) => (
            <a
              key={s}
              href="#"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold text-gray-700 hover:bg-indigo-100"
              aria-label={s}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
