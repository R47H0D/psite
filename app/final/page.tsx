import Link from "next/link";

export default function Final() {
  return (
    <main className="flex h-screen items-center justify-center flex-col gap-6 text-center text-white">

      <h1 className="text-3xl">Will you forgive me? 🥺</h1>

      <div className="flex gap-4">
        
        <Link href="/happy">
          <button className="px-6 py-3 bg-green-500 text-white rounded-xl">
            Yes ❤️
          </button>
        </Link>

        <Link href="/retry">
          <button className="px-6 py-3 bg-red-500 text-white rounded-xl">
            No 😡
          </button>
        </Link>

      </div>

    </main>
  );
}
