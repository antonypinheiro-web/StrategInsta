import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Zap, Instagram, Sparkles, Target, Calendar, TrendingUp, Users, BookOpen, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";
import { CREDIT_PACKS, brl } from "@/lib/credit-packs";
import logo from "@/assets/logo.png";

// ─── Dados ────────────────────────────────────────────────────────────────────

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Conta sobre o seu negócio",
    description: "Preencha um briefing guiado, em 5 etapas, sobre seu nicho, público, produtos e objetivos. O rascunho fica salvo.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    step: "02",
    title: "A IA cria sua estratégia",
    description: "A IA usa suas respostas para montar cada parte: perfil de cliente, bio, Stories, matriz de conteúdo, calendário e plano de ação. Você revisa e avança etapa por etapa.",
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    step: "03",
    title: "Execute e cresça",
    description: "Você sabe o que postar e quando. Escolha uma ideia e gere o roteiro com a legenda pronta para publicar.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
];

const FEATURES = [
  { icon: <Target className="w-6 h-6" />, title: "Perfil do Cliente Ideal", description: "Entenda profundamente quem é o seu cliente, o que ele sente, o que quer e como falar com ele." },
  { icon: <Instagram className="w-6 h-6" />, title: "Bio Otimizada", description: "3 opções de bio para o seu negócio, dentro do limite de 150 caracteres e com um próximo passo claro." },
  { icon: <BookOpen className="w-6 h-6" />, title: "Estratégia de Stories", description: "Plano de 7 dias de stories com objetivo, tipo de conteúdo e dicas de execução para cada dia da semana." },
  { icon: <Calendar className="w-6 h-6" />, title: "Calendário de 30 Dias", description: "Cada dia com formato, tema, orientação de legenda e hashtags. O roteiro e a legenda pronta você gera para os conteúdos que escolher." },
  { icon: <TrendingUp className="w-6 h-6" />, title: "Ideias de Monetização", description: "3 ideias de oferta ligadas ao seu negócio, com público, recursos necessários, riscos e o que validar antes de investir." },
  { icon: <Zap className="w-6 h-6" />, title: "Plano de Ação Semanal", description: "4 semanas de tarefas priorizadas, adaptadas ao seu nível de experiência no Instagram." },
];

const PERSONAS = [
  {
    emoji: "🧰",
    title: "Quem presta serviços",
    description: "Você atende, vende e ainda cuida do Instagram. Tenha um plano ligado ao que você oferece e à sua rotina.",
    cta: "Ideias para mostrar seu trabalho",
  },
  {
    emoji: "🏪",
    title: "Quem tem um negócio local",
    description: "Sua empresa depende da região e o perfil vive parado. Saiba o que publicar para ser lembrado por quem está perto.",
    cta: "Comece com 30 TPs grátis",
    highlight: true,
  },
  {
    emoji: "📦",
    title: "Quem vende produtos",
    description: "Você posta foto de produto e não sabe o que mais dizer. Receba temas que respondem dúvidas e apresentam sua oferta.",
    cta: "Uma matriz com 25 ideias de conteúdo",
  },
];

const FAQS = [
  {
    question: "Preciso ter conhecimento de marketing para usar?",
    answer: "Não. O briefing guia você com perguntas sobre o seu negócio. Se você souber descrever o que vende e para quem, já consegue começar.",
  },
  {
    question: "A estratégia realmente é personalizada para o meu negócio?",
    answer: "Sim. Cada estratégia é gerada a partir das suas respostas: nicho, público, tom de voz, produtos e objetivos. Quanto mais detalhes você der, mais específica ela fica.",
  },
  {
    question: "Quanto tempo leva para gerar uma estratégia completa?",
    answer: "Depende do quanto você detalha o briefing e revisa. A estratégia é gerada em 6 etapas e você confirma cada uma antes de seguir. As etapas concluídas ficam salvas, então dá para parar e continuar depois.",
  },
  {
    question: "Posso usar para mais de um perfil do Instagram?",
    answer: "Por enquanto, cada conta atende um negócio. Você pode criar e salvar várias estratégias para ele, mas o app ainda não separa clientes ou marcas diferentes.",
  },
  {
    question: "Preciso pagar para começar?",
    answer: "Não. Ao criar a conta você recebe 30 TPs, a moeda do app, que não expiram. Não precisa de cartão de crédito para começar.",
  },
  {
    question: "Tem mensalidade? Os TPs expiram?",
    answer: "Não tem mensalidade nem assinatura para cancelar. Você compra um pacote de TPs quando precisar, e eles não expiram.",
  },
];

// ─── Componente ───────────────────────────────────────────────────────────────

export default function Landing() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const goToApp = () => navigate("/login");

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Navbar ─────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <img src={logo} alt="ThinkPost" className="h-8 w-auto logo-theme-aware" />
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={goToApp}>Entrar</Button>
            <Button size="sm" variant="gradient" onClick={goToApp}>
              Começar grátis
            </Button>
          </div>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Gradient blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-6 border border-purple-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Estratégia de Instagram com inteligência artificial
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Sua estratégia completa{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              de Instagram
            </span>
            <br />feita para o seu negócio
          </h1>

          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Pare de perder horas tentando decidir o que postar. O ThinkPost usa as informações
            do seu negócio para montar um plano de conteúdo personalizado, que você revisa e executa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Button size="lg" variant="gradient" onClick={goToApp}
              className="text-base px-8 h-13 shadow-lg shadow-purple-500/25">
              <Sparkles className="w-5 h-5 mr-2" />
              Criar minha estratégia grátis
            </Button>
            <Button size="lg" variant="outline" onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-base px-8 h-13">
              Como funciona
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Social proof numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {[
              { value: "7 seções", label: "de estratégia geradas" },
              { value: "30 dias", label: "de calendário editorial" },
              { value: "25 ideias", label: "na matriz de conteúdo" },
              { value: "100%", label: "personalizado para você" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">{s.value}</div>
                <div className="text-xs text-foreground/50 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Como Funciona ──────────────────────────────────────────────────── */}
      <section id="como-funciona" className="py-20 px-6 bg-muted/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Como funciona</h2>
            <p className="text-foreground/60 max-w-xl mx-auto">Simples e sem complicação. Três passos para você ter uma estratégia profissional.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.step} className="relative bg-card border border-border rounded-2xl p-8 text-center hover:border-purple-400 transition-colors">
                <div className="text-6xl font-black text-foreground/5 absolute top-4 right-6">{step.step}</div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white mx-auto mb-5">
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Funcionalidades ────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tudo que você precisa para{" "}
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">dominar o Instagram</span>
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">Uma estratégia completa em 7 seções, cada uma gerada com IA e 100% personalizada para o seu negócio.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="card-elevated p-6 hover:border-purple-400 transition-all">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/10 to-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Para quem é ────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-muted/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Para quem é o ThinkPost?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PERSONAS.map((p, i) => (
              <div key={i} className={`rounded-2xl p-8 border transition-all ${p.highlight
                ? 'bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 text-white border-transparent shadow-xl shadow-purple-500/30'
                : 'bg-card border-border hover:border-purple-400'}`}>
                <div className="text-4xl mb-4">{p.emoji}</div>
                <h3 className={`font-bold text-xl mb-3 ${p.highlight ? 'text-white' : ''}`}>{p.title}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${p.highlight ? 'text-white/80' : 'text-foreground/60'}`}>{p.description}</p>
                <p className={`text-xs font-semibold ${p.highlight ? 'text-white/70' : 'text-purple-600 dark:text-purple-400'}`}>{p.cta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Preços ────────────────────────────────────────────────────────── */}
      <section id="planos" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Preços</h2>
            <p className="text-foreground/60">Sem assinatura. Você compra TPs quando precisar e eles não expiram.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="font-bold text-lg">Primeiro acesso</h3>
              <div className="text-3xl font-extrabold my-3">Grátis</div>
              <ul className="flex-1 space-y-2 mb-6 text-sm">
                {["30 TPs ao criar a conta", "Sem cartão de crédito", "Use em qualquer função do app"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-foreground/70"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{item}</li>
                ))}
              </ul>
              <Button onClick={goToApp} variant="outline" size="sm">Começar grátis</Button>
            </div>
            {CREDIT_PACKS.map((pack, index) => {
              const highlight = index === CREDIT_PACKS.length - 1;
              return (
                <div key={pack.id} className={`relative flex flex-col rounded-2xl border p-6 ${highlight
                  ? "border-purple-500 shadow-xl shadow-purple-500/10 bg-gradient-to-b from-purple-500/5 to-transparent"
                  : "border-border bg-card"}`}>
                  {highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold rounded-full whitespace-nowrap">
                      Melhor valor
                    </span>
                  )}
                  <h3 className="font-bold text-lg">{pack.credits} TPs</h3>
                  <div className="text-3xl font-extrabold my-3">{brl(pack.priceCents)}</div>
                  <ul className="flex-1 space-y-2 mb-6 text-sm">
                    {["TPs não expiram", "Use em qualquer função do app", "Sem assinatura"].map(item => (
                      <li key={item} className="flex items-center gap-2 text-foreground/70"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{item}</li>
                    ))}
                  </ul>
                  <Button onClick={goToApp} variant={highlight ? "gradient" : "outline"} size="sm">Começar</Button>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-center text-xs text-foreground/50">Reembolso integral em até 7 dias para pacote não usado.</p>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas frequentes</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-medium text-sm">{faq.question}</span>
                  {openFaq === i
                    ? <ChevronUp className="w-4 h-4 text-foreground/40 shrink-0" />
                    : <ChevronDown className="w-4 h-4 text-foreground/40 shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-foreground/60 leading-relaxed border-t border-border pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Final ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 rounded-3xl p-12 shadow-2xl shadow-purple-500/20">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Pronto para ter uma estratégia que realmente funciona?
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Crie sua primeira estratégia grátis agora. Sem cartão de crédito.
            </p>
            <Button size="lg" onClick={goToApp}
              className="bg-white text-primary hover:bg-white/90 font-bold text-base px-10 h-13 shadow-lg">
              <Sparkles className="w-5 h-5 mr-2" />
              Começar grátis agora
            </Button>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <img src={logo} alt="ThinkPost" className="h-7 w-auto logo-theme-aware" />
          <p className="text-sm text-foreground/40 text-center">
            Desenvolvido por{" "}
            <a href="https://www.instagram.com/antonypinheiro.eu" target="_blank" rel="noopener noreferrer"
              className="text-primary hover:underline">
              Antony Pinheiro
            </a>{" "}
            · © {new Date().getFullYear()} ThinkPost
            <br />CNPJ 41.965.425/0001-12
          </p>
          <div className="flex gap-4 text-sm text-foreground/40">
            <button onClick={goToApp} className="hover:text-foreground transition-colors">Entrar</button>
            <span>·</span>
            <button onClick={() => document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-foreground transition-colors">Planos</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
