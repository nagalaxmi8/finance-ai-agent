import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-6">
        Finance AI Agent
      </h1>

      <button
        onClick={() => router.push("/dashboard")}
        className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600"
      >
        Go to Dashboard
      </button>
    </div>
  );
}