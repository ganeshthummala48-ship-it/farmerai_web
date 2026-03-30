import { Sprout, LineChart, Leaf, Bot, CheckCircle2 } from 'lucide-react';
import './../index.css';

export default function Features() {
  const features = [
    {
      icon: <Sprout size={28} color="var(--color-secondary)" />,
      title: "Crop Recommendation",
      desc: "Predict and recommend suitable crops based on soil type, season, and rainfall/water availability."
    },
    {
      icon: <LineChart size={28} color="var(--color-primary)" />,
      title: "Market Insights",
      desc: "Provide real-time market price insights to support profitable selling decisions."
    },
    {
      icon: <Leaf size={28} color="#20C997" />,
      title: "Disease Detection",
      desc: "Detect crop diseases from images and suggest appropriate pest and disease management practices."
    },
    {
      icon: <Bot size={28} color="#A0B9AE" />,
      title: "AI Assistant",
      desc: "Act as an AI assistant to answer farmers' queries related to farming activities."
    }
  ];

  return (
    <section id="features" className="section-container" style={{ padding: '100px 24px', background: 'radial-gradient(ellipse at center, rgba(32, 201, 151, 0.05) 0%, transparent 70%)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', alignItems: 'center' }}>
        
        {/* Left Side: Text and Image Placeholder */}
        <div style={{ flex: '1 1 400px' }} className="animate-fade-in-up">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-secondary)', fontWeight: 600, marginBottom: '16px' }}>
            <CheckCircle2 size={20} />
            <span>The Solution</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '24px' }}>
            Meet <span className="text-gradient">FarmerAi</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem', marginBottom: '32px' }}>
            An intelligent, localized AI-based agricultural assistant designed to bridge the gap and put expert knowledge directly in your hands.
          </p>
          <div className="glass" style={{
            padding: '3px',
            borderRadius: '24px',
            transform: 'perspective(1000px) rotateY(5deg)',
            boxShadow: 'var(--glow-primary)'
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.5)',
              borderRadius: '20px',
              padding: '40px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.05)'
            }}>
              <Sprout size={64} className="animate-float" style={{ color: 'var(--color-primary)', margin: '0 auto 20px' }} />
              <div style={{ fontSize: '0.9rem', color: '#A0B9AE' }}>AI Analyzing Soil...</div>
            </div>
          </div>
        </div>

        {/* Right Side: Features Grid */}
        <div style={{ flex: '2 1 500px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {features.map((item, idx) => (
            <div key={idx} className="glass" style={{
              padding: '32px 24px',
              transition: 'all var(--transition-normal)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 240, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
              e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
            }}
            >
              <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                opacity: 0.1,
                transform: 'scale(3)'
              }}>
                {item.icon}
              </div>
              <div style={{
                marginBottom: '20px',
                display: 'inline-block',
                padding: '12px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '16px'
              }}>
                {item.icon}
              </div>
              <h4 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>{item.title}</h4>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
