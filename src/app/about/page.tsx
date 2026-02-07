export default function About() {
  return (
    <div className="grid md:grid-cols-2 gap-8 py-10">
      <img src="/n1.jpeg" className="rounded-2xl shadow-xl" />
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">What is Mental Health?</h2>
        <p>
          Mental health includes emotional, psychological, and social
          well-being. It affects how we think, feel, act, and handle stress.
        </p>
        <p>
          Good mental health helps people cope with daily challenges,
          perform better at work or school, and maintain healthy relationships.
        </p>
      </div>
    </div>
  );
}
