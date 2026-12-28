import Hero from "@/components/Hero";
import Card from "@/components/Card";

const features = [
  {
    title: "Upload your project",
    description: "Submit a ZIP of your JavaScript project. Your code is only read, never run.",
    image: "📁",
    actionLabel: "Get started",
    href: "/login",
  },
  {
    title: "Take a mock viva",
    description: "The AI asks questions from your own code, with follow-ups on your answers.",
    image: "🎤",
    actionLabel: "See dashboard",
    href: "/dashboard",
  },
  {
    title: "Fix weak topics",
    description: "See which topics you are weak in and practise them with new questions.",
    image: "📈",
    actionLabel: "Learn more",
    href: "/about",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
          How CodeViva helps
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} {...f} />
          ))}
        </div>
      </section>
    </>
  );
}
