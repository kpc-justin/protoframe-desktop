import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-800">
          ProtoFrame Desktop
        </h1>
        <p className="text-xl text-gray-600 mb-12">Choose your platform</p>

        <div className="flex gap-8 justify-center">
          <Link
            href="/mac"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg text-xl font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            🍎 Mac
          </Link>

          <Link
            href="/windows"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg text-xl font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            🪟 Windows
          </Link>
        </div>
      </div>
    </main>
  );
}
