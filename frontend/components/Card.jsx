import Link from "next/link";

export default function Card({ title, description, image, actionLabel, href }) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      {image && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-2xl">
          {image}
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 flex-1 text-gray-600">{description}</p>
      {actionLabel && href && (
        <Link
          href={href}
          className="mt-4 font-medium text-indigo-600 hover:text-indigo-800"
        >
          {actionLabel} →
        </Link>
      )}
    </div>
  );
}
