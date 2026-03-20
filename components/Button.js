export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600 text-white"
    >
      {text}
    </button>
  );
}