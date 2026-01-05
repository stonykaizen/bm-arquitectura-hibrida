
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area,
  Label,
  LabelList
} from 'recharts';
import { 
  Cpu, 
  Target, 
  Binary, 
  Clock, 
  Zap,
  LayoutDashboard,
  Flame,
  Gauge,
  Info
} from 'lucide-react';
import { BENCHMARK_DATA, COLORS } from './constants';
import { KPICard } from './components/KPICard';
import { ComparisonCard } from './components/ComparisonCard';

const App: React.FC = () => {
  const axisLabelStyle = {
    fill: '#4b5563',
    fontSize: '9px',
    fontFamily: 'JetBrains Mono',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    fontWeight: 600
  };

  const dataLabelStyle = {
    fontSize: '10px',
    fontFamily: 'JetBrains Mono',
    fontWeight: 700,
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col gap-8 max-w-[1600px] mx-auto overflow-x-hidden">
      {/* Hero Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-gray-800">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-white font-mono tracking-tight leading-none mb-4">
            BENCHMARK DE RENDIMIENTO: <span className="text-cyan-500">LLAMA 3B + ARQUITECTURA HÍBRIDA</span>
          </h1>
          <p className="text-gray-400 text-lg flex items-center gap-2">
            Análisis de Complejidad <span className="text-cyan-400 font-mono font-bold">O(1)</span> vs. Crecimiento Lineal <span className="text-red-500 font-mono font-bold">O(n)</span>
          </p>
        </div>
      </header>

      {/* KPI Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard 
          label="Speedup Factor" 
          value="12.5x Más Rápido" 
          subtext="Basado en el caso P6 (82k): 289.99s vs 23.23s. Mejora dramática en procesamiento de largo contexto." 
          icon={<Zap size={24} />}
        />
        <KPICard 
          label="Memoria KV-Cache" 
          value="Reducción del 88%" 
          subtext="KV-Cache mantenido estable en ~380 tokens vs saturación en ~3150 tokens del baseline." 
          icon={<Cpu size={24} />}
        />
        <KPICard 
          label="Precisión / Recall" 
          value="100% Recuperación" 
          subtext="Recuperación exacta de información específica en textos de hasta 82,700 palabras." 
          icon={<Target size={24} />}
        />
      </section>

      {/* Description of Tests Section */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-white font-mono flex items-center gap-2 border-l-4 border-cyan-500 pl-3">
          <Info className="text-cyan-500" size={20} />
          DICCIONARIO DE PRUEBAS (DATASET)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {BENCHMARK_DATA.map((test) => (
            <div key={test.name} className="bg-gray-900/30 border border-gray-800 p-4 rounded-lg flex flex-col gap-2">
              <div className="text-cyan-500 font-mono font-bold text-xs">{test.name}</div>
              <div className="text-white text-[11px] font-bold uppercase tracking-wide leading-tight">{test.topic}</div>
              <div className="text-gray-500 text-[10px] leading-relaxed">{test.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Charts Grid Section (2x2) */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Chart 1: Time */}
        <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl relative">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white font-mono flex items-center gap-2 uppercase tracking-wide text-sm">
              <Clock size={16} className="text-cyan-500" />
              1) Tiempo Total de Respuesta (Segundos)
            </h2>
          </div>
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BENCHMARK_DATA} margin={{ top: 30, right: 30, left: 35, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Prueba (Número de Palabras)" offset={-15} position="insideBottom" style={axisLabelStyle} />
                </XAxis>
                <YAxis stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Segundos (s)" angle={-90} position="insideLeft" offset={-25} style={axisLabelStyle} />
                </YAxis>
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
                <Line name="Baseline (Tradicional)" type="monotone" dataKey="baselineTime" stroke={COLORS.baseline} strokeWidth={2} dot={{ fill: COLORS.baseline, r: 4 }}>
                  <LabelList dataKey="baselineTime" position="top" style={{ ...dataLabelStyle, fill: COLORS.baseline }} offset={10} />
                </Line>
                <Line name="Patente (Tu Sistema)" type="monotone" dataKey="patentTime" stroke={COLORS.patent} strokeWidth={3} dot={{ fill: COLORS.patent, r: 5 }}>
                  <LabelList dataKey="patentTime" position="bottom" style={{ ...dataLabelStyle, fill: COLORS.patent }} offset={10} />
                </Line>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: KV Cache */}
        <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white font-mono flex items-center gap-2 uppercase tracking-wide text-sm">
              <Binary size={16} className="text-cyan-500" />
              2) Uso KV Cache (Tokens)
            </h2>
          </div>
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={BENCHMARK_DATA} margin={{ top: 30, right: 30, left: 45, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Prueba (Número de Palabras)" offset={-15} position="insideBottom" style={axisLabelStyle} />
                </XAxis>
                <YAxis stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Tokens" angle={-90} position="insideLeft" offset={-35} style={axisLabelStyle} />
                </YAxis>
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
                <Area name="Baseline (Tradicional)" type="step" dataKey="baselineKV" stroke={COLORS.baseline} fill="transparent" strokeWidth={2}>
                  <LabelList dataKey="baselineKV" position="top" style={{ ...dataLabelStyle, fill: COLORS.baseline }} offset={10} />
                </Area>
                <Area name="Patente (Tu Sistema)" type="monotone" dataKey="patentKV" stroke={COLORS.patent} fill="transparent" strokeWidth={3}>
                  <LabelList dataKey="patentKV" position="bottom" style={{ ...dataLabelStyle, fill: COLORS.patent }} offset={10} />
                </Area>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Energy Consumption */}
        <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white font-mono flex items-center gap-2 uppercase tracking-wide text-sm">
              <Flame size={16} className="text-cyan-500" />
              3) Energía Estimada (Joules)
            </h2>
          </div>
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BENCHMARK_DATA} margin={{ top: 30, right: 30, left: 85, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Prueba (Número de Palabras)" offset={-15} position="insideBottom" style={axisLabelStyle} />
                </XAxis>
                <YAxis stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Energía (Joules)" angle={-90} position="insideLeft" offset={-75} style={axisLabelStyle} />
                </YAxis>
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
                <Line name="Baseline (Tradicional)" type="monotone" dataKey="baselineEnergy" stroke={COLORS.baseline} strokeWidth={2} dot={{ fill: COLORS.baseline, r: 4 }}>
                  <LabelList dataKey="baselineEnergy" position="top" style={{ ...dataLabelStyle, fill: COLORS.baseline }} offset={10} />
                </Line>
                <Line name="Patente (Tu Sistema)" type="monotone" dataKey="patentEnergy" stroke={COLORS.patent} strokeWidth={3} dot={{ fill: COLORS.patent, r: 5 }}>
                  <LabelList dataKey="patentEnergy" position="bottom" style={{ ...dataLabelStyle, fill: COLORS.patent }} offset={10} />
                </Line>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Velocidad de Procesamiento (LineChart) */}
        <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white font-mono flex items-center gap-2 uppercase tracking-wide text-sm">
              <Gauge size={16} className="text-cyan-500" />
              4) Velocidad de Procesamiento (Tok/s)
            </h2>
          </div>
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BENCHMARK_DATA} margin={{ top: 30, right: 30, left: 45, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Prueba (Número de Palabras)" offset={-15} position="insideBottom" style={axisLabelStyle} />
                </XAxis>
                <YAxis stroke="#4b5563" fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={false}>
                  <Label value="Tokens por segundo" angle={-90} position="insideLeft" offset={-35} style={axisLabelStyle} />
                </YAxis>
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontFamily: 'JetBrains Mono' }} />
                <Line name="Baseline (Tradicional)" type="monotone" dataKey="baselineWps" stroke={COLORS.baseline} strokeWidth={2} dot={{ fill: COLORS.baseline, r: 4 }}>
                   <LabelList dataKey="baselineWps" position="top" style={{ ...dataLabelStyle, fill: COLORS.baseline }} offset={12} />
                </Line>
                <Line name="Patente (Tu Sistema)" type="monotone" dataKey="patentWps" stroke={COLORS.patent} strokeWidth={3} dot={{ fill: COLORS.patent, r: 5 }}>
                  <LabelList dataKey="patentWps" position="bottom" style={{ ...dataLabelStyle, fill: COLORS.patent }} offset={12} />
                </Line>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Qualitative Comparison Section */}
      <section className="flex flex-col gap-4 mb-8">
        <h2 className="text-xl font-bold text-white font-mono flex items-center gap-2 border-l-4 border-cyan-500 pl-3">
          <LayoutDashboard className="text-cyan-500" size={24} />
          AUDITORÍA FINAL: RESULTADOS DE TEXTO
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <ComparisonCard 
            title="P1: El Principito (672 p.)"
            baselineResult="Fallo. Respuesta: 'No se menciona su nombre en el texto'."
            patentResult="Éxito. Respuesta: 'José Luis'."
            detailLabel="Latencia"
            detailValue="72.96s vs 16.25s"
          />
          <ComparisonCard 
            title="P2: El Hidalgo (1.8k p.)"
            baselineResult="Fallo. Mezcla de nombres con otros personajes secundarios."
            patentResult="Éxito. Identificación precisa del hidalgo millonario."
            detailLabel="KV Cache"
            detailValue="3088 vs 379"
          />
          <ComparisonCard 
            title="P3: Auditoría (7.8k p.)"
            baselineResult="Error. Falla en el cálculo de ganancias acumuladas."
            patentResult="Éxito. Extracción exacta de cifras financieras 2019-24."
            detailLabel="Tokens/s"
            detailValue="0.1 vs 8.2"
          />
          <ComparisonCard 
            title="P4: Estructura (8.3k p.)"
            baselineResult="Fallo. 'No se localiza el capítulo sobre ausencia'."
            patentResult="Éxito. Indexación perfecta del tema solicitado."
            detailLabel="Energía (J)"
            detailValue="247k vs 21k"
          />
          <ComparisonCard 
            title="P5: Inflación (17.6k p.)"
            baselineResult="Amnesia. Respuesta incompleta o genérica."
            patentResult="Éxito. Respuesta: '23 % anual'."
            detailLabel="Latencia"
            detailValue="320.73s vs 32.34s"
          />
          <ComparisonCard 
            title="P6: Don Quijote (82.7k p.)"
            baselineResult="Alucinación. 'El texto no menciona el número de perros'."
            patentResult="Exactitud. 'Tenía dos perros. Uno marrón y otro negro'."
            detailLabel="Tiempo de ahorro"
            detailValue="266.76s ahorrados"
          />
        </div>
      </section>
    </div>
  );
};

export default App;
