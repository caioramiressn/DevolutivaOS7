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
  Lightbulb,
  Download
} from 'lucide-react';
import pptxgen from "pptxgenjs";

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

  const exportToPPTX = () => {
    const pres = new pptxgen();
    
    // Set presentation properties
    pres.layout = 'LAYOUT_16x9';
    pres.title = "Apresentação Devolutiva OS7 - FlowInvest";
    pres.subject = "Diagnóstico e Proposta de Atuação";
    pres.author = "OS7 Consultoria";

    // Define Master Slide with better design
    pres.defineSlideMaster({
      title: "MASTER_SLIDE",
      background: { color: "F8FAFC" },
      objects: [
        // Top bar
        { rect: { x: 0, y: 0, w: "100%", h: 0.8, fill: { color: "000B29" } } },
        // OS7 Logo in header
        { image: { x: 0.3, y: 0.15, w: 1.2, h: 0.5, path: LOGOS.os7_blue, sizing: { type: 'contain', w: 1.2, h: 0.5 } } },
        // FlowInvest Logo in header (subtle)
        { image: { x: 8.5, y: 0.2, w: 1.0, h: 0.4, path: LOGOS.flowinvest, sizing: { type: 'contain', w: 1.0, h: 0.4 }, transparency: 50 } },
        // Footer line
        { rect: { x: 0.5, y: 5.2, w: 9.0, h: 0.02, fill: { color: "CBD5E1" } } },
        // Footer text
        { text: { text: "OS7 Consultoria | Devolutiva de Diagnóstico", options: { x: 0.5, y: 5.3, w: 5, h: 0.3, color: "94A3B8", fontSize: 10, fontFace: "Arial" } } }
      ]
    });

    // Slide 1: Title
    let slide1 = pres.addSlide();
    slide1.background = { color: "000B29" };
    // Center logos and title
    slide1.addImage({ x: 3.5, y: 1.0, w: 3.0, h: 1.0, path: LOGOS.flowinvest, sizing: { type: 'contain', w: 3.0, h: 1.0 } });
    slide1.addShape(pres.ShapeType.rect, { x: 4.5, y: 2.2, w: 1.0, h: 0.05, fill: { color: "38BDF8" } });
    
    slide1.addText("DEVOLUTIVA E PROPOSTA\nDE ATUAÇÃO", {
      x: 0, y: 2.6, w: "100%", align: "center",
      fontSize: 48, bold: true, color: "FFFFFF", fontFace: "Arial", lineSpacing: 45
    });
    
    slide1.addText("Governança, Liderança e Performance Executiva", {
      x: 0, y: 4.2, w: "100%", align: "center",
      fontSize: 22, color: "38BDF8", fontFace: "Arial", italic: true
    });
    
    slide1.addImage({ x: 8.2, y: 4.8, w: 1.5, h: 0.6, path: LOGOS.os7_light, sizing: { type: 'contain', w: 1.5, h: 0.6 } });

    // Slide 2: Síntese Executiva
    let slide2 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide2.addText("SÍNTESE EXECUTIVA", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide2.addText("Visão Geral do Diagnóstico", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    // Cards layout
    const cardStyle = { fill: { color: "FFFFFF" }, line: { color: "E2E8F0", width: 1 } };
    const labelStyle = { fontSize: 18, bold: true, color: "000B29", fontFace: "Arial" };
    const descStyle = { fontSize: 14, color: "475569", fontFace: "Arial" };

    // Card 1
    slide2.addShape(pres.ShapeType.rect, { x: 0.5, y: 2.2, w: 4.3, h: 1.2, ...cardStyle });
    slide2.addShape(pres.ShapeType.rect, { x: 0.5, y: 2.2, w: 0.1, h: 1.2, fill: { color: "38BDF8" } });
    slide2.addText("Impressão Geral", { x: 0.7, y: 2.3, w: 4, ...labelStyle });
    slide2.addText("Escopo proposto faz sentido e contempla frentes relevantes para o momento da FlowInvest.", { x: 0.7, y: 2.6, w: 4, ...descStyle });

    // Card 2
    slide2.addShape(pres.ShapeType.rect, { x: 5.2, y: 2.2, w: 4.3, h: 1.2, ...cardStyle });
    slide2.addShape(pres.ShapeType.rect, { x: 5.2, y: 2.2, w: 0.1, h: 1.2, fill: { color: "38BDF8" } });
    slide2.addText("O Desafio Real", { x: 5.4, y: 2.3, w: 4, ...labelStyle });
    slide2.addText("Vai além da estrutura: foco em liderança, comportamento, disciplina executiva e alinhamento cultural.", { x: 5.4, y: 2.6, w: 4, ...descStyle });

    // Card 3
    slide2.addShape(pres.ShapeType.rect, { x: 0.5, y: 3.6, w: 4.3, h: 1.2, ...cardStyle });
    slide2.addShape(pres.ShapeType.rect, { x: 0.5, y: 3.6, w: 0.1, h: 1.2, fill: { color: "38BDF8" } });
    slide2.addText("Propósito", { x: 0.7, y: 3.7, w: 4, ...labelStyle });
    slide2.addText("Amadurecimento real da gestão e transformação de esforço em resultado consistente.", { x: 0.7, y: 4.0, w: 4, ...descStyle });

    // Card 4
    slide2.addShape(pres.ShapeType.rect, { x: 5.2, y: 3.6, w: 4.3, h: 1.2, ...cardStyle });
    slide2.addShape(pres.ShapeType.rect, { x: 5.2, y: 3.6, w: 0.1, h: 1.2, fill: { color: "38BDF8" } });
    slide2.addText("Abordagem", { x: 5.4, y: 3.7, w: 4, ...labelStyle });
    slide2.addText("Atuação próxima ao CEO e Comitê de Estratégia, com acolhimento, clareza e método.", { x: 5.4, y: 4.0, w: 4, ...descStyle });

    // Slide 3: Leitura do Contexto
    let slide3 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide3.addText("LEITURA DO CONTEXTO", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide3.addText("Cenário Atual e Desafios", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    // Three columns
    const colW = 2.8;
    const colStyle = { fill: { color: "E0F2FE" } };
    
    slide3.addShape(pres.ShapeType.rect, { x: 0.5, y: 2.2, w: colW, h: 1.2, ...colStyle });
    slide3.addText("Momento", { x: 0.6, y: 2.3, w: colW-0.2, fontSize: 16, bold: true, color: "0C4A6E" });
    slide3.addText("Recalibragem necessária para sustentar o crescimento e a complexidade.", { x: 0.6, y: 2.6, w: colW-0.2, fontSize: 12, color: "075985" });

    slide3.addShape(pres.ShapeType.rect, { x: 3.6, y: 2.2, w: colW, h: 1.2, ...colStyle });
    slide3.addText("Cultura Familiar", { x: 3.7, y: 2.3, w: colW-0.2, fontSize: 16, bold: true, color: "0C4A6E" });
    slide3.addText("Preocupação genuína com pessoas (força), mas risco de tolerância com não entregas.", { x: 3.7, y: 2.6, w: colW-0.2, fontSize: 12, color: "075985" });

    slide3.addShape(pres.ShapeType.rect, { x: 6.7, y: 2.2, w: colW, h: 1.2, ...colStyle });
    slide3.addText("Gaps Identificados", { x: 6.8, y: 2.3, w: colW-0.2, fontSize: 16, bold: true, color: "0C4A6E" });
    slide3.addText("Baixa robustez de accountability e necessidade de evoluir no planejamento e execução.", { x: 6.8, y: 2.6, w: colW-0.2, fontSize: 12, color: "075985" });
    
    // Quote box
    slide3.addShape(pres.ShapeType.rect, { x: 0.5, y: 3.8, w: 9.0, h: 1.2, fill: { color: "000B29" } });
    slide3.addText("\"A empresa não precisa apenas de melhores fóruns. Precisa de um processo de evolução gerencial e cultural que transforme intenção em disciplina.\"", {
      x: 0.8, y: 4.0, w: 8.4, fontSize: 18, italic: true, color: "FFFFFF", align: "center", fontFace: "Arial"
    });

    // Slide 4: Pontos Fortes
    let slide4 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide4.addText("PONTOS FORTES", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide4.addText("Méritos do Escopo Proposto", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    const strengths = [
      'Conexão direta entre governança, performance e operação.',
      'Lógica mensal coerente entre informação, análise e decisão.',
      'Proximidade estratégica com executivos e conselho.',
      'Foco na redução do excesso de operacionalidade.',
      'Aderência às necessidades centrais do negócio.',
      'Intenção correta de elevar o nível das discussões.'
    ];
    
    strengths.forEach((s, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const xPos = 0.5 + (col * 4.6);
      const yPos = 2.2 + (row * 0.8);
      
      slide4.addShape(pres.ShapeType.rect, { x: xPos, y: yPos, w: 4.4, h: 0.6, fill: { color: "FFFFFF" }, line: { color: "F1F5F9", width: 1 } });
      slide4.addText("✓", { x: xPos + 0.1, y: yPos + 0.15, fontSize: 18, color: "38BDF8", bold: true });
      slide4.addText(s, { x: xPos + 0.4, y: yPos + 0.15, w: 3.8, fontSize: 14, color: "334155", fontFace: "Arial" });
    });

    // Slide 5: Fragilidades
    let slide5 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide5.addText("FRAGILIDADES", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide5.addText("Pontos de Atenção e Ajuste", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    slide5.addShape(pres.ShapeType.rect, { x: 0.5, y: 2.0, w: 9.0, h: 0.8, fill: { color: "FEF2F2" } });
    slide5.addShape(pres.ShapeType.rect, { x: 0.5, y: 2.0, w: 0.1, h: 0.8, fill: { color: "F87171" } });
    slide5.addText("O escopo atual descreve melhor os sintomas do que as causas raízes.", { x: 0.8, y: 2.2, w: 8.5, fontSize: 18, bold: true, color: "991B1B" });
    
    slide5.addText("Gaps de Clareza:", { x: 0.5, y: 3.2, fontSize: 18, bold: true, color: "000B29" });
    slide5.addText("• Prioridades centrais vs. acompanhamento\n• Definição de papéis e ritos\n• Mecanismos de responsabilização", { x: 0.5, y: 3.6, w: 4, fontSize: 14, color: "475569", lineSpacing: 25 });
    
    slide5.addText("Subdimensionamento:", { x: 5.2, y: 3.2, fontSize: 18, bold: true, color: "000B29" });
    slide5.addText("• Desenvolvimento executivo individual\n• Tempo real de maturação cultural\n• Sustentação política da atuação", { x: 5.2, y: 3.6, w: 4, fontSize: 14, color: "475569", lineSpacing: 25 });

    // Slide 6: Riscos
    let slide6 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide6.addText("PRINCIPAIS RISCOS", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide6.addText("Ameaças ao Sucesso do Projeto", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    const risks = [
      { t: 'Impacto Limitado', d: 'Melhorar a conversa, mas não necessariamente a prática gerencial.' },
      { t: 'Insuficiência de Mandato', d: 'Falta de apoio efetivo do CEO ou clareza de papel perante a equipe.' },
      { t: 'Subdimensionamento do Tempo', d: 'Dedicação sugerida aquém da profundidade esperada.' },
      { t: 'Frustração com Prazos', d: 'Expectativa de mudanças culturais profundas em apenas 6 meses.' },
      { t: 'Captura pelo Urgente', d: 'Trabalho ser consumido por demandas pontuais, perdendo o foco estrutural.' }
    ];
    
    risks.forEach((r, i) => {
      const yPos = 2.2 + (i * 0.6);
      slide6.addShape(pres.ShapeType.rect, { x: 0.5, y: yPos, w: 9.0, h: 0.5, fill: { color: "F8FAFC" }, line: { color: "E2E8F0", width: 1 } });
      slide6.addText(`${r.t}:`, { x: 0.7, y: yPos + 0.1, w: 2.5, fontSize: 14, bold: true, color: "000B29" });
      slide6.addText(r.d, { x: 3.2, y: yPos + 0.1, w: 6.0, fontSize: 14, color: "475569" });
    });

    // Slide 7: Fatores Críticos
    let slide7 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide7.addText("FATORES CRÍTICOS", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide7.addText("Essenciais para o Êxito", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    const factors = [
      'Patrocínio Real: Apoio claro e contínuo do CEO/Fundador e Conselho.',
      'Clareza de Mandato: Legitimidade para observar, provocar e recomendar.',
      'Priorização Crítica: Foco inicial em poucos eixos de alto impacto.',
      'Trabalho Individual: Escuta e construção de confiança com lideranças.',
      'Ritos Claros: Papéis, agendas e consequências respeitados.',
      'Visão Realista: Ganhos qualitativos precedem os quantitativos.'
    ];
    
    factors.forEach((f, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const xPos = 0.5 + (col * 4.6);
      const yPos = 2.2 + (row * 1.0);
      
      slide7.addShape(pres.ShapeType.ellipse, { x: xPos, y: yPos, w: 0.4, h: 0.4, fill: { color: "38BDF8" } });
      slide7.addText((i + 1).toString(), { x: xPos, y: yPos, w: 0.4, h: 0.4, align: "center", fontSize: 16, bold: true, color: "FFFFFF" });
      slide7.addText(f.split(':')[0], { x: xPos + 0.5, y: yPos, w: 3.8, fontSize: 14, bold: true, color: "000B29" });
      slide7.addText(f.split(':')[1], { x: xPos + 0.5, y: yPos + 0.25, w: 3.8, fontSize: 12, color: "475569" });
    });

    // Slide 8: Proposta de Atuação
    let slide8 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide8.addText("PROPOSTA DE ATUAÇÃO", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide8.addText("Posicionamento e Objetivos", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    slide8.addShape(pres.ShapeType.rect, { x: 0.5, y: 2.2, w: 9.0, h: 1.2, fill: { color: "000B29" } });
    slide8.addText("Conselheiro Consultivo Atuante", { x: 0.8, y: 2.4, w: 8.4, fontSize: 24, bold: true, color: "38BDF8" });
    slide8.addText("Atuação próxima ao Comitê de Estratégia e lideranças, de forma acolhedora, colaborativa e profissional.", { x: 0.8, y: 2.9, w: 8.4, fontSize: 16, color: "FFFFFF" });
    
    slide8.addShape(pres.ShapeType.rect, { x: 0.5, y: 3.8, w: 4.3, h: 1.2, fill: { color: "FFFFFF" }, line: { color: "E2E8F0", width: 1 } });
    slide8.addText("Objetivo Central", { x: 0.7, y: 3.9, w: 4, fontSize: 18, bold: true, color: "000B29" });
    slide8.addText("Promover clareza, responsabilização, alinhamento executivo e consistência na geração de resultados.", { x: 0.7, y: 4.3, w: 4, fontSize: 12, color: "475569" });

    slide8.addShape(pres.ShapeType.rect, { x: 5.2, y: 3.8, w: 4.3, h: 1.2, fill: { color: "FFFFFF" }, line: { color: "E2E8F0", width: 1 } });
    slide8.addText("Foco na Evolução", { x: 5.4, y: 3.9, w: 4, fontSize: 18, bold: true, color: "000B29" });
    slide8.addText("Apoiar no fortalecimento da liderança, disciplina executiva e na conexão entre estratégia e execução.", { x: 5.4, y: 4.3, w: 4, fontSize: 12, color: "475569" });

    // Slide 9: Frentes Prioritárias
    let slide9 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide9.addText("FRENTES PRIORITÁRIAS", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide9.addText("Eixos de Trabalho", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    const fronts = [
      { t: 'Liderança', d: 'Perfil das lideranças, papéis e compromisso com entrega.' },
      { t: 'Disciplina', d: 'Ritos, agendas, prioridades e critérios de cobrança.' },
      { t: 'Governança', d: 'Qualidade dos fóruns e profundidade das discussões.' },
      { t: 'Integração', d: 'Conexão entre objetivos, metas e indicadores.' },
      { t: 'Performance', d: 'Foco nos gargalos e frentes críticas do negócio.' }
    ];
    
    fronts.forEach((f, i) => {
      const xPos = 0.5 + (i % 3) * 3.1;
      const yPos = 2.2 + Math.floor(i / 3) * 1.5;
      
      slide9.addShape(pres.ShapeType.rect, { x: xPos, y: yPos, w: 2.8, h: 1.2, fill: { color: "FFFFFF" }, line: { color: "E2E8F0", width: 1 } });
      slide9.addShape(pres.ShapeType.rect, { x: xPos, y: yPos, w: 2.8, h: 0.1, fill: { color: "38BDF8" } });
      slide9.addText(`${i + 1}. ${f.t}`, { x: xPos + 0.1, y: yPos + 0.2, w: 2.6, fontSize: 16, bold: true, color: "000B29" });
      slide9.addText(f.d, { x: xPos + 0.1, y: yPos + 0.6, w: 2.6, fontSize: 12, color: "475569" });
    });

    // Slide 10: Entregáveis
    let slide10 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide10.addText("ENTREGÁVEIS", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide10.addText("Acompanhamento Mensal", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    const deliverables = [
      { t: 'Relatório Executivo Mensal', d: 'Avanços, entraves, leitura de prioridades e evolução das lideranças.' },
      { t: 'Mapa de Evolução das Frentes', d: 'Foco em disciplina executiva, qualidade da gestão e ritos.' },
      { t: 'Sinalizações Executivas', d: 'Alertas críticos ao CEO e Conselho sobre execução e riscos.' }
    ];
    
    deliverables.forEach((d, i) => {
      const yPos = 2.2 + (i * 1.0);
      slide10.addShape(pres.ShapeType.rect, { x: 0.5, y: yPos, w: 9.0, h: 0.8, fill: { color: "F8FAFC" } });
      slide10.addText(d.t, { x: 0.7, y: yPos + 0.1, w: 8.5, fontSize: 16, bold: true, color: "000B29" });
      slide10.addText(d.d, { x: 0.7, y: yPos + 0.4, w: 8.5, fontSize: 12, color: "475569" });
    });

    // Slide 11: Dedicação e Prazo
    let slide11 = pres.addSlide({ masterName: "MASTER_SLIDE" });
    slide11.addText("DEDICAÇÃO E PRAZO", { x: 0.5, y: 1.0, fontSize: 32, bold: true, color: "000B29", fontFace: "Arial" });
    slide11.addText("Estrutura da Jornada", { x: 0.5, y: 1.5, fontSize: 18, color: "38BDF8", fontFace: "Arial" });
    
    slide11.addText("Dedicação Estimada:", { x: 0.5, y: 2.2, fontSize: 18, bold: true, color: "000B29" });
    
    slide11.addShape(pres.ShapeType.rect, { x: 0.5, y: 2.6, w: 4.3, h: 0.6, fill: { color: "F0F9FF" } });
    slide11.addText("Presencial", { x: 0.7, y: 2.7, fontSize: 14, color: "0C4A6E" });
    slide11.addText("4 a 5 dias / mês", { x: 3.0, y: 2.7, fontSize: 14, bold: true, color: "0369A1", align: "right" });

    slide11.addShape(pres.ShapeType.rect, { x: 0.5, y: 3.3, w: 4.3, h: 0.6, fill: { color: "F0F9FF" } });
    slide11.addText("Remoto", { x: 0.7, y: 3.4, fontSize: 14, color: "0C4A6E" });
    slide11.addText("12 a 16 horas / mês", { x: 3.0, y: 3.4, fontSize: 14, bold: true, color: "0369A1", align: "right" });
    
    slide11.addShape(pres.ShapeType.rect, { x: 5.2, y: 2.2, w: 4.3, h: 1.7, fill: { color: "000B29" } });
    slide11.addText("Horizonte Recomendado:", { x: 5.4, y: 2.4, w: 3.9, fontSize: 16, color: "FFFFFF" });
    slide11.addText("12 MESES", { x: 5.4, y: 2.8, w: 3.9, fontSize: 36, bold: true, color: "38BDF8", align: "center" });
    slide11.addText("Para uma transformação consistente e consolidada.", { x: 5.4, y: 3.5, w: 3.9, fontSize: 12, color: "94A3B8", align: "center" });

    // Slide 12: Conclusão
    let slide12 = pres.addSlide();
    slide12.background = { color: "FFFFFF" };
    slide12.addText("CONCLUSÃO", { x: 0, y: 1.5, w: "100%", align: "center", fontSize: 48, bold: true, color: "000B29", fontFace: "Arial" });
    slide12.addShape(pres.ShapeType.rect, { x: 4.5, y: 2.4, w: 1.0, h: 0.05, fill: { color: "38BDF8" } });
    slide12.addText("\"Ajustando escopo, dedicação e prazo, construiremos uma jornada valiosa, madura e transformadora para a FlowInvest.\"", {
      x: 1, y: 3.2, w: 8, align: "center", fontSize: 24, color: "475569", italic: true, fontFace: "Arial", lineSpacing: 35
    });
    slide12.addImage({ x: 4.0, y: 5.2, w: 2.0, h: 0.8, path: LOGOS.os7_blue, sizing: { type: 'contain', w: 2.0, h: 0.8 } });
    slide12.addText("OBRIGADO", { x: 0, y: 6.2, w: "100%", align: "center", fontSize: 16, color: "94A3B8", bold: true, fontFace: "Arial" });

    // Save the presentation
    pres.writeFile({ fileName: "Apresentacao_OS7_FlowInvest.pptx" });
  };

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

        <button 
          onClick={exportToPPTX}
          title="Baixar PPTX"
          className="p-3 rounded-full bg-sky-500 hover:bg-sky-600 text-white shadow-lg transition-all ml-4"
        >
          <Download size={24} />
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
