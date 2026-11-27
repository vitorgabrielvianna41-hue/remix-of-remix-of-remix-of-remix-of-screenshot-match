import { assetUrl } from "@/lib/asset-url";
import cityAsset from "@/assets/vice-city-art.asset.json";
import { Check, Trophy } from "lucide-react";
import { VisualMap } from "./visual-map";

export function ProductMockup({ small = false }: { small?: boolean }) {
  return (
    <div className={`product-mockup ${small ? "product-mockup-small" : ""}`}>
      <div className="mockup-browser"><div className="browser-chrome"><span className="browser-dots"><i /><i /><i /></span><span>SEU PRÓXIMO OBJETIVO, NO MAPA.</span><span>150 MAPAS</span></div><VisualMap variant={0} /></div>
      <div className="mockup-book"><img src={assetUrl(cityAsset)} alt="Arte original de uma cidade costeira com palmeiras e pôr do sol rosa" /><div className="book-top">GUIA VISUAL INDEPENDENTE</div><div className="book-title"><span className="book-gta">GTA<span>6</span></span><strong>150 MAPAS<br />VISUAIS</strong><span className="book-edition">EDIÇÃO PLATINA & 100%</span></div><div className="book-footer"><Trophy size={16} /><span>MENOS VÍDEO.<br /><b>MAIS JOGO.</b></span><span className="book-150">150</span></div></div>
      <div className="mockup-phone"><div className="phone-notch" /><div className="phone-heading">GTA<span>VI</span><small>SEU GUIA DE BOLSO</small></div><VisualMap variant={2} compact /><div className="phone-checklist"><strong>CHECKLIST DA JORNADA</strong>{["Sua próxima missão", "Colecionáveis na rota", "Mais perto do 100%"].map(text => <span key={text}><Check size={10} />{text}</span>)}</div></div>
      {!small && <div className="mockup-seal"><Trophy size={22} /><span>EDIÇÃO<strong>PLATINA<br />& 100%</strong></span></div>}
    </div>
  );
}