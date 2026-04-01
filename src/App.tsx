/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Target, 
  TrendingUp, 
  Users, 
  ShieldAlert, 
  CheckCircle2, 
  LayoutDashboard, 
  Clock, 
  FileText,
  Briefcase,
  Lightbulb
} from 'lucide-react';

// Color Palette from OS7 Logo
const COLORS = {
  navy: '#000B29',
  blue: '#38BDF8', // Sky blue from logo
  white: '#FFFFFF',
  gray: '#F3F4F6',
  text: '#1F2937'
};

const LOGOS = {
  os7_dark: '/input_file_1.png',
  os7_light: '/input_file_2.png',
  os7_blue: '/input_file_3.png',
  flowinvest: '/input_file_0.png'
};

interface SlideProps {
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
}

const Slide = ({ title, subtitle, content, icon }: SlideProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="flex flex-col h-full w-full p-12 md:p-20 justify-center"
  >
    <div className="flex items-center gap-4 mb-8">
      {icon && (
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="p-3 bg-sky-100 rounded-xl text-sky-600"
        >
          {icon}
        </motion.div>
      )}
      <div>
        <h2 className="text-4xl font-bold tracking-tight text-slate-900 uppercase">{title}</h2>
        {subtitle && <p className="text-xl text-sky-600 font-medium mt-1">{subtitle}</p>}
      </div>
    </div>
    <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
      {content}
    </div>
  </motion.div>
);

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      type: 'title',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-12">
          <div className="flex flex-col items-center space-y-6">
            <img src={LOGOS.flowinvest} alt="FlowInvest" className="h-16 object-contain brightness-0 invert" referrerPolicy="no-referrer" />
            <div className="w-24 h-1 bg-sky-400"></div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter uppercase">
              Devolutiva e Proposta <br /> de Atuação
            </h1>
            <p className="text-2xl text-sky-300 font-light tracking-widest">
              Governança, Liderança e Performance Executiva
            </p>
          </div>
          <div className="absolute bottom-12 right-12">
            <img src={LOGOS.os7_light} alt="OS7 Consultoria" className="h-12 object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>
      ),
      bg: 'bg-[#000B29]'
    },
    // Slide 2: Síntese Executiva
    {
      title: 'Síntese Executiva',
      subtitle: 'Visão Geral do Diagnóstico',
      icon: <Target size={32} />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-sky-500 cursor-default transition-shadow hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-2">Impressão Geral</h3>
              <p className="text-slate-600 leading-relaxed">
                Escopo proposto faz sentido e contempla frentes relevantes para o momento da FlowInvest.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-sky-500 cursor-default transition-shadow hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-2">O Desafio Real</h3>
              <p className="text-slate-600 leading-relaxed">
                Vai além da estrutura: foco em liderança, comportamento, disciplina executiva e alinhamento cultural.
              </p>
            </motion.div>
          </div>
          <div className="space-y-6">
            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-sky-500 cursor-default transition-shadow hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-2">Propósito</h3>
              <p className="text-slate-600 leading-relaxed">
                Amadurecimento real da gestão e transformação de esforço em resultado consistente.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02, x: 5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-sky-500 cursor-default transition-shadow hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-2">Abordagem</h3>
              <p className="text-slate-600 leading-relaxed">
                Atuação próxima ao CEO e Comitê de Estratégia, com acolhimento, clareza e método.
              </p>
            </motion.div>
          </div>
        </div>
      )
    },
    // Slide 3: Leitura do Contexto
    {
      title: 'Leitura do Contexto',
      subtitle: 'Cenário Atual e Desafios',
      icon: <TrendingUp size={32} />,
      content: (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-sky-50 rounded-2xl">
              <h4 className="font-bold text-sky-900 mb-3">Momento</h4>
              <p className="text-sky-800 text-sm">Recalibragem necessária para sustentar o crescimento e a complexidade.</p>
            </div>
            <div className="p-6 bg-sky-50 rounded-2xl">
              <h4 className="font-bold text-sky-900 mb-3">Cultura Familiar</h4>
              <p className="text-sky-800 text-sm">Preocupação genuína com pessoas (força), mas risco de tolerância com não entregas.</p>
            </div>
            <div className="p-6 bg-sky-50 rounded-2xl">
              <h4 className="font-bold text-sky-900 mb-3">Gaps Identificados</h4>
              <p className="text-sky-800 text-sm">Baixa robustez de accountability e necessidade de evoluir no planejamento e execução.</p>
            </div>
          </div>
          <div className="bg-slate-900 text-white p-8 rounded-3xl">
            <p className="text-xl font-medium italic">
              "A empresa não precisa apenas de melhores fóruns. Precisa de um processo de evolução gerencial e cultural que transforme intenção em disciplina."
            </p>
          </div>
        </div>
      )
    },
    // Slide 4: Pontos Fortes do Escopo
    {
      title: 'Pontos Fortes',
      subtitle: 'Méritos do Escopo Proposto',
      icon: <CheckCircle2 size={32} />,
      content: (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Conexão direta entre governança, performance e operação.',
            'Lógica mensal coerente entre informação, análise e decisão.',
            'Proximidade estratégica com executivos e conselho.',
            'Foco na redução do excesso de operacionalidade.',
            'Aderência às necessidades centrais do negócio.',
            'Intenção correta de elevar o nível das discussões.'
          ].map((item, i) => (
            <motion.li 
              key={i} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 5 }}
              className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm border border-transparent hover:border-sky-200 transition-colors"
            >
              <div className="mt-1 text-sky-500"><CheckCircle2 size={20} /></div>
              <span className="text-slate-700 font-medium">{item}</span>
            </motion.li>
          ))}
        </ul>
      )
    },
    // Slide 5: Fragilidades e Desalinhamentos
    {
      title: 'Fragilidades',
      subtitle: 'Pontos de Atenção e Ajuste',
      icon: <ShieldAlert size={32} />,
      content: (
        <div className="space-y-6">
          <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-2xl">
            <p className="text-red-800 font-medium">
              O escopo atual descreve melhor os sintomas do que as causas raízes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-bold text-slate-800 uppercase text-sm tracking-wider">Gaps de Clareza</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-slate-600"><div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div> Prioridades centrais vs. acompanhamento</li>
                <li className="flex items-center gap-2 text-slate-600"><div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div> Definição de papéis e ritos</li>
                <li className="flex items-center gap-2 text-slate-600"><div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div> Mecanismos de responsabilização</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-800 uppercase text-sm tracking-wider">Subdimensionamento</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-slate-600"><div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div> Desenvolvimento executivo individual</li>
                <li className="flex items-center gap-2 text-slate-600"><div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div> Tempo real de maturação cultural</li>
                <li className="flex items-center gap-2 text-slate-600"><div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div> Sustentação política da atuação</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    // Slide 6: Principais Riscos
    {
      title: 'Principais Riscos',
      subtitle: 'Ameaças ao Sucesso do Projeto',
      icon: <ShieldAlert size={32} />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { t: 'Impacto Limitado', d: 'Melhorar a conversa, mas não necessariamente a prática gerencial.' },
            { t: 'Insuficiência de Mandato', d: 'Falta de apoio efetivo do CEO ou clareza de papel perante a equipe.' },
            { t: 'Subdimensionamento do Tempo', d: 'Dedicação sugerida aquém da profundidade esperada.' },
            { t: 'Frustração com Prazos', d: 'Expectativa de mudanças culturais profundas em apenas 6 meses.' },
            { t: 'Captura pelo Urgente', d: 'Trabalho ser consumido por demandas pontuais, perdendo o foco estrutural.' }
          ].map((risk, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02, backgroundColor: '#F8FAFC' }}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-200 transition-colors cursor-default"
            >
              <h4 className="font-bold text-slate-900 mb-1">{risk.t}</h4>
              <p className="text-slate-600 text-sm">{risk.d}</p>
            </motion.div>
          ))}
        </div>
      )
    },
    // Slide 7: Fatores Críticos de Sucesso
    {
      title: 'Fatores Críticos',
      subtitle: 'Essenciais para o Êxito',
      icon: <Lightbulb size={32} />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold text-slate-900">Patrocínio Real</h4>
                <p className="text-slate-600 text-sm">Apoio claro e contínuo do CEO/Fundador e Conselho.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold text-slate-900">Clareza de Mandato</h4>
                <p className="text-slate-600 text-sm">Legitimidade para observar, provocar e recomendar.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
              <div>
                <h4 className="font-bold text-slate-900">Priorização Crítica</h4>
                <p className="text-slate-600 text-sm">Foco inicial em poucos eixos de alto impacto.</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
              <div>
                <h4 className="font-bold text-slate-900">Trabalho Individual</h4>
                <p className="text-slate-600 text-sm">Escuta e construção de confiança com lideranças.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold">5</div>
              <div>
                <h4 className="font-bold text-slate-900">Ritos Claros</h4>
                <p className="text-slate-600 text-sm">Papéis, agendas e consequências respeitados.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold">6</div>
              <div>
                <h4 className="font-bold text-slate-900">Visão Realista</h4>
                <p className="text-slate-600 text-sm">Ganhos qualitativos precedem os quantitativos.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 8: Proposta de Atuação
    {
      title: 'Proposta de Atuação',
      subtitle: 'Posicionamento e Objetivos',
      icon: <Briefcase size={32} />,
      content: (
        <div className="space-y-8">
          <div className="bg-sky-900 text-white p-8 rounded-3xl flex items-center gap-8">
            <div className="hidden md:block"><Users size={64} className="text-sky-400" /></div>
            <div>
              <h4 className="text-2xl font-bold mb-2">Conselheiro Consultivo Atuante</h4>
              <p className="text-sky-100">
                Atuação próxima ao Comitê de Estratégia e lideranças, de forma acolhedora, colaborativa e profissional.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2"><Target className="text-sky-500" size={20} /> Objetivo Central</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Promover clareza, responsabilização, alinhamento executivo e consistência na geração de resultados.
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2"><TrendingUp className="text-sky-500" size={20} /> Foco na Evolução</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Apoiar no fortalecimento da liderança, disciplina executiva e na conexão entre estratégia e execução.
              </p>
            </div>
          </div>
        </div>
      )
    },
    // Slide 9: Frentes Prioritárias
    {
      title: 'Frentes Prioritárias',
      subtitle: 'Eixos de Trabalho',
      icon: <LayoutDashboard size={32} />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { t: 'Liderança', d: 'Perfil das lideranças, papéis e compromisso com entrega.' },
            { t: 'Disciplina', d: 'Ritos, agendas, prioridades e critérios de cobrança.' },
            { t: 'Governança', d: 'Qualidade dos fóruns e profundidade das discussões.' },
            { t: 'Integração', d: 'Conexão entre objetivos, metas e indicadores.' },
            { t: 'Performance', d: 'Foco nos gargalos e frentes críticas do negócio.' }
          ].map((frente, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
              className="p-6 bg-white rounded-2xl shadow-sm border-t-4 border-sky-500 transition-all cursor-default"
            >
              <h4 className="font-bold text-slate-900 mb-2">{i + 1}. {frente.t}</h4>
              <p className="text-slate-600 text-sm">{frente.d}</p>
            </motion.div>
          ))}
        </div>
      )
    },
    // Slide 10: Entregáveis
    {
      title: 'Entregáveis',
      subtitle: 'Acompanhamento Mensal',
      icon: <FileText size={32} />,
      content: (
        <div className="space-y-6">
          <div className="flex items-start gap-6 p-6 bg-slate-50 rounded-2xl">
            <div className="p-3 bg-white rounded-xl shadow-sm text-sky-600"><FileText size={24} /></div>
            <div>
              <h4 className="font-bold text-slate-900 text-lg">Relatório Executivo Mensal</h4>
              <p className="text-slate-600 text-sm">Avanços, entraves, leitura de prioridades e evolução das lideranças.</p>
            </div>
          </div>
          <div className="flex items-start gap-6 p-6 bg-slate-50 rounded-2xl">
            <div className="p-3 bg-white rounded-xl shadow-sm text-sky-600"><TrendingUp size={24} /></div>
            <div>
              <h4 className="font-bold text-slate-900 text-lg">Mapa de Evolução das Frentes</h4>
              <p className="text-slate-600 text-sm">Foco em disciplina executiva, qualidade da gestão e ritos.</p>
            </div>
          </div>
          <div className="flex items-start gap-6 p-6 bg-slate-50 rounded-2xl">
            <div className="p-3 bg-white rounded-xl shadow-sm text-sky-600"><ShieldAlert size={24} /></div>
            <div>
              <h4 className="font-bold text-slate-900 text-lg">Sinalizações Executivas</h4>
              <p className="text-slate-600 text-sm">Alertas críticos ao CEO e Conselho sobre execução e riscos.</p>
            </div>
          </div>
        </div>
      )
    },
    // Slide 11: Dedicação e Prazo
    {
      title: 'Dedicação e Prazo',
      subtitle: 'Estrutura da Jornada',
      icon: <Clock size={32} />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Dedicação Estimada</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-sky-50 rounded-xl">
                  <span className="font-medium text-sky-900">Presencial</span>
                  <span className="font-bold text-sky-600">4 a 5 dias / mês</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-sky-50 rounded-xl">
                  <span className="font-medium text-sky-900">Remoto</span>
                  <span className="font-bold text-sky-600">12 a 16 horas / mês</span>
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-900 text-white rounded-2xl">
              <h4 className="font-bold mb-2">Horizonte Recomendado</h4>
              <p className="text-3xl font-bold text-sky-400">12 Meses</p>
              <p className="text-sm text-slate-400 mt-2">Para uma transformação consistente e consolidada.</p>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Fases Iniciais (90 dias)</h4>
            <ul className="space-y-3">
              {['Aprofundar leitura dos líderes', 'Compreender papéis e responsabilidades', 'Analisar materiais e assessments', 'Estruturar instrumentos e ritos'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-600">
                  <CheckCircle2 size={18} className="text-sky-500" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    },
    // Slide 12: Conclusão
    {
      type: 'conclusion',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-12 max-w-4xl mx-auto">
          <div className="space-y-6">
            <h2 className="text-5xl font-extrabold text-slate-900 uppercase tracking-tighter">Conclusão</h2>
            <div className="w-24 h-1 bg-sky-500 mx-auto"></div>
          </div>
          <p className="text-2xl text-slate-600 font-light leading-relaxed">
            "Ajustando escopo, dedicação e prazo, construiremos uma jornada valiosa, madura e transformadora para a FlowInvest."
          </p>
          <div className="flex flex-col items-center space-y-8 pt-12">
            <img src={LOGOS.os7_blue} alt="OS7 Consultoria" className="h-20 object-contain" referrerPolicy="no-referrer" />
            <div className="text-slate-400 font-medium tracking-widest uppercase text-sm">
              Obrigado
            </div>
          </div>
        </div>
      ),
      bg: 'bg-white'
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div className={`h-screen w-screen overflow-hidden font-sans ${slide.bg || 'bg-slate-50'} transition-colors duration-700`}>
      {/* Header / Logos */}
      {slide.type !== 'title' && (
        <div className="absolute top-8 left-12 right-12 flex justify-between items-center z-10">
          <img src={LOGOS.os7_blue} alt="OS7" className="h-8 object-contain" referrerPolicy="no-referrer" />
          <img src={LOGOS.flowinvest} alt="FlowInvest" className="h-6 object-contain opacity-50 grayscale" referrerPolicy="no-referrer" />
        </div>
      )}

      {/* Main Content */}
      <div className="h-full w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full w-full"
          >
            {slide.type === 'title' || slide.type === 'conclusion' ? (
              slide.content
            ) : (
              <Slide 
                title={slide.title || ''} 
                subtitle={slide.subtitle} 
                icon={slide.icon}
                content={slide.content} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 z-20">
        <button 
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-slate-400 hover:text-sky-500 transition-all border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>
        
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-sky-500' : 'w-2 bg-slate-300'}`}
            />
          ))}
        </div>

        <button 
          onClick={nextSlide}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-slate-400 hover:text-sky-500 transition-all border border-white/10"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-8 right-12 text-slate-400 font-mono text-sm">
        {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #CBD5E1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #38BDF8;
        }
      `}</style>
    </div>
  );
}
