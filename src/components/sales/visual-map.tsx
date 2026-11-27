import { assetUrl } from "@/lib/asset-url";
import { MapPin, Route, Check, Layers } from "lucide-react";
import leonidaMap from "@/assets/mapa-leonida.webp.asset.json";
import colecionaveisMap from "@/assets/mapa-colecionaveis.webp.asset.json";
import pontosMap from "@/assets/mapa-pontos-de-interesse.webp.asset.json";
import regionalMap from "@/assets/mapa-regional.webp.asset.json";
import checklistMap from "@/assets/mapa-checklist.webp.asset.json";

export const mapSamples = [
  { title: "Leonida de ponta a ponta", category: "MAPA GERAL", subtitle: "Do monte Kalaga ao mar, em uma única vista.", url: assetUrl(leonidaMap), alt: "Mapa geral de Leonida com montanhas, baías, cidades e rodovias destacadas, com legenda de missões" },
  { title: "Mapa de colecionáveis", category: "COLECIONÁVEIS", subtitle: "Estrelas, fotos, cartas e baús na sua rota.", url: assetUrl(colecionaveisMap), alt: "Mapa de colecionáveis de Vice City com marcadores de itens escondidos e legenda" },
  { title: "Pontos de interesse", category: "INTERESSE", subtitle: "Oito destaques numerados, do mirante ao porto.", url: assetUrl(pontosMap), alt: "Mapa de pontos de interesse com oito locais numerados, legenda e painel de destaques" },
  { title: "Mapa regional", category: "REGIONAL", subtitle: "Centro, serra, pantanal e ilhas sem se perder.", url: assetUrl(regionalMap), alt: "Mapa regional com centro urbano, zonas industriais, praia e arquipélago, com legenda" },
  { title: "Mapa + checklist", category: "CHECKLIST", subtitle: "Marque o que falta e volte para o jogo.", url: assetUrl(checklistMap), alt: "Mapa com painel lateral de checklist de dez itens e legenda" },
];

export function VisualMap({ variant = 0, compact = false }: { variant?: number; compact?: boolean }) {
  const sample = mapSamples[variant % mapSamples.length] ?? mapSamples[0];
  if (!sample) return null;
  return (
    <div className={`visual-map ${compact ? "visual-map-compact" : ""}`}>
      <div className="map-topbar"><span className="map-brand">GTA<span>VI</span> / MAPAS VISUAIS</span><span className="map-category">{sample.category}</span></div>
      <div className="map-canvas"><img className="map-drawing" src={sample.url} alt={sample.alt} loading="eager" decoding="async" /><div className="map-floating-label"><MapPin size={13} /> {sample.title}</div><div className="map-zoom"><span>+</span><span>−</span></div></div>
      <div className="map-legend"><span><Route size={12} /> Rota sugerida</span><span><Check size={12} /> Pontos de interesse</span><Layers size={13} /></div>
    </div>
  );
}
