import { home } from "@/content/site";

// Placeholder until Task 02 builds the real home page.
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-white">{home.heading}</h1>
    </main>
  );
}
