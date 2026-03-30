import { ArrowRight } from 'lucide-react';
import './../index.css';

const FORM_LINK = "https://drive.google.com/file/d/1-0k83a2rnvPRnN2QPBfcPJ19_k4VoSUu/view";

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-bg-secondary)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      marginTop: '100px'
    }}>
      <div className="section-container">
        
        {/* Main CTA Block */}
        <div className="glass animate-fade-in-up" style={{
          padding: '60px 40px',
          textAlign: 'center',
          background: 'linear-gradient(180deg, rgba(32, 201, 151, 0.1) 0%, rgba(10, 28, 20, 0.8) 100%)',
          marginBottom: '80px',
          boxShadow: '0 20px 40px rgba(0, 240, 255, 0.05)'
        }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '24px' }}>
            Ready to Transform Your <span className="text-gradient">Farming?</span>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
            Join the agricultural revolution today. Download the FarmerAi APK and get instant access to market insights, crop recommendations, and intelligent disease detection.
          </p>
          <a href={FORM_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '20px 40px', fontSize: '1.2rem' }}>
            Get FarmerAi Now
            <ArrowRight size={24} />
          </a>
        </div>

        {/* Footer Bottom Setup */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          color: 'var(--color-text-secondary)'
        }}>
          <p>&copy; {new Date().getFullYear()} FarmerAi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
