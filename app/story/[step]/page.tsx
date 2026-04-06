"use client";

import TypingText from "@/components/TypingText";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function Story() {
  const params = useParams();

  // 🔥 FIX: force string
  const step = Array.isArray(params?.step)
    ? params.step[0]
    : params?.step;

  return (
    <main className="flex h-screen items-center justify-center flex-col gap-6 text-center text-white bg-gradient-to-b from-black to-gray-900">


      {/* STEP 1 */}
      {step === "1" && (
        <>
          <h1 className="text-2xl">Hey... I want to tell you something</h1>
          <Link href="/story/2">
            <button className="px-4 py-2 bg-white text-black rounded">
              Next
            </button>
          </Link>
        </>
      )}

      {/* STEP 2 */}
      {step === "2" && (
        <>
          <h1 className="text-2xl">I made a mistake 😔</h1>
          <Link href="/story/3">
            <button className="px-4 py-2 bg-white text-black rounded">
              Continue
            </button>
          </Link>
        </>
      )}

      {/* STEP 3 */}
      {step === "3" && (
        <>
          <TypingText text="I am really really so sorry chiku 😭🥺💔" />

          {/* 🔥 GIF added back */}
          <img
            src="/gifs/sorry.gif"
            alt="sorry"
            className="w-64 rounded-xl shadow-lg"
          />

          <Link href="/final">
            <button className="px-4 py-2 bg-white text-black rounded">
              One last thing
            </button>
          </Link>
        </>
      )}

    </main>
  );
}
