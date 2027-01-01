import { createFileRoute, ClientOnly } from '@tanstack/react-router';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowDown, Menu, Plus, RotateCcw, MoveHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import logo from '@/assets/caresse-logo.png.asset.json';
import bottle from '@/assets/caresse-flacon.png.asset.json';
import material from '@/assets/caresse-matiere.png.asset.json';

const ProductScene = lazy(() => import('@/components/caresse/ProductScene'));
const sections = [{ id: 'maison', name: 'La Maison' }, { id: 'signature', name: 'La Signature' }, { id: 'rituel', name: 'Le Rituel' }];
export const Route = createFileRoute('/')({
  head: () => ({ meta: [ { title: 'Caresse — L’art du raffinement' }, { name: 'description', content: 'Découvrez l’univers Caresse. Une rencontre entre élégance, sensorialité et raffinement.' }, { property: 'og:title', content: 'Caresse — L’art du raffinement' }, { property: 'og:description', content: 'Une rencontre entre élégance, sensorialité et raffinement.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' } ] }),
  component: Home,
});
function Home() {
  const [angle, setAngle] = useState(0);
  const [detail, setDetail] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setReady(true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => { if (heroRef.current && !reduce) heroRef.current.style.setProperty('--parallax', `${Math.min(window.scrollY * .16, 140)}px`); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const rituals = [ { title: 'Le temps pour soi', subtitle: '01 — L’INSTANT', text: 'Faire une pause. Laisser le monde attendre. Le rituel Caresse commence par un instant qui n’appartient qu’à vous.' }, { title: 'L’éveil des sens', subtitle: '02 — LE GESTE', text: 'La beauté d’un geste simple, la délicatesse d’une attention. Découvrez une vision du soin où chaque détail compte.' }, { title: 'L’art du quotidien', subtitle: '03 — LE RITUEL', text: 'Donner une place au beau, chaque jour. Imaginer le soin comme un rendez-vous avec soi-même, sans précipitation.' } ];
  return <div data-client-ready={ready ? 'true' : 'false'}>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="site-header">
      <a href="#accueil" className="brand" aria-label="Caresse — accueil"><img src={logo.url} alt="Laboratoire Caresse Raffinement" /></a>
      <nav className="desktop-nav" aria-label="Navigation principale">{sections.map(s => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}</nav>
      <a className="header-link" href="#signature">Entrer dans l’univers <ArrowUpRight size={15} /></a>
      <Sheet><SheetTrigger asChild><button className="mobile-menu icon-button" aria-label="Ouvrir le menu"><Menu size={23} /></button></SheetTrigger><SheetContent className="mobile-sheet" onCloseAutoFocus={event => event.preventDefault()}><SheetTitle className="font-display text-3xl">Caresse</SheetTitle><SheetDescription>L’art du raffinement</SheetDescription><nav aria-label="Navigation mobile">{sections.map(s => <SheetClose asChild key={s.id}><a href={`#${s.id}`}>{s.name}<ArrowUpRight size={20} /></a></SheetClose>)}</nav></SheetContent></Sheet>
    </header>
    <main id="contenu">
      <section id="accueil" className="hero">
        <div className="hero-art" ref={heroRef}><img src={bottle.url} alt="Concept visuel d’un flacon Caresse émeraude et champagne sur un drapé de soie" fetchPriority="high" /><div className="hero-art-shade" /></div>
        <div className="hero-copy"><p className="eyebrow"><span /> L’EXPRESSION DU RAFFINEMENT</p><h1>La beauté.<br />Dans sa forme<br /><em>la plus pure.</em></h1><p className="hero-description">Plus qu’un soin, une émotion.<br />Bienvenue dans l’univers Caresse.</p><a className="button-champagne" href="#signature">Découvrir la signature <ArrowUpRight size={18} /></a></div>
        <div className="hero-foot"><a href="#maison"><span className="scroll-circle"><ArrowDown size={16} /></span> L’ART DE PRENDRE LE TEMPS</a><span className="hero-edition">L’UNIVERS CARESSE — 01</span></div>
        <span className="image-note">VISUEL CONCEPTUEL</span>
      </section>
      <section id="maison" className="maison section-light">
        <div className="section-label"><span>01</span> LA MAISON CARESSE</div>
        <div className="maison-main"><h2>Le raffinement ne se dit pas.<br /><em>Il se ressent.</em></h2><div className="maison-bottom"><span className="mini-flower" aria-hidden="true">✳</span><div><p>Une ligne. Une matière. Un geste.<br />Caresse explore cette élégance discrète qui transforme<br className="desktop-break" /> le quotidien en un moment à part.</p><a className="text-link" href="#rituel">Notre vision du rituel <ArrowUpRight size={17} /></a></div></div></div>
      </section>
      <section className="editorial section-light"><div className="editorial-image"><img src={material.url} alt="Composition artistique de soie champagne et de verre émeraude" loading="lazy" /><span>ÉTUDE DE MATIÈRES — CARESSE</span></div><div className="editorial-copy"><p className="eyebrow">L’ÉLÉGANCE EST UNE SENSATION</p><h2>L’essentiel.<br /><em>Rien de plus.</em></h2><p>La douceur du champagne.<br />La profondeur de l’émeraude.<br />La force du noir.</p><p className="editorial-small">Trois nuances. Un même langage.<br />Une invitation à découvrir la beauté autrement.</p><a className="text-link" href="#signature">Explorer notre univers <ArrowUpRight size={17} /></a></div></section>
      <section id="signature" className="signature"><div className="section-label"><span>02</span> LA SIGNATURE</div><div className="signature-layout"><div className="signature-copy"><p className="eyebrow">UN OBJET. TOUT UN UNIVERS.</p><h2>Une présence.<br /><em>Une Caresse.</em></h2><p>Lignes sculpturales, reflets champagne,<br />profondeur émeraude. Explorez le flacon<br />sous un autre angle.</p><div className="scene-actions"><button className="button-outline" onClick={() => setAngle(a => a + Math.PI / 2)}>Changer de perspective <RotateCcw size={17} /></button></div><p className="concept-note">Étude de design 3D — flacon conceptuel.<br />Le produit définitif sera présenté prochainement.</p></div><div className="scene-wrap"><ClientOnly fallback={<div className="scene-loading">La signature Caresse</div>}><Suspense fallback={<div className="scene-loading">La signature Caresse</div>}><ProductScene angle={angle} /></Suspense></ClientOnly><span className="scene-hint"><MoveHorizontal size={16} /> FAITES GLISSER POUR EXPLORER</span></div></div><div className="signature-bottom"><span>CHAMPAGNE · NOIR · ÉMERAUDE</span><span>LA BEAUTÉ DANS CHAQUE DÉTAIL</span></div></section>
      <section id="rituel" className="ritual section-light"><div className="section-label"><span>03</span> LE RITUEL</div><div className="ritual-heading"><h2>Votre instant.<br /><em>Votre rituel.</em></h2><p>Le luxe de ralentir.<br />Le plaisir de se retrouver.</p></div><div className="ritual-list">{rituals.map((r, i) => <button key={r.title} onClick={() => setDetail(i)} aria-label={`Découvrir ${r.title}`}><span className="ritual-number">0{i + 1}</span><span className="ritual-title">{r.title}</span><span className="ritual-action">DÉCOUVRIR <Plus size={22} /></span></button>)}</div></section>
      <section className="closing"><p className="eyebrow">UNE AUTRE IDÉE DE LA BEAUTÉ</p><h2>Laissez-vous<br /><em>effleurer.</em></h2><a className="button-champagne" href="#accueil">Retrouver l’univers Caresse <ArrowUpRight size={18} /></a><span className="closing-watermark" aria-hidden="true">Caresse</span></section>
    </main>
    <footer><a href="#accueil" className="brand footer-brand" aria-label="Caresse — retour à l’accueil"><img src={logo.url} alt="Laboratoire Caresse Raffinement" loading="lazy" /></a><span>© {new Date().getFullYear()} Caresse</span><a href="#accueil">Retour en haut <ArrowRight size={16} /></a></footer>
    <Dialog open={detail !== null} onOpenChange={open => { if (!open) setDetail(null); }}><DialogContent className="ritual-dialog"><p className="eyebrow">{rituals[detail ?? 0]?.subtitle}</p><DialogTitle className="font-display text-4xl font-normal">{rituals[detail ?? 0]?.title}</DialogTitle><DialogDescription className="dialog-description">{rituals[detail ?? 0]?.text}</DialogDescription><span className="dialog-signature">Caresse</span></DialogContent></Dialog>
  </div>;
}
