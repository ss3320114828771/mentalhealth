export default function Suggestions() {
  return (
    <section className="py-10 space-y-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-cyan-400">
        Suggestions for Better Mental Health
      </h1>

      <p className="max-w-4xl mx-auto text-center text-gray-200 text-lg">
        These suggestions help individuals improve mental well-being,
        maintain emotional balance, and develop healthy habits for
        everyday life.
      </p>

      {/* Suggestion Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-6 rounded-2xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Regular Exercise</h2>
          <p>
            Engage in physical activities like walking, yoga, or sports
            to reduce stress and improve mood.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-green-600 via-teal-500 to-cyan-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Healthy Eating</h2>
          <p>
            Maintain a balanced diet rich in nutrients to support brain
            health and emotional stability.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-yellow-500 via-orange-500 to-red-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Adequate Sleep</h2>
          <p>
            Get enough sleep daily to help the mind recover and function
            effectively.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-cyan-600 via-blue-600 to-indigo-700 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Open Communication</h2>
          <p>
            Share thoughts and feelings with trusted people to reduce
            emotional burden.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-purple-700 via-fuchsia-600 to-pink-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Mind Relaxation</h2>
          <p>
            Practice meditation, deep breathing, or listening to music
            to calm the mind.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-teal-600 via-emerald-500 to-green-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Seek Help When Needed</h2>
          <p>
            Do not hesitate to seek professional help when mental stress
            becomes difficult to manage.
          </p>
        </div>
      </div>
    </section>
  );
}
