export default function Directions() {
  return (
    <section className="py-10 space-y-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-cyan-400">
        Directions & Guidance
      </h1>

      <p className="max-w-4xl mx-auto text-center text-gray-200 text-lg">
        These directions are designed to help individuals maintain good
        mental health, reduce stress, and build emotional resilience in
        everyday life.
      </p>

      {/* Direction Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-6 rounded-2xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Maintain Daily Routine</h2>
          <p>
            Follow a structured daily schedule including proper sleep,
            balanced meals, and regular physical activity.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-green-600 via-teal-500 to-cyan-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Practice Mindfulness</h2>
          <p>
            Engage in meditation, deep breathing, or yoga to improve focus
            and reduce anxiety.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-yellow-500 via-orange-500 to-red-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Stay Connected</h2>
          <p>
            Maintain healthy relationships with friends, family, and
            community members.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-cyan-600 via-blue-600 to-indigo-700 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Limit Screen Time</h2>
          <p>
            Balance technology use to avoid digital fatigue and mental
            burnout.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-purple-700 via-fuchsia-600 to-pink-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Seek Professional Help</h2>
          <p>
            Consult counselors or mental health professionals when stress
            becomes overwhelming.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-teal-600 via-emerald-500 to-green-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Self-Care Activities</h2>
          <p>
            Engage in hobbies, creative activities, and relaxation to
            improve emotional well-being.
          </p>
        </div>
      </div>
    </section>
  );
}
