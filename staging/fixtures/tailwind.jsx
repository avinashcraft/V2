export default function Card() {
  return (
    <div className="bg-gradient-to-r from-violet-500 to-indigo-500 p-6">
      <p className="text-lg">A gradient card</p>
      <div className="shadow-[0_0_48px_rgba(124,58,237,0.55)] rounded">Glow box</div>
      <div className="bg-white text-black p-4">Plain box</div>
    </div>
  );
}
