// components/Testimonials.jsx
export default function Testimonials({ testimonials, theme }) {
  return (
    <section className="py-20 px-6 text-center" style={{ fontFamily: theme.font }}>
      <h2 className="text-4xl font-bold mb-12" style={{ color: theme.primaryColor }}>
        Lo que dicen nuestros clientes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="p-6 bg-white rounded shadow">
            {t.avatar && <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full mx-auto mb-4" />}
            <p className="italic mb-2">"{t.text}"</p>
            <p className="font-bold">{t.name}</p>
            <p className="text-sm">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
