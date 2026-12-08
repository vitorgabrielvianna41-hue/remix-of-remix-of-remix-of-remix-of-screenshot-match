import { assetUrl } from "@/lib/asset-url";
import cityAsset from "@/assets/vice-city-art.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck, Check, CircleDollarSign, Clock3, Eye, Layers3, ListChecks, LockKeyhole, Map, MapPin, Play, ShieldCheck, Smartphone, Trophy, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import mapaChecklist from "@/assets/mapa-checklist.webp.asset.json";
import bonusDinheiro from "@/assets/bonus-dinheiro.png.asset.json";
import bonusTrofeus from "@/assets/bonus-trofeus.png.asset.json";
import bonusAtualizacoes from "@/assets/bonus-atualizacoes.png.asset.json";
import depoimentoNovo1 from "@/assets/depoimento-11.png.asset.json";
import depoimentoNovo2 from "@/assets/depoimento-12.png.asset.json";
import depoimentoNovo3 from "@/assets/depoimento-13.png.asset.json";
import depoimentoNovo4 from "@/assets/depoimento-14.png.asset.json";
import { VideoBackground } from "@/components/sales/video-background";
import { ProductMockup } from "@/components/sales/product-mockup";
import { VisualMap, mapSamples } from "@/components/sales/visual-map";
import { offer, formatPrice } from "@/lib/offer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({ meta: [
    { title: "150 Mapas Visuais GTA 6 — Edição Platina & 100%" },
    { name: "description", content: `Troque horas de vídeos por consulta visual direta. Conheça os 150 Mapas Visuais GTA 6, por R$ 10,00, com garantia de ${offer.guaranteeDays} dias. Guia independente.` },
    { property: "og:title", content: "150 Mapas Visuais GTA 6 — Menos vídeo. Mais jogo." },
    { property: "og:description", content: `Sua jornada rumo à Platina e ao 100%, organizada em 150 mapas visuais. Pagamento único de R$ 10,00 e garantia de ${offer.guaranteeDays} dias.` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: assetUrl(cityAsset) },
    { name: "twitter:image", content: assetUrl(cityAsset) },
  ],
  scripts: [
    { children: 'window.pixelId = "6b08ded7958e08da2e872cb2";' },
    { src: "https://cdn.utmify.com.br/scripts/pixel/pixel.js", async: true, defer: true },
    { src: "https://cdn.utmify.com.br/scripts/utms/latest.js", async: true, defer: true, "data-utmify-prevent-xcod-sck": "", "data-utmify-prevent-subids": "" },
  ] }),
});

const benefits = [
  { icon: Clock3, title: "Seu tempo vale gameplay", text: "Vá ao que interessa, sem assistir a horas de vídeo para encontrar um único ponto." },
  { icon: Zap, title: "Zero enrolação", text: "Informação visual, direta e organizada. O objetivo e a rota, sem rodeios." },
  { icon: Smartphone, title: "Consulte enquanto joga", text: "Abra no celular e mantenha o foco na sua partida, não em outra tela de vídeo." },
  { icon: Map, title: "Rotas mais claras", text: "Veja os pontos e entenda o caminho antes de sair explorando." },
  { icon: MapPin, title: "Menos idas e vindas", text: "Organize sua exploração para não voltar ao mesmo lugar sem necessidade." },
  { icon: Trophy, title: "Foco na Platina e 100%", text: "Um material pensado para quem quer ir além de terminar a história." },
  { icon: ListChecks, title: "Tudo por etapas", text: "Encontre cada categoria e acompanhe sua jornada com mais organização." },
  { icon: Eye, title: "Bateu o olho, encontrou", text: "Mapas feitos para consulta rápida. Mais clareza, menos procura." },
];


const bonuses = [
  { icon: CircleDollarSign, image: assetUrl(bonusDinheiro), title: "Dinheiro", text: "12 métodos para fazer dinheiro, com o ganho publicado nas fontes." },
  { icon: ListChecks, image: assetUrl(mapaChecklist), title: "Códigos e missões", text: "18 códigos, checklist de 91 missões e 28 coisas para não perder." },
  { icon: Trophy, image: assetUrl(bonusTrofeus), title: "Guia de troféus difíceis", text: "Dicas visuais para as conquistas que mais travam os jogadores." },
  { icon: Zap, image: assetUrl(bonusAtualizacoes), title: "Atualizações do material", text: "Receba melhorias e novos mapas adicionados ao guia, sem custo extra." },
];

const testimonials = [
  { image: assetUrl(depoimentoNovo1), width: 681, height: 774, quote: "Os mapas, rotas e checklists tão insanos! Vai facilitar demais pra pegar a Platina. Economizou um tempão já, sem precisar ficar caçando vídeo." },
  { image: assetUrl(depoimentoNovo2), width: 1123, height: 1401, quote: "Os 150 mapas estão top, bem completos! Pode deixar, valeu pelo suporte! Serviço top!" },
  { image: assetUrl(depoimentoNovo3), width: 1254, height: 1254, quote: "Mano, muito brabo kkkkk. Os mapas e checklists ajudam demais, vai facilitar muito no 100% e na Platina!" },
  { image: assetUrl(depoimentoNovo4), width: 1111, height: 1416, quote: "Material muito completo e bem feito. Me ajudou demais a organizar tudo, encontrar os colecionáveis e o 100%." },
];

const faqs = [
  { question: "Como recebo acesso aos 150 mapas?", answer: "O material é digital. Após a confirmação do pagamento, você recebe as instruções de acesso no contato informado na compra. Não há envio de produto físico." },
  { question: "Serve para quem busca a Platina e o 100%?", answer: "Sim. A proposta da Edição Platina & 100% é organizar mapas, rotas e categorias para quem quer acompanhar sua jornada de conclusão. O material é um apoio visual: as conquistas continuam dependendo do seu progresso no jogo." },
  { question: "Posso usar no celular enquanto jogo?", answer: "Sim. Você pode consultar o material digital no celular, tablet ou computador e manter seu jogo aberto na tela principal." },
  { question: "O valor é mensal ou pagamento único?", answer: `É um pagamento único de ${formatPrice(offer.priceInCents)}. Não é uma assinatura e não há mensalidade. As opções de pagamento serão exibidas no checkout.` },
  { question: `Como funciona a garantia de ${offer.guaranteeDays} dias?`, answer: `Você tem ${offer.guaranteeDays} dias de garantia após a compra. Se o material não for para você, solicite o reembolso pelo canal de atendimento informado na confirmação do pedido, dentro desse prazo.` },
  { question: "Esse é um produto oficial da Rockstar Games?", answer: "Não. Este é um guia visual independente feito para jogadores, sem vínculo, afiliação ou endosso da Rockstar Games. GTA e suas marcas pertencem aos respectivos titulares. As imagens exibidas nesta página são prévias ilustrativas, não capturas do jogo nem mapas oficiais." },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#inicio" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="150 Mapas Visuais GTA 6, início"><span className="brand-mark">VI</span><span className="brand-name">150 MAPAS VISUAIS<small>GTA 6 · PLATINA & 100%</small></span></a>;
}

function scrollToOffer() {
  document.getElementById("oferta")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

function PurchaseCTA({ label = "QUERO MEUS 150 MAPAS", onClick }: { label?: string; onClick?: () => void }) {
  return <Button variant="purchase" size="lg" onClick={onClick ?? scrollToOffer}>{label}<ArrowRight /></Button>;
}

function SectionTitle({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent?: string; description?: string }) {
  return <div className="section-heading"><span className="eyebrow"><span />{eyebrow}</span><h2>{title} {accent && <em>{accent}</em>}</h2>{description && <p>{description}</p>}</div>;
}

function Index() {
  const [expandedMap, setExpandedMap] = useState<number | null>(null);
  const [expandedSocial, setExpandedSocial] = useState<number | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);
  const buy = () => { if (offer.checkoutUrl) window.location.assign(offer.checkoutUrl); else setCheckoutOpen(true); };

  return <div id="inicio" className="sales-page">
    <VideoBackground />
    <header className="limited-offer-banner"><Clock3 size={18} /><span>Oferta por tempo limitado!</span></header>
    <main>
      <section className="hero-section">
        <div className="container hero-content">
          <h1 className="hero-title"><em>150 mapas visuais</em> para<br className="desktop-break" /> platinar o GTA 6<br /> sem assistir horas de vídeo</h1>
          <p className="hero-description">Mapas, rotas e checklists para organizar sua jornada rumo à Platina e ao 100%.<br className="desktop-break" /> Consulte, encontre seu próximo objetivo e volte para o jogo.</p>
          <ProductMockup />
          <div className="hero-purchase"><PurchaseCTA onClick={buy} /><p>Pagamento único de <strong>{formatPrice(offer.priceInCents)}</strong><span>·</span> Sem mensalidade</p></div>
          <div className="hero-micro"><span><Zap />Acesso imediato</span><span><Map />150 mapas visuais</span><span><Smartphone />No celular, enquanto joga</span></div>
          <p className="preview-disclaimer">Guia independente. Imagens e mapas ilustrativos.</p>
        </div>
      </section>

      <section className="gallery-section section-space" id="previa"><div className="container"><SectionTitle eyebrow="SUA JORNADA, ORGANIZADA" title="Conheça os mapas visuais" accent="por dentro" description="Categorias organizadas para encontrar o que você precisa, quando precisa." /><div className="map-carousel" aria-label="Prévias dos mapas visuais do guia"><div className="map-carousel-track">{[...mapSamples, ...mapSamples].map((sample, i) => { const index = i % mapSamples.length; const cloned = i >= mapSamples.length; return <article className="gallery-item" key={`${sample.title}-${i}`} aria-hidden={cloned || undefined}><Button variant="preview" className="gallery-preview" aria-label={`Ampliar ${sample.title}`} tabIndex={cloned ? -1 : undefined} onClick={() => setExpandedMap(index)}><VisualMap variant={index} compact /><span className="gallery-expand"><ArrowUpRight /></span></Button><div className="gallery-caption"><span className="mini-tag">{sample.category}</span><h3>{sample.title}</h3><p>{sample.subtitle}</p></div></article>; })}</div></div><p className="gallery-note">Prévias do material do guia. Mapas conceituais, sem vínculo com a Rockstar Games.</p><div className="section-purchase"><PurchaseCTA label="QUERO MEUS MAPAS VISUAIS" onClick={buy} /></div></div></section>

      <section className="benefits-section section-space"><div className="container"><SectionTitle eyebrow="TROQUE O PLAY DO VÍDEO PELO PLAY DO JOGO" title="Menos tempo procurando." accent="Mais tempo conquistando." description="Você não precisa de mais uma maratona de vídeos. Precisa saber para onde ir." /><div className="benefit-grid">{benefits.map(({ icon: Icon, title, text }, i) => <article className={`benefit-card benefit-tone-${i % 3}`} key={title}><span className="benefit-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="audience-section section-space"><div className="container audience-layout"><div className="audience-title"><span className="eyebrow"><span />SEU JEITO DE JOGAR</span><h2>Este material é para quem<br /> quer <em>ir além de zerar o GTA 6</em></h2><p>Terminar a história é só o começo.<br />Você quer a experiência completa.</p><div className="audience-trophy"><Trophy /><span>NÃO É SÓ ZERAR.<br /><strong>É CONQUISTAR TUDO.</strong></span></div></div><div className="audience-list">{[{ title: "Só descansa com a Platina na conta", text: "Quer acompanhar cada etapa rumo ao 100% e às conquistas." }, { title: "Prefere jogar a assistir alguém jogando", text: "Não quer gastar a noite inteira procurando uma resposta em vídeos." }, { title: "Gosta de uma rota clara e objetiva", text: "Prefere bater o olho no mapa e voltar direto para a ação." }, { title: "Não quer deixar nada para trás", text: "Busca uma jornada organizada, com menos idas e vindas." }].map(({ title, text }) => <div className="audience-row" key={title}><span><Check size={17} /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>

      <section className="mid-cta"><div className="container mid-cta-layout"><div><span className="eyebrow">O PRÓXIMO PASSO É SEU</span><h2>Pare de ficar perdido entre vídeos.<br /><em>Tenha sua próxima rota em mãos.</em></h2><p>Destrave seus 150 mapas visuais e volte para o que importa: jogar.</p><PurchaseCTA label="QUERO IR DIRETO AO PONTO" onClick={buy} /><span className="mid-price">150 mapas · {formatPrice(offer.priceInCents)} · Pagamento único</span></div><ProductMockup small /></div></section>

      <section className="bonus-section section-space" id="bonus"><div className="container"><SectionTitle eyebrow="SÓ HOJE, JUNTO COM SEUS MAPAS" title="Bônus exclusivos" accent="de presente" description="Leve materiais extras que completam sua jornada rumo à Platina — sem pagar nada a mais." /><div className="bonus-grid">{bonuses.map(({ image, title, text }, i) => <article className={`bonus-card bonus-tone-${i % 4}`} key={title}><span className="bonus-tag">BÔNUS 0{i + 1}</span><img className="bonus-image" src={image} alt={`Bônus ${i + 1}: ${title}`} loading="lazy" width={1254} height={1254} /><h3>{title}</h3><p>{text}</p><span className="bonus-free">GRÁTIS</span></article>)}</div></div></section>

      <section className="access-section section-space"><div className="container"><SectionTitle eyebrow="DO ACESSO À PARTIDA" title="Seu material pronto para consultar" accent="de onde estiver" /><div className="access-grid">{[{ icon: LockKeyhole, title: "Pagamento único", text: "Sem assinatura ou mensalidade." }, { icon: Layers3, title: "Receba seu acesso", text: "Instruções após a confirmação do pagamento." }, { icon: Smartphone, title: "Abra no seu dispositivo", text: "Celular, tablet ou computador." }, { icon: Trophy, title: "Siga sua jornada", text: "Consulte os mapas a cada novo objetivo." }].map(({ icon: Icon, title, text }, i) => <article className="access-step" key={title}><span className="access-icon"><Icon size={22} /></span><span className="access-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="offer-section section-space" id="oferta"><div className="container"><SectionTitle eyebrow="MAIS JOGO. MENOS PROCURA." title="O que muda com os" accent="150 mapas visuais" description="Um único pagamento. Seus 150 mapas visuais. Muito mais foco na sua jornada." /><div className="offer-comparison"><div className="complete-offer"><div className="offer-ribbon"><Trophy size={15} />SUA EDIÇÃO PLATINA & 100%</div><div className="offer-cover"><ProductMockup small /></div><div className="offer-inner"><span className="comparison-eyebrow">ACESSO COMPLETO</span><h3>150 MAPAS VISUAIS<span>GTA 6</span></h3><p className="offer-subtitle">Todo o pacote. Um único pagamento.</p><div className="price"><span>R$</span><strong>10<span>,00</span></strong></div><span className="payment-note">Pagamento único · Sem mensalidade</span><ul>{[`${offer.mapCount} mapas visuais para consulta rápida`, "Conteúdo organizado em seis módulos", "4 bônus exclusivos inclusos", "Acesso digital após a confirmação", "Consulte no celular, tablet ou computador", `${offer.guaranteeDays} dias de garantia`].map(text => <li key={text}><Check size={16} />{text}</li>)}</ul><PurchaseCTA label="QUERO ACESSO COMPLETO" onClick={buy} /><div className="offer-security"><LockKeyhole size={13} /><span>Material digital</span><span>·</span><ShieldCheck size={13} /><span>Garantia de {offer.guaranteeDays} dias</span></div></div></div></div></div></section>

      <section className="social-section section-space" id="provas"><div className="container"><SectionTitle eyebrow="QUEM JÁ ESTÁ COM OS MAPAS EM MÃOS" title="O que diz" accent="quem já garantiu" description="Conversas enviadas por quem recebeu o material e voltou para contar o que achou." /><div className="social-carousel" aria-label="Depoimentos de clientes"><div className="social-carousel-track">{[...testimonials, ...testimonials].map((item, i) => { const index = i % testimonials.length; const cloned = i >= testimonials.length; return <article className={`social-item social-tone-${index}`} key={`${index}-${i}`} aria-hidden={cloned || undefined}><Button variant="preview" className="social-shot" aria-label="Ampliar conversa de cliente verificado" tabIndex={cloned ? -1 : undefined} onClick={() => setExpandedSocial(index)}><img src={item.image} alt="Conversa de cliente verificado" loading="lazy" width={item.width} height={item.height} /><span className="gallery-expand"><ArrowUpRight /></span></Button><div className="gallery-caption"><span className="social-name"><BadgeCheck size={14} />Cliente verificado</span><p className="social-quote">{item.quote}</p></div></article>; })}</div></div></div></section>

      <section className="guarantee-section" aria-labelledby="guarantee-title"><div className="container guarantee-layout"><div className="guarantee-seal"><ShieldCheck size={34} aria-hidden="true" /><strong>{offer.guaranteeDays}</strong><span>DIAS DE GARANTIA</span></div><div className="guarantee-copy"><span className="eyebrow">SUA COMPRA, SEM PRESSÃO</span><h2 id="guarantee-title">Conheça o material <em>com {offer.guaranteeDays} dias de garantia</em></h2><p>Você tem <strong>{offer.guaranteeDays} dias</strong> para conhecer o material. Se não for para você, solicite o reembolso dentro do prazo. Simples assim.</p></div></div></section>

      <section className="faq-section section-space" id="faq"><div className="container faq-container"><SectionTitle eyebrow="SEM DÚVIDAS NO CAMINHO" title="Perguntas" accent="frequentes" /><Accordion type="single" collapsible className="faq-accordion">{faqs.map((faq, i) => <AccordionItem value={`faq-${i}`} key={faq.question}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent>{faq.answer}</AccordionContent></AccordionItem>)}</Accordion><div className="faq-bottom"><ShieldCheck size={17} /><span>150 mapas visuais. Pagamento único. {offer.guaranteeDays} dias de garantia.</span></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-top"><Brand footer /><span className="footer-motto">MENOS VÍDEO. <em>MAIS JOGO.</em></span><div className="footer-links"><Button variant="link" onClick={() => setLegal("terms")}>Termos de uso</Button><Button variant="link" onClick={() => setLegal("privacy")}>Privacidade</Button></div></div><div className="footer-bottom"><p>© 2026 · 150 Mapas Visuais. Todos os direitos reservados.</p><p>Guia visual independente feito para jogadores. Sem vínculo oficial com a Rockstar Games.<br />GTA, Grand Theft Auto e suas marcas pertencem aos respectivos titulares. Imagens ilustrativas.</p></div></div></footer>

    <Dialog open={expandedMap !== null} onOpenChange={open => { if (!open) setExpandedMap(null); }}><DialogContent className="map-dialog"><DialogTitle>{expandedMap !== null ? mapSamples[expandedMap]?.title : "Prévia do mapa"}</DialogTitle><DialogDescription>Prévia do material do guia. Mapa conceitual, sem vínculo com a Rockstar Games.</DialogDescription>{expandedMap !== null && <VisualMap variant={expandedMap} />}</DialogContent></Dialog>
    <Dialog open={expandedSocial !== null} onOpenChange={open => { if (!open) setExpandedSocial(null); }}><DialogContent className="social-dialog"><DialogTitle>Conversa de cliente verificado</DialogTitle><DialogDescription>Conversa enviada por quem já recebeu o material.</DialogDescription>{expandedSocial !== null && <img className="social-dialog-image" src={testimonials[expandedSocial]?.image} alt="Conversa de cliente verificado" />}</DialogContent></Dialog>
    <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}><DialogContent><DialogTitle>A compra ainda não está disponível</DialogTitle><DialogDescription>O acesso completo custa {formatPrice(offer.priceInCents)}, com pagamento único e {offer.guaranteeDays} dias de garantia. O link de pagamento estará disponível em breve.</DialogDescription><Button variant="purchase" onClick={() => setCheckoutOpen(false)}>ENTENDI<Check /></Button></DialogContent></Dialog>
    <Dialog open={legal !== null} onOpenChange={open => { if (!open) setLegal(null); }}><DialogContent><DialogTitle>{legal === "terms" ? "Termos de uso" : "Privacidade"}</DialogTitle><DialogDescription>{legal === "terms" ? `Guia digital independente destinado à consulta pessoal. O produto não inclui o jogo GTA 6 e não tem vínculo com a Rockstar Games. As prévias são ilustrativas. A oferta tem pagamento único de R$ 10,00 e garantia de ${offer.guaranteeDays} dias. As condições de entrega e atendimento devem ser consultadas na confirmação da compra.` : "Esta página não solicita dados pessoais em formulários e não mantém cadastros de clientes. Ao seguir para uma plataforma de pagamento, consulte a política de privacidade dessa plataforma antes de informar seus dados."}</DialogDescription></DialogContent></Dialog>
  </div>;
}
