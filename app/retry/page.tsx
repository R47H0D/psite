import Link from "next/link";

export default function Retry() {
  return (
    <main className="flex h-screen items-center justify-center flex-col gap-6 text-center text-white">

      <h1 className="text-2xl">
        Okay… I deserve that 😭
      </h1>

      <p>But please listen one more time…</p>

      <Link href="/story/3">
        <button className="px-6 py-3 bg-white text-black rounded-xl">
          Try again
        </button>
      </Link>

    </main>
  );
}
