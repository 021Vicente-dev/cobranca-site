import React from 'react';
import { ShieldCheck, Pizza } from 'lucide-react';

export default function Login({ email, setEmail, senha, setSenha, onLogin, loading }) {
  return (
    <div style={{ 
      display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', 
      backgroundColor: '#090d16', padding: '20px', boxSizing: 'border-box',
      fontFamily: '"Inter", system-ui, sans-serif',
      backgroundImage: 'radial-gradient(circle at 50% 50%, #14281d 0%, #090d16 100%)'
    }}>
      <div style={{ 
        width: '100%', maxWidth: '390px', backgroundColor: 'rgba(30, 41, 59, 0.5)', 
        backdropFilter: 'blur(16px)', borderRadius: '24px', padding: '40px 32px',
        boxSizing: 'border-box', border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 20px 40px -15px rgba(0,0,0,0.7)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            width: '60px', height: '60px', borderRadius: '16px', 
            backgroundColor: '#10b981', display: 'flex', justifyContent: 'center', 
            alignItems: 'center', margin: '0 auto 16px', boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)'
          }}>
            <Pizza size={28} color="#090d16" />
          </div>
          <h2 style={{ color: '#ffffff', margin: '0 0 6px 0', fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px' }}>Quartel Comando</h2>
          <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>Insira suas credenciais de operador</p>
        </div>

        <form onSubmit={onLogin}>
          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Identificação (E-mail)</label>
            <input 
              type="email" placeholder="operador@cantina.com" value={email} onChange={e => setEmail(e.target.value)} required 
              style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', backgroundColor: 'rgba(15, 23, 42, 0.6)', color: 'white', fontSize: '15px', outline: 'none' }} 
            />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Senha de Segurança</label>
            <input 
              type="password" placeholder="••••••••" value={senha} onChange={e => setSenha(e.target.value)} required 
              style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', backgroundColor: 'rgba(15, 23, 42, 0.6)', color: 'white', fontSize: '15px', outline: 'none' }} 
            />
          </div>

          <button 
            type="submit" disabled={loading} 
            style={{ 
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#090d16', 
              padding: '15px', border: 'none', borderRadius: '12px', width: '100%', 
              fontWeight: '700', fontSize: '16px', cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)', transition: '0.2s'
            }}
          >
            {loading ? 'Autenticando...' : 'Acessar Terminal'}
          </button>
        </form>
      </div>
    </div>
  );
}
