import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Login from './Login';
import AbaCobranca from './components/AbaCobranca';
import AbaVendas from './components/AbaVendas';
import AbaHistorico from './components/AbaHistorico';
import { LogOut, Pizza, CircleDollarSign, History } from 'lucide-react';

export default function App() {
  const [session, setSession] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginSenha, setLoginSenha] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);

  const [subAbaCobranca, setSubAbaCobranca] = useState('pendentes');
  const [militares, setMilitares] = useState([]);
  const [historicoVendas, setHistoricoVendas] = useState([]);
  
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [militarSelecionado, setMilitarSelecionado] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  
  const CHAVE_PIX = "21989488914";

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    supabase.auth.onAuthStateChange((_event, session) => setSession(session));
  }, []);

  useEffect(() => {
    if (session) buscarDados();
  }, [session]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoadingAuth(true);
    const { error } = await supabase.auth.signInWithPassword({ email: loginEmail, password: loginSenha });
    if (error) alert('Falha tática na autenticação: ' + error.message);
    setLoadingAuth(false);
  }

  async function buscarDados() {
    const { data: listaMilitares } = await supabase.from('militares').select('*').order('nome', { ascending: true });
    const { data: listaVendas } = await supabase.from('vendas').select('*, militares(nome, whatsapp)').order('created_at', { ascending: false });

    if (!listaMilitares || !listaVendas) return;
    setHistoricoVendas(listaVendas);

    const consolidados = listaMilitares.map(m => {
      const vMilitar = listaVendas.filter(v => v.militar_id === m.id);
      return {
        ...m,
        totalSalgadosPendentes: vMilitar.filter(v => !v.pago).reduce((acc, c) => acc + c.quantidade, 0),
        totalDevidoPendente: vMilitar.filter(v => !v.pago).reduce((acc, c) => acc + c.valor_total, 0),
        totalSalgadosPagos: vMilitar.filter(v => v.pago).reduce((acc, c) => acc + c.quantidade, 0),
        totalPagoValor: vMilitar.filter(v => v.pago).reduce((acc, c) => acc + c.valor_total, 0),
      };
    });
    setMilitares(consolidados);
  }

  async function cadastrarMilitar(e) {
    e.preventDefault();
    const { error } = await supabase.from('militares').insert([{ nome, whatsapp: whatsapp.replace(/\D/g, '') }]);
    if (error) alert(error.message); else { setNome(''); setWhatsapp(''); buscarDados(); }
  }

  async function registrarVenda(e) {
    e.preventDefault();
    const { error } = await supabase.from('vendas').insert([{ militar_id: militarSelecionado, quantidade, valor_total: quantidade * 8, pago: false }]);
    if (error) alert(error.message); else { setQuantidade(1); setMilitarSelecionado(''); buscarDados(); }
  }

  async function marcarComoPago(militarId) {
    if (!window.confirm("Confirmar fechamento e zerar pendências do operador?")) return;
    await supabase.from('vendas').update({ pago: true }).eq('militar_id', militarId).eq('pago', false);
    buscarDados();
  }

  function gerarLinkCobranca(militar) {
    let num = militar.whatsapp.replace(/\D/g, '');
    if (num.startsWith('55') && num.length > 10) num = num.substring(2);
    if (num.startsWith('0')) num = num.substring(1);
    const msg = `Olá ${militar.nome}, tudo bem? Passando para lembrar do acerto dos salgados do mês no quartel. No total foram ${militar.totalSalgadosPendentes} salgados, fechando em R$ ${militar.totalDevidoPendente},00. Segue a chave Pix para o acerto: ${CHAVE_PIX}`;
    return `https://wa.me{num}?text=${encodeURIComponent(msg)}`;
  }

  if (!session) {
    return <Login email={loginEmail} setEmail={setLoginEmail} senha={loginSenha} setSenha={setLoginSenha} onLogin={handleLogin} loading={loadingAuth} />;
  }

  return (
    <div style={{ backgroundColor: '#090d16', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', boxSizing: 'border-box' }}>
      <div style={{ padding: '30px 40px', width: '100%', boxSizing: 'border-box' }}>
        
        {/* TOP BAR PRO */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', marginBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#10b981', display: 'block', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Terminal Ativo</span>
            <h2 style={{ margin: 0, color: 'white', fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px' }}>Cantina Teste</h2>
          </div>
          <button onClick={() => supabase.auth.signOut()} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '10px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: '700' }}>
            <LogOut size={15} /> Encerrar Seção
          </button>
        </div>

        {/* GRID DE TRÊS COLUNAS TELA CHEIA */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '30px', alignItems: 'start' }}>
          
          {/* PAINEL DE VENDAS */}
          <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.25)', backdropFilter: 'blur(10px)', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.06)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '14px' }}>
              <Pizza size={20} color="#10b981" />
              <h3 style={{ margin: 0, color: 'white', fontSize: '18px', fontWeight: '800', letterSpacing: '-0.3px' }}>Terminal de Saídas</h3>
            </div>
            <AbaVendas militares={militares} militarSel={militarSelecionado} setMilitarSel={setMilitarSelecionado} qtd={quantidade} setQtd={setQuantidade} onVenda={registrarVenda} nome={nome} setNome={setNome} whatsapp={whatsapp} setWhatsapp={setWhatsapp} onCadastro={cadastrarMilitar} />
          </div>

          {/* PAINEL DE FECHAMENTO */}
          <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.25)', backdropFilter: 'blur(10px)', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.06)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '14px' }}>
              <CircleDollarSign size={20} color="#10b981" />
              <h3 style={{ margin: 0, color: 'white', fontSize: '18px', fontWeight: '800', letterSpacing: '-0.3px' }}>Balanço de Operadores</h3>
            </div>
            <AbaCobranca subAba={subAbaCobranca} setSubAba={setSubAbaCobranca} militares={militares} gerarLink={gerarLinkCobranca} onPagar={marcarComoPago} />
          </div>

          {/* EXTRATO EM TEMPO REAL */}
          <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.25)', backdropFilter: 'blur(10px)', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.06)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', maxHeight: '78vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '14px' }}>
              <History size={20} color="#10b981" />
              <h3 style={{ margin: 0, color: 'white', fontSize: '18px', fontWeight: '800', letterSpacing: '-0.3px' }}>Histórico Log</h3>
            </div>
            <AbaHistorico historico={historicoVendas} />
          </div>

        </div>

      </div>
    </div>
  );
}
