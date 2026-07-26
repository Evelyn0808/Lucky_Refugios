import Link from 'next/link';

export default function Home() {
  return (
    <>
      <header style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--color-bg-white)', boxShadow: 'var(--shadow-soft)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h2>Fundación Lucky Bienestar Animal</h2>
        </div>
        <nav>
          <ul style={{ display: 'flex', gap: '20px' }}>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/catalog">Nuestros animales</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </nav>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link href="/login" className="btn-secondary">Iniciar Sesión</Link>
          <Link href="/donaciones" className="btn-primary">Donar Ahora</Link>
        </div>
      </header>

      <section style={{ textAlign: 'center', padding: '100px 20px', background: 'linear-gradient(to bottom, #fff, #f0f0f0)' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Dale una segunda oportunidad...</h1>
        <p style={{ maxWidth: '600px', margin: '0 auto 40px auto', fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
          Miles de animales están esperando un hogar lleno de amor. Únete a nuestra comunidad y cambia una vida hoy mismo. Tu ayuda hace la diferencia.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <Link href="/catalog" className="btn-primary" style={{ padding: '15px 30px', fontSize: '1.1rem' }}>Adoptar Ahora</Link>
        </div>
      </section>
    </>
  );
}
