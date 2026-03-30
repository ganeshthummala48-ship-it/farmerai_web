import { ArrowRight, Sparkles } from 'lucide-react';
import './../index.css';

const FORM_LINK = "https://drive.google.com/file/d/1-0k83a2rnvPRnN2QPBfcPJ19_k4VoSUu/view";

export default function Hero() {
  return (
    <section className="hero-section" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 24px 60px',
      overflow: 'hidden'
    }}>
      {/* Background Glows */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '20%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        zIndex: -1
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(32, 201, 151, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        zIndex: -1
      }}></div>

      <div className="section-container animate-fade-in-up" style={{ textAlign: 'center', zIndex: 1, maxWidth: '900px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          padding: '8px 16px',
          borderRadius: '50px',
          marginBottom: '24px',
          color: 'var(--color-text-secondary)',
          fontSize: '0.9rem',
          fontWeight: 500
        }}>
          <Sparkles size={16} color="var(--color-primary)" />
          <span>The Future of Agriculture is Here</span>
        </div>
        
        <h1 style={{
          fontSize: 'clamp(3rem, 6vw, 5rem)',
          letterSpacing: '-2px',
          marginBottom: '24px'
        }}>
          Empowering Agriculture with <span className="text-gradient">AI</span>
        </h1>
        
        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
          color: 'var(--color-text-secondary)',
          maxWidth: '800px',
          margin: '0 auto 40px',
          lineHeight: '1.8'
        }}>
          A unified AI-driven platform that empowers farmers with data-driven insights, 
          timely recommendations, and expert-level guidance to improve productivity, 
          reduce risk, and increase profitability.
        </p>

        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <a href={FORM_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Download APK
            <ArrowRight size={20} />
          </a>
          <a href="#features" className="btn btn-secondary">
            Discover Features
          </a>
        </div>
      </div>
    </section>
  );
}
