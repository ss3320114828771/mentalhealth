export default function Customers() {
  return (
    <section className="py-10 space-y-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-cyan-400">
        Our Customers & Community
      </h1>

      <p className="max-w-4xl mx-auto text-center text-gray-200 text-lg">
        Our mental health initiative supports students, professionals,
        educators, and families. We focus on building a healthy and
        emotionally balanced community through awareness and support.
      </p>

      {/* Customer Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-6 rounded-2xl bg-linear-to-br from-purple-700 via-pink-600 to-indigo-700 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Students</h2>
          <p>
            Helping students manage academic stress, anxiety, and emotional
            challenges through mental health education.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-cyan-600 via-blue-600 to-indigo-700 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Working Professionals</h2>
          <p>
            Supporting professionals in achieving work-life balance and
            improving productivity through mental wellness practices.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-green-600 via-teal-500 to-blue-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Families</h2>
          <p>
            Encouraging healthy communication, emotional support, and
            understanding within families.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-yellow-500 via-orange-500 to-red-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Teachers & Educators</h2>
          <p>
            Empowering educators with tools to support students’ mental and
            emotional well-being.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Healthcare Workers</h2>
          <p>
            Promoting self-care and stress management for frontline and
            healthcare professionals.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-br from-red-600 via-rose-600 to-pink-700 shadow-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">Online Community</h2>
          <p>
            Building a safe digital space where individuals can share,
            connect, and support each other.
          </p>
        </div>
      </div>
    </section>
  );
}
