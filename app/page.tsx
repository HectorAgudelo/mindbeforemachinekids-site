import Image from "next/image";
import { footer, home } from "@/content/site";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-8 px-6 py-12 text-center md:flex-row md:gap-14 md:px-10 md:py-16 md:text-left">
        <div className="w-full max-w-xs shrink-0 md:max-w-sm">
          <Image
            src="/book-01-cover-en.png"
            alt={home.coverAlt}
            width={1275}
            height={1650}
            preload
            fetchPriority="high"
            className="h-auto w-full rounded-2xl border border-mist/20 shadow-2xl"
          />
        </div>
        <div className="flex max-w-xl flex-col items-center gap-6 md:items-start">
          <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-white md:text-4xl lg:text-5xl">
            {home.title}
          </h1>
          <p className="text-base leading-relaxed text-mist md:text-lg">
            {home.description}
          </p>
          <p className="inline-block rounded-full border border-yellow/40 bg-navy-light px-5 py-2 text-base font-semibold text-yellow-soft">
            {home.availability}
          </p>
        </div>
      </main>
      <footer className="border-t border-navy-light px-6 py-6 text-center text-sm text-mist">
        {footer.copyright}
      </footer>
    </div>
  );
}
