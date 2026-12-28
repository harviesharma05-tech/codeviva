import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-indigo-50 px-4 py-16 text-center sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          Know your code. Ace your viva.
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Upload your project and let an AI examiner ask questions from your own
          code, find your weak topics and help you practise them.
        </p>
        <Link
          href="/login"
          className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          Start a mock viva
        </Link>
      </div>
    </section>
  );
}
