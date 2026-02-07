export default function RGBButton({ text }: { text: string }) {
  return (
    <button className="px-6 py-3 rounded-2xl font-bold bg-[linear-gradient(90deg,red,orange,yellow,green,cyan,blue,violet)] bg-size-[400%_400%] animate-[gradient_6s_ease_infinite] hover:scale-110 transition">
      {text}
    </button>
  );
}
