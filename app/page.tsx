import Link from "next/link";

export default function Home() {
  return (
    <main className="flex h-screen items-center justify-center">
      <Link href="/story/1">
        <button className="px-6 py-3 bg-white text-black rounded-xl">
          I have something to say...
        </button>
      </Link>
    </main>
  );
}
