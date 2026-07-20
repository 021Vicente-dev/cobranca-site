import React from 'react';
import { Pizza, Calendar, Clock } from 'lucide-react';

export default function AbaHistorico({ historico }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {historico.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '16px' }}>
          <p style={{ margin: 0, fontWeight: '600' }}>Nenhum despacho de alimento registrado.</p>
        </div>
      )}
      {historico.map(venda => (
        <div key={venda.id} style={{ backgroundColor: 'rgba(30, 41, 59, 0.2)', padding: '14px 18px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#1e293b', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Pizza size={20} color={venda.pago ? '#10b981' : '#f59e0b'} />
            </div>
            <div>
              <strong style={{ color: '#ffffff', fontSize: '15px', display: 'block', fontWeight: '700' }}>{venda.militares?.nome || 'Militar Desincorporado'}</strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px', color: '#64748b', fontSize: '12px', fontWeight: '500' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} /> {new Date(venda.created_at).toLocaleDateString('pt-BR')}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {new Date(venda.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '16px', fontWeight: '800', color: '#ffffff', display: 'block' }}>R$ {venda.valor_total},00</span>
            <span style={{ fontSize: '10px', padding: '3px 8px', borderRadius: '6px', fontWeight: '800', letterSpacing: '0.3px', marginTop: '6px', display: 'inline-block', backgroundColor: venda.pago ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: venda.pago ? '#10b981' : '#f87171' }}>
              {venda.pago ? 'QUITADO' : 'LANÇADO'}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
