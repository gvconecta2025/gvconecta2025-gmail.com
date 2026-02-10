
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  BookOpen, 
  Target, 
  LineChart, 
  MessageCircle, 
  ChevronRight, 
  Award, 
  BrainCircuit, 
  Clock, 
  CheckCircle2,
  TrendingUp,
  LayoutDashboard
} from 'lucide-react';

// --- Sub-components ---

const Header = () => (
  <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-8 h-8 text-slate-900" />
        <span className="font-bold text-lg tracking-tight uppercase">Prof. Luiz Henrique</span>
      </div>
      <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
        <a href="#diagnostico" className="hover:text-slate-900 transition-colors">Diagnóstico</a>
        <a href="#manuais" className="hover:text-slate-900 transition-colors">Manuais</a>
        <a href="#mentoria" className="hover:text-slate-900 transition-colors">Mentoria</a>
      </nav>
      <a 
        href="https://wa.me/yournumber" 
        className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all flex items-center gap-2"
      >
        <MessageCircle size={16} />
        Consultoria
      </a>
    </div>
  </header>
);

const Hero = () => (
  <section className="pt-32 pb-20 bg-grid relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-xs font-bold text-slate-600 uppercase tracking-widest mb-6">
          <Award size={14} className="text-amber-600" />
          Pioneiro no Online desde 2016
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-8 serif">
          Arquitetura da Aprovação: A <span className="text-slate-500 italic">Engenharia</span> por Trás do Sucesso.
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl">
          Com 25 anos de experiência e método validado, oferecemos mais que aulas: entregamos um sistema de preparação estratégica para os concursos dos Colégios Militares.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#mentoria" className="bg-slate-900 text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all">
            Acessar Sistema de Estratégia
            <ChevronRight size={20} />
          </a>
          <a href="#diagnostico" className="bg-white border border-slate-200 px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
            Ver Diagnóstico Técnico
          </a>
        </div>
      </div>
    </div>
  </section>
);

const DiagnosticSection = () => (
  <section id="diagnostico" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-slate-100 rounded-full blur-2xl opacity-50"></div>
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl shadow-sm relative z-10">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <LayoutDashboard className="text-slate-400" />
              Relatório de Inteligência
            </h3>
            <div className="space-y-6">
              <div className="p-4 bg-white border border-slate-100 rounded-lg">
                <span className="text-xs font-bold text-slate-400 uppercase">Métrica Crítica</span>
                <p className="text-lg font-medium text-slate-800">Apenas matricular no preparatório não é garantia de absorção cognitiva.</p>
              </div>
              <div className="p-4 bg-white border border-slate-100 rounded-lg">
                <span className="text-xs font-bold text-slate-400 uppercase">A Lacuna de Performance</span>
                <p className="text-lg font-medium text-slate-800">Muitos alunos assistem aulas, mas poucos constroem sistemas de conhecimento.</p>
              </div>
              <div className="flex items-center gap-2 text-amber-600 font-bold text-sm uppercase mt-4">
                <TrendingUp size={16} />
                Diagnóstico: Falta de Estratégia Familiar
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold mb-6 serif">O Diagnóstico Situacional</h2>
          <div className="prose prose-lg text-slate-600">
            <p className="mb-4">
              Ao longo de duas décadas, identifiquei que o maior obstáculo para a aprovação não é a falta de conteúdo, mas a <strong>ausência de uma estrutura de suporte eficiente</strong> entre o curso e o aluno.
            </p>
            <p className="mb-6">
              Minha atuação foca precisamente nesta "lacuna". Não somos apenas um curso; somos construtores de ideias e sistemas. Atuamos na arquitetura cognitiva individual, transformando a informação bruta do preparatório em aprendizagem real e duradoura.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-slate-900 mt-1" size={18} />
              <p className="text-sm font-semibold text-slate-700">Aprofundamento Individual</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-slate-900 mt-1" size={18} />
              <p className="text-sm font-semibold text-slate-700">Otimização da Rotina Familiar</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ManualsSection = () => (
  <section id="manuais" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 serif">Os Manuais de Estratégia</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">Documentação técnica para pais que buscam clareza e resultados sólidos no processo preparatório.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Book 1 */}
        <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm flex flex-col hover:border-slate-400 transition-all group">
          <div className="mb-6">
            <BookOpen size={48} className="text-slate-900 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-2">AJUDE SEU FILHO A PASSAR NO COLÉGIO MILITAR</h3>
            <span className="inline-block px-3 py-1 bg-slate-100 text-slate-500 text-xs font-bold rounded uppercase">Fase: Prevenção e Estratégia</span>
          </div>
          <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
            Este não é um livro de dicas comuns. É um manual operacional que ensina a "regra do jogo". Abordamos a postura do aluno, a construção de constância e o desenvolvimento da maturidade necessária para enfrentar um concurso de alto nível.
          </p>
          <button className="w-full py-4 border-2 border-slate-900 text-slate-900 font-bold rounded-lg hover:bg-slate-900 hover:text-white transition-all">
            Solicitar Exemplar
          </button>
        </div>

        {/* Book 2 */}
        <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm flex flex-col hover:border-slate-400 transition-all group">
          <div className="mb-6">
            <BrainCircuit size={48} className="text-slate-900 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-2">MEU FILHO NÃO PASSOU NO COLÉGIO MILITAR... E AGORA?</h3>
            <span className="inline-block px-3 py-1 bg-slate-100 text-slate-500 text-xs font-bold rounded uppercase">Fase: Resiliência e Diagnóstico</span>
          </div>
          <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
            A reprovação não é o fim, é um dado estatístico para análise. Este livreto orienta pais a processar a frustração, diferenciar "erro" de "limite" e focar nos legados acadêmicos que permanecem como base para o futuro do aluno.
          </p>
          <button className="w-full py-4 border-2 border-slate-900 text-slate-900 font-bold rounded-lg hover:bg-slate-900 hover:text-white transition-all">
            Acessar Guia de Resiliência
          </button>
        </div>
      </div>
    </div>
  </section>
);

const MentorshipSection = () => (
  <section id="mentoria" className="py-24 bg-slate-900 text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800/30 skew-x-12 translate-x-1/2"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-amber-500 font-bold text-sm uppercase tracking-widest mb-4 block">Consultoria High Ticket</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 serif">Acompanhamento de Elite: O Olho do Dono</h2>
          <p className="text-slate-400 text-lg mb-8">
            Para casos específicos de alta performance ou dificuldades severas de organização, o livro não basta. É necessário um diagnóstico personalizado e um acompanhamento cirúrgico do Prof. Luiz Henrique.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4 p-5 bg-white/5 rounded-xl border border-white/10">
              <Clock className="text-amber-500 shrink-0" />
              <div>
                <h4 className="font-bold">Acompanhamento de Rotina</h4>
                <p className="text-sm text-slate-400">Gestão técnica do tempo e otimização dos ciclos de estudo semanais.</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 bg-white/5 rounded-xl border border-white/10">
              <Target className="text-amber-500 shrink-0" />
              <div>
                <h4 className="font-bold">Refinamento Matemático</h4>
                <p className="text-sm text-slate-400">Aprofundamento cognitivo nas lacunas deixadas pelo ensino padrão.</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 bg-white/5 rounded-xl border border-white/10">
              <LineChart className="text-amber-500 shrink-0" />
              <div>
                <h4 className="font-bold">Gestão Emocional Familiar</h4>
                <p className="text-sm text-slate-400">Orientação estratégica para pais na tomada de decisões cruciais.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white text-slate-900 p-8 rounded-2xl shadow-2xl">
          <h3 className="text-2xl font-bold mb-6">Solicitar Diagnóstico</h3>
          <p className="text-slate-600 mb-8">Devido à profundidade do acompanhamento, as vagas para consultoria individual são extremamente limitadas.</p>
          <a 
            href="https://wa.me/yournumber" 
            className="w-full bg-slate-900 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all mb-4"
          >
            <MessageCircle />
            Falar com o Prof. Luiz via WhatsApp
          </a>
          <p className="text-xs text-center text-slate-400 uppercase font-bold tracking-tighter">
            *Sujeito a análise de perfil do aluno
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white border-t border-slate-200 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
            <ShieldCheck className="w-6 h-6 text-slate-900" />
            <span className="font-bold text-lg uppercase">Prof. Luiz Henrique</span>
          </div>
          <p className="text-slate-500 text-sm max-w-md">
            25 anos dedicados à construção de sistemas de aprovação. O futuro do seu filho começa com uma decisão estratégica hoje.
          </p>
        </div>
        <div className="text-center md:text-right">
          <p className="text-slate-400 text-xs mb-2 uppercase font-bold">Contato Direto</p>
          <a href="https://wa.me/yournumber" className="text-xl font-bold text-slate-900 hover:underline">
            Solicitar Diagnóstico Técnico
          </a>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-400 font-medium">
        <p>&copy; {new Date().getFullYear()} Luiz Henrique Magalhães. Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <span>Privacidade</span>
          <span>Termos de Uso</span>
          <span>Políticas de Mentoria</span>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('summary');

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        
        {/* Dashboard Navigation (Visual element for "Dashboard Format") */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-2 flex overflow-x-auto scrollbar-hide">
            <button 
              onClick={() => setActiveTab('summary')}
              className={`flex-1 min-w-[150px] py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold text-sm transition-all ${activeTab === 'summary' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <LayoutDashboard size={18} />
              Resumo Estratégico
            </button>
            <button 
              onClick={() => setActiveTab('books')}
              className={`flex-1 min-w-[150px] py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold text-sm transition-all ${activeTab === 'books' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <BookOpen size={18} />
              Manuais & Guias
            </button>
            <button 
              onClick={() => setActiveTab('mentorship')}
              className={`flex-1 min-w-[150px] py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold text-sm transition-all ${activeTab === 'mentorship' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Award size={18} />
              Mentoria Elite
            </button>
          </div>
        </div>

        {activeTab === 'summary' && (
          <>
            <DiagnosticSection />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="bg-slate-900 text-white p-12 rounded-3xl text-center">
                <h3 className="text-3xl font-bold mb-6 serif">A Aprovação não é Sorte. É Engenharia.</h3>
                <p className="text-slate-400 max-w-2xl mx-auto mb-8">
                  Prepare seu filho com quem entende a regra do jogo há um quarto de século.
                </p>
                <a href="#mentoria" className="inline-flex items-center gap-2 bg-amber-500 text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-amber-400 transition-all">
                  Iniciar Diagnóstico Situacional
                </a>
              </div>
            </div>
          </>
        )}

        {activeTab === 'books' && <ManualsSection />}
        {activeTab === 'mentorship' && <MentorshipSection />}

      </main>
      <Footer />

      {/* Persistent Mobile CTA */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <a 
          href="https://wa.me/yournumber" 
          className="bg-green-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </div>
  );
};

export default App;
