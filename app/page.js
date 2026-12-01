import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex justify-center items-center p-4 bg-white">
      <div className="w-full max-w-md flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Multi-step form
        </h1>

        <Link
          href="/register"
          className="w-full flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 hover:bg-slate-50 transition-all"
        >
          <p className="text-base font-semibold text-slate-800">
            🎄 Pinecone-д бүртгүүлэх
          </p>
          <p className="text-xs text-slate-400">Register</p>
        </Link>

        <Link
          href="/pinetour"
          className="w-full flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 hover:bg-slate-50 transition-all"
        >
          <p className="text-base font-semibold text-slate-800">✈️ PineTour</p>
          <p className="text-xs text-slate-400">Сурагчийн даалгаврын хэсэг</p>
        </Link>
      </div>
    </main>
  );
}
