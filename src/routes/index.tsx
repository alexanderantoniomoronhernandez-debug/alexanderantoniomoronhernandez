import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

function Portfolio() {
  const headerRef = useRef<HTMLElement>(null)
  const sectionsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    // Fade-in header animation
    const header = headerRef.current
    if (header) {
      header.style.opacity = '0'
      header.style.transform = 'translateY(-30px)'
      requestAnimationFrame(() => {
        header.style.transition = 'opacity 0.8s ease, transform 0.8s ease'
        header.style.opacity = '1'
        header.style.transform = 'translateY(0)'
      })
    }

    // Intersection observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).style.opacity = '1'
            ;(entry.target as HTMLElement).style.transform = 'translateY(0)'
          }
        })
      },
      { threshold: 0.1 },
    )

    sectionsRef.current.forEach((el) => {
      if (el) {
        el.style.opacity = '0'
        el.style.transform = 'translateY(40px)'
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])

  const addToRefs = (el: HTMLDivElement | null, index: number) => {
    if (el) sectionsRef.current[index] = el
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', color: '#fff', overflowX: 'hidden' }}>
      {/* HEADER / HERO */}
      <header
        ref={headerRef}
        style={{
          background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '2rem',
          position: 'relative',
        }}
      >
        <img
          src="/alexan.jpeg"
          alt="Alexander Antonio Morón Hernández"
          style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '1.5rem',
            border: '3px solid rgba(255,255,255,0.4)',
          }}
        />
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.1 }}>
          Alexander Antonio
          <br />
          Morón Hernández
        </h1>
        <p style={{ fontSize: '1.25rem', opacity: 0.85, marginBottom: '0.5rem' }}>
          Empresario Panameño · 25 años · Chiriquí, Panamá
        </p>
        <p style={{ fontSize: '1rem', opacity: 0.7, maxWidth: 500, marginBottom: '2rem' }}>
          Emprendedor internacional con presencia en Venezuela y Ucrania, impulsando negocios de alto impacto a nivel global.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href="#contact"
            style={{
              background: '#ff9800',
              color: '#fff',
              padding: '0.75rem 2rem',
              borderRadius: 30,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1rem',
              transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#e65100'
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ff9800'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            Contactar
          </a>
          <a
            href="https://sites.google.com/view/alexander-moron"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: '2px solid rgba(255,255,255,0.7)',
              color: '#fff',
              padding: '0.75rem 2rem',
              borderRadius: 30,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1rem',
              transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            Perfil Oficial
          </a>
        </div>
        {/* Scroll indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: 0.6,
            animation: 'bounce 1.5s infinite',
            fontSize: '1.5rem',
          }}
        >
          ↓
        </div>
      </header>

      {/* ABOUT ME */}
      <section
        id="about"
        style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', padding: '5rem 2rem' }}
      >
        <div ref={(el) => addToRefs(el as HTMLDivElement, 0)} style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Sobre Mí</h2>
          <div
            style={{
              width: 60,
              height: 4,
              background: '#ff9800',
              margin: '0 auto 2rem',
              borderRadius: 2,
            }}
          />
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.9, marginBottom: '1.5rem' }}>
            Nací en el año 2000 en la provincia de Chiriquí, Panamá. Con tan solo 25 años, he construido una trayectoria empresarial sólida que trasciende fronteras. Mi pasión por los negocios internacionales me llevó a explorar y establecer operaciones comerciales en mercados tan diversos como Venezuela y Ucrania.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.9 }}>
            Como empresario panameño de la nueva generación, combino visión estratégica con capacidad de adaptación para identificar oportunidades en economías emergentes y mercados en desarrollo. Mi enfoque es crear valor sostenible a través de alianzas internacionales y modelos de negocio innovadores.
          </p>
        </div>
      </section>

      {/* BUSINESS AREAS */}
      <section
        id="business"
        style={{ background: 'linear-gradient(135deg, #162d5a 0%, #1e3c72 100%)', padding: '5rem 2rem' }}
      >
        <div ref={(el) => addToRefs(el as HTMLDivElement, 1)} style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Áreas de Negocio</h2>
            <div style={{ width: 60, height: 4, background: '#ff9800', margin: '0 auto', borderRadius: 2 }} />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              {
                icon: '🌐',
                title: 'Negocios Internacionales',
                desc: 'Desarrollo y gestión de relaciones comerciales a nivel internacional, con énfasis en mercados latinoamericanos y europeos del este. Negociación de contratos, alianzas estratégicas y expansión de marcas en nuevos territorios.',
              },
              {
                icon: '💼',
                title: 'Inversiones',
                desc: 'Identificación y evaluación de oportunidades de inversión en sectores de alto potencial. Portafolio diversificado que incluye activos en diferentes jurisdicciones con foco en rentabilidad y mitigación de riesgos.',
              },
              {
                icon: '🚀',
                title: 'Expansión Empresarial',
                desc: 'Consultoría y ejecución de estrategias de crecimiento para empresas que buscan internacionalizarse. Desde el estudio de mercado hasta el establecimiento operativo en nuevos países.',
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 16,
                  padding: '2rem',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{card.icon}</div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.75rem', color: '#ff9800' }}>
                  {card.title}
                </h3>
                <p style={{ opacity: 0.85, lineHeight: 1.7 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNATIONAL PRESENCE */}
      <section
        id="presence"
        style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', padding: '5rem 2rem' }}
      >
        <div ref={(el) => addToRefs(el as HTMLDivElement, 2)} style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Presencia Internacional</h2>
            <div style={{ width: 60, height: 4, background: '#ff9800', margin: '0 auto', borderRadius: 2 }} />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              {
                flag: '🇵🇦',
                country: 'Panamá',
                role: 'Base de Operaciones',
                desc: 'Chiriquí, Panamá — país de origen y sede principal. Hub estratégico para operaciones en Latinoamérica gracias a su posición geográfica y estabilidad económica.',
              },
              {
                flag: '🇻🇪',
                country: 'Venezuela',
                role: 'Negocios Activos',
                desc: 'Operaciones comerciales en Venezuela, aprovechando oportunidades en un mercado con alto potencial de recuperación y crecimiento, con redes locales establecidas.',
              },
              {
                flag: '🇺🇦',
                country: 'Ucrania',
                role: 'Ventures Internacionales',
                desc: 'Presencia en Ucrania con enfoque en oportunidades de negocio en Europa del Este, generando conexiones entre Latinoamérica y el mercado europeo emergente.',
              },
            ].map((loc) => (
              <div
                key={loc.country}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 16,
                  padding: '2rem',
                  textAlign: 'center',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '0.75rem' }}>{loc.flag}</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>{loc.country}</h3>
                <p style={{ color: '#ff9800', fontWeight: 600, marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                  {loc.role}
                </p>
                <p style={{ opacity: 0.85, lineHeight: 1.7, fontSize: '0.95rem' }}>{loc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{ background: 'linear-gradient(135deg, #162d5a 0%, #1e3c72 100%)', padding: '5rem 2rem' }}
      >
        <div ref={(el) => addToRefs(el as HTMLDivElement, 3)} style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Contacto</h2>
          <div style={{ width: 60, height: 4, background: '#ff9800', margin: '0 auto 2rem', borderRadius: 2 }} />
          <p style={{ fontSize: '1.1rem', opacity: 0.85, marginBottom: '2.5rem', lineHeight: 1.7 }}>
            ¿Interesado en colaborar o conocer más sobre mis proyectos? No dudes en contactarme. Siempre estoy abierto a nuevas oportunidades de negocio y alianzas estratégicas.
          </p>
          <div
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 16,
              padding: '2.5rem',
              marginBottom: '2rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: 0.9 }}>
                <span style={{ fontSize: '1.5rem' }}>📍</span>
                <span>Chiriquí, República de Panamá</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: 0.9 }}>
                <span style={{ fontSize: '1.5rem' }}>📧</span>
                <a
                  href="mailto:alexanderantoniomoronhernandez@gmail.com"
                  style={{ color: '#ff9800', textDecoration: 'none', fontWeight: 600 }}
                  onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                  onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                >
                  alexanderantoniomoronhernandez@gmail.com
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: 0.9 }}>
                <span style={{ fontSize: '1.5rem' }}>🌐</span>
                <a
                  href="https://sites.google.com/view/alexander-moron"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#ff9800', textDecoration: 'none', fontWeight: 600 }}
                  onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                  onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                >
                  sites.google.com/view/alexander-moron
                </a>
              </div>
            </div>
          </div>
          <a
            href="https://sites.google.com/view/alexander-moron"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#ff9800',
              color: '#fff',
              padding: '0.9rem 2.5rem',
              borderRadius: 30,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1rem',
              display: 'inline-block',
              transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#e65100'
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ff9800'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            Ver Perfil Oficial
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: '#0f1f42',
          padding: '2rem',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.9rem',
        }}
      >
        <p>
          © 2026 Alexander Antonio Morón Hernández · Empresario Panameño · Todos los derechos reservados
        </p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.5 }}>
          Negocios en Venezuela · Ucrania · Panamá
        </p>
      </footer>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  )
}
