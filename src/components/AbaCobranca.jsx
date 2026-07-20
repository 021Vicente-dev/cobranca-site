import React from 'react';
import { CheckCircle2, MessageCircle, DollarSign, Wallet } from 'lucide-react';

export default function AbaCobranca({ subAba, setSubAba, militares, gerarLink, onPagar }) {
  return (
    <div style={{ color: 'white' }}>
      {/* SELETOR INTERNO SUB-ABA */}
      <div style={{ display: 'flex', backgroundColor: 'rgba(15, 23, 42, 0.6)', borderRadius: '14px', padding: '4px', marginBottom: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <button 
          onClick={() => setSubAba('pendentes')} 
          style={{ flex: 1, padding: '12px', border: 'none', borderRadius: '10px', background: subAba === 'pendentes' ? 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)' : 'transparent', color: subAba === 'pendentes' ? 'white' : '#94a3b8', fontWeight: '700', fontSize: '13px', cursor: 'pointer', textTransform: 'uppercase', transition: '0.2s' }}
        >
          🚨 Devedores
        </button>
        <button 
          onClick={() => setSubAba('pagos')} 
          style={{ flex: 1, padding: '12px', border: 'none', borderRadius: '10px', background: subAba === 'pagos' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'transparent', color: subAba === 'pagos' ? '#090d16' : '#94a3b8', fontWeight: '700', fontSize: '13px', cursor: 'pointer', textTransform: 'uppercase', transition: '0.2s' }}
        >
          💰 Contas Pagas
        </button>
      </div>

      {subAba === 'pendentes' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {militares.filter(m => m.totalDevidoPendente > 0).length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '16px' }}>
              <p style={{ margin: 0, fontWeight: '600' }}>Tudo limpo! Nenhum devedor na lista. 🤝</p>
            </div>
          )}
          {militares.filter(m => m.totalDevidoPendente > 0).map(militar => (
            <div key={militar.id} style={{ backgroundColor: 'rgba(30, 41, 59, 0.4)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(239, 68, 68, 0.2)', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0', color: '#ffffff', fontSize: '18px', fontWeight: '700' }}>{militar.nome}</h4>
                  <span style={{ color: '#94a3b8', fontSize: '13px' }}>Volume de Consumo: <strong style={{ color: '#f59e0b' }}>{militar.totalSalgadosPendentes} un</strong></span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '22px', fontWeight: '800', color: '#f87171' }}>R$ {militar.totalDevidoPendente},00</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a href={gerarLink(militar)} target="_blank" rel="noopener noreferrer" style={{ flex: 1.5, background: '#25D366', color: 'white', padding: '12px', borderRadius: '10px', fontWeight: '700', fontSize: '14px', textDecoration: 'none', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <MessageCircle size={16} /> Disparar Cobrança
                </a>
                <button onClick={() => onPagar(militar.id)} style={{ flex: 1, background: '#1e293b', color: '#10b981', padding: '12px', border: '1px solid #10b981', borderRadius: '10px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} /> Quitar Conta
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {militares.filter(m => m.totalPagoValor > 0).length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '16px' }}>
              <p style={{ margin: 0, fontWeight: '600' }}>Ainda sem registros de faturamento. 📈</p>
            </div>
          )}
          {militares.filter(m => m.totalPagoValor > 0).map(militar => (
            <div key={militar.id} style={{ backgroundColor: 'rgba(30, 41, 59, 0.3)', padding: '16px 20px', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: '0 0 4px 0', color: '#ffffff', fontSize: '16px', fontWeight: '700' }}>{militar.nome}</h4>
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>Total quitado: {militar.totalSalgadosPagos} salgados</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '18px', fontWeight: '800', color: '#10b981' }}>+ R$ {militar.totalPagoValor},00</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
