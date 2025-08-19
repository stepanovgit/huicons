import { useEffect, useState } from "react";

export default function App() {
  const [illustrations, setIllustrations] = useState([]);

  useEffect(() => {
    async function loadIllustrations() {
      try {
        const ctx = require.context(
          "../content/illustrations",
          false,
          /\.json$/
        );
        const data = ctx.keys().map((key) => ctx(key));
        setIllustrations(data);
      } catch (err) {
        console.error("Ошибка загрузки:", err);
      }
    }
    loadIllustrations();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <h1 className="text-2xl font-bold mb-6">Библиотека иллюстраций</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {illustrations.map((item, idx) => (
          <div
            key={idx}
            className="border rounded-2xl p-3 transition duration-300 transform hover:scale-105 
              dark:hover:border-yellow-400 hover:border-blue-900 
              dark:hover:shadow-yellow-400/40 hover:shadow-blue-900/40"
          >
            <img
              src={item.image}
              alt={item.title}
              className="rounded-lg mb-3 w-full object-contain"
            />
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {item.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
