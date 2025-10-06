// components/Portfolio.jsx
export default function Portfolio({ portfolio, theme }) {
  return (
    <section className="py-20 px-6 text-center" style={{ fontFamily: theme.font }}>
      <h2 className="text-4xl font-bold mb-12" style={{ color: theme.primaryColor }}>
        Portfolio
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {portfolio.map((p, i) => (
          <div key={i} className="rounded overflow-hidden shadow hover:shadow-lg transition">
            <img src={p.image} alt={p.title} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p>{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
