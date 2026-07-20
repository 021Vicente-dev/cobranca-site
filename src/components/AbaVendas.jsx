import React from 'react';
import { Pizza, UserPlus, Plus, Minus } from 'lucide-react';

export default function AbaVendas({ militares, militarSel, setMilitarSel, qtd, setQtd, onVenda, nome, setNome, whatsapp, setWhatsapp, onCadastro }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* OPERAÇÃO DE LANÇAMENTO */}
      <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.3)', padding: '24px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <h3 style={{ margin: '0 0 20px 0', color: '#ffffff', fontSize: '18px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Pizza size={20} color="#f59e0b" /> Registrar Saída de Item
        </h3>
        <form onSubmit={onVenda}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Operador / Comprador</label>
            <select value={militarSel} onChange={e => setMilitarSel(e.target.value)} required style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: '#0f172a', fontSize: '15px', color: 'white', outline: 'none' }}>
              <option value="">Selecione o militar militar...</option>
              {militares.map(m => <option key={m.id} value={m.id}>{m.nome}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Volume (Salgados)</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button type="button" onClick={() => setQtd(Math.max(1, qtd - 1))} style={{ width: '48px', height: '48px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: '#1e293b', fontSize: '20px', color: 'white', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Minus size={16} /></button>
              <input type="number" value={qtd} readOnly style={{ flex: 1, height: '48px', border: 'none', background: 'transparent', textAlign: 'center', fontSize: '20px', fontWeight: '800', color: 'white' }} />
              <button type="button" onClick={() => setQtd(qtd + 1)} style={{ width: '48px', height: '48px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: '#1e293b', fontSize: '20px', color: 'white', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Plus size={16} /></button>
            </div>
          </div>
          <button type="submit" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white', padding: '15px', border: 'none', borderRadius: '12px', width: '100%', fontWeight: '700', fontSize: '16px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(245, 158, 11, 0.2)' }}>
            Confirmar Despacho (R$ {qtd * 8},00)
          </button>
        </form>
      </div>

      {/* CADASTRO DE MILITAR */}
      <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.2)', padding: '24px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.03)' }}>
        <h3 style={{ margin: '0 0 16px 0', color: '#ffffff', fontSize: '16px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UserPlus size={18} color="#94a3b8" /> Alistar Novo Militar
        </h3>
        <form onSubmit={onCadastro}>
          <input type="text" placeholder="Posto/Grad + Nome (Ex: Ten Vicente)" value={nome} onChange={e => setNome(e.target.value)} required style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#0f172a', color: 'white', fontSize: '15px', marginBottom: '12px', outline: 'none' }} />
          <input type="text" placeholder="WhatsApp (Apenas números com DDD)" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} required style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#0f172a', color: 'white', fontSize: '15px', marginBottom: '16px', outline: 'none' }} />
          <button type="submit" style={{ background: '#334155', color: '#e2e8f0', padding: '12px', border: 'none', borderRadius: '10px', width: '100%', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}>
            Injetar na Base de Dados
          </button>
        </form>
      </div>
    </div>
  );
}
