"use client";
export default function ErrorPage({ error, reset }) {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-white">
        <div className="text-center">

            <h1 className="text-4xl font-bold text-[#087F8C]">Something went wrong!</h1>
            <p className="mt-4 text-lg text-slate-500">{error.message}</p>
            <button
                onClick={() => reset()}
                className="mt-6 rounded-lg bg-[#087F8C] px-4 py-2 text-white transition hover:bg-[#39A98A]"
            >
                Try Again
            </button>
        </div>
    </div>
  );
}