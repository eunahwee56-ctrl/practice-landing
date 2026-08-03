export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      <header className="flex items-center justify-between px-6 py-5 sm:px-16">
        <span className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50">
          Practice Co.
        </span>
        <nav className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <a href="#features" className="hover:text-black dark:hover:text-zinc-50">
            Features
          </a>
          <a href="#contact" className="hover:text-black dark:hover:text-zinc-50">
            Contact
          </a>
        </nav>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-10 px-6 py-24 text-center sm:px-16">
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-6xl">
          연습용으로 만든 랜딩 페이지
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Next.js와 Tailwind CSS로 만든 간단한 랜딩 페이지입니다. GitHub에 올리고 Vercel로
          배포하는 연습을 위해 만들어졌습니다.
        </p>
        <a
          href="#features"
          className="rounded-full bg-black px-8 py-3 text-base font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          더 알아보기
        </a>
      </main>

      <section
        id="features"
        className="grid grid-cols-1 gap-8 px-6 py-24 sm:grid-cols-3 sm:px-16"
      >
        {[
          {
            title: "빠른 개발",
            desc: "Next.js App Router 기반으로 빠르게 페이지를 만들 수 있어요.",
          },
          {
            title: "간편한 배포",
            desc: "Vercel과 연동해 커밋할 때마다 자동으로 배포돼요.",
          },
          {
            title: "쉬운 스타일링",
            desc: "Tailwind CSS로 클래스 몇 개만으로 디자인이 가능해요.",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="flex flex-col gap-3 rounded-2xl border border-black/[.08] p-6 dark:border-white/[.145]"
          >
            <h3 className="text-xl font-semibold text-black dark:text-zinc-50">
              {feature.title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">{feature.desc}</p>
          </div>
        ))}
      </section>

      <footer
        id="contact"
        className="flex items-center justify-center px-6 py-10 text-sm text-zinc-500 sm:px-16"
      >
        © 2026 Practice Co. Made for practice.
      </footer>
    </div>
  );
}
