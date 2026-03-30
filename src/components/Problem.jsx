import { TriangleAlert, CloudRain, ShieldAlert } from 'lucide-react';
import './../index.css';

export default function Problem() {
  const problems = [
    {
      icon: <TriangleAlert size={32} color="var(--color-secondary)" />,
      title: "Fragmented Knowledge",
      description: "Agriculture relies heavily on manual decision-making. Farmers struggle to select crops due to variations in soil, seasons, and water availability."
    },
    {
      icon: <CloudRain size={32} color="var(--color-primary)" />,
      title: "Unpredictable Markets",
      description: "Fluctuating market prices and delayed expert advice lead to reduced yields, financial losses, and inefficient use of resources."
    },
    {
      icon: <ShieldAlert size={32} color="#ff3e3e" />,
      title: "Late Disease Detection",
      description: "Pests and diseases are often caught too late. Without an integrated decision-support system, field queries go unanswered in real time."
    }
  ];

  return (
    <section id="problem" className="section-container" style={{ position: 'relative', marginTop: '40px', marginBottom: '40px' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '16px' }}>
          The <span className="text-gradient">Challenge</span>
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
          Existing solutions are either too complex, not localized, or address only single aspects—leaving farmers without real support.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        padding: '20px'
      }}>
        {problems.map((prob, index) => (
          <div key={index} className="glass animate-fade-in-up" style={{
            padding: '40px 30px',
            animationDelay: `${index * 0.2}s`,
            transition: 'transform var(--transition-normal)',
            cursor: 'default'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              width: '70px',
              height: '70px',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              {prob.icon}
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>{prob.title}</h3>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
              {prob.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
