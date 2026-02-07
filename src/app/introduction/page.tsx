export default function Introduction() {
  return (
    <section className="py-10 space-y-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-cyan-400">
        Introduction to Mental Health
      </h1>

      <p className="max-w-4xl mx-auto text-center text-gray-200 text-lg">
        Mental health is a vital part of overall well-being. It affects how
        people think, feel, act, and handle stress in everyday situations.
        Understanding mental health helps individuals lead balanced and
        productive lives.
      </p>

      {/* Introduction Content Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-6 rounded-2xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Emotional Well-Being</h2>
          <p>
            Emotional well-being helps individuals understand and manage
            their emotions in a healthy and positive way.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-green-600 via-teal-500 to-cyan-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Psychological Health</h2>
          <p>
            Psychological health supports clear thinking, decision-making,
            and the ability to cope with life’s challenges.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-yellow-500 via-orange-500 to-red-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Social Well-Being</h2>
          <p>
            Social well-being focuses on building healthy relationships and
            feeling connected to others in society.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-cyan-600 via-blue-600 to-indigo-700 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Stress Management</h2>
          <p>
            Learning how to manage stress helps prevent burnout and supports
            long-term mental wellness.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-purple-700 via-fuchsia-600 to-pink-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Self-Awareness</h2>
          <p>
            Self-awareness allows individuals to recognize their strengths,
            weaknesses, and emotional needs.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-teal-600 via-emerald-500 to-green-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Positive Lifestyle</h2>
          <p>
            A positive lifestyle promotes healthy habits that improve both
            mental and physical well-being.
          </p>
        </div>
      </div>
    </section>
  );
}
