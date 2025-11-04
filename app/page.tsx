import Counter from "./components/Counter";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center ">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Counter
        </h1>
        <Counter />
      </div>
    </main>
  );
}
