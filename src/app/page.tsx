import RGBButton from "@/app/components/RGBButton";

export default function Home() {
  return (
    <section className="text-center space-y-8 py-10">
      <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-cyan-400">
        Importance of Mental Health
      </h1>

      <p className="max-w-3xl mx-auto text-lg text-gray-200">
        Mental health is essential for emotional balance, productivity,
        healthy relationships, and overall quality of life.
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        <RGBButton text="Latest" />
        <RGBButton text="Advanced" />
        <RGBButton text="Wellness" />
      </div>
    </section>
  );
}
