// Original scene order. Give the opener, second hook line, gallery labels and type cards more reading time.
const typeStep = 64;
const appShotLength = 180;
export const appProjects = [
  {title:'Synchronised App', category:'Multiplayer party game', screens:[
    {file:'synchronised-home.jpg', ratio:590/1278},
    {file:'synchronised-game.jpg', ratio:590/1278},
  ]},
  {title:'Al Quran Al Kareem', category:'Quran reading & audio', screens:[
    {file:'quran-home.jpg', ratio:750/1624},
    {file:'quran-player.jpg', ratio:750/1624},
  ]},
  {title:'Suzuki Oil Distribution App', category:'Product ordering & distribution', screens:[
    {file:'suzuki-catalogue.jpg', ratio:750/1762},
    {file:'suzuki-orders.jpg', ratio:750/1638},
  ]},
  {title:'Emdek', category:'Recycling marketplace', screens:[
    {file:'emdek-dashboard.jpg', ratio:750/1624},
    {file:'emdek-orders.jpg', ratio:750/1624},
  ]},
];
const productsIntroLength = 108;
const orbitLength = 225;
const orbitScene = 8;
const productsIntroScene = orbitScene + 1;
const firstProductScene = productsIntroScene + 1;
export const products = [
  {title: 'Kasheer POS', description: 'Sales, inventory and outlet analytics', file: 'kasheer-pos.jpg', ratio: 3840 / 5016, length: 318},
  {title: 'CRM', description: 'Customers, leads and projects', file: 'crm.png', ratio: 3584 / 8624, length: 420},
];
const closingScene = firstProductScene + products.length;
const sceneLengths = [93, 153, 477, 222, 264, 231, typeStep * 5,
  appShotLength * appProjects.length, orbitLength, productsIntroLength, ...products.map(product => product.length), 163];
const starts = sceneLengths.map((_, index) => sceneLengths.slice(0, index).reduce((total, frames) => total + frames, 0));

export const config = {
  fps: 60,
  duration: sceneLengths.reduce((total, frames) => total + frames, 0),
  dissolve: 16,
  starts,
  colors: {
    accent: '#ff9a76', cream: '#f8faef', dark: '#1B041E', plum: '#320c34',
    coral: '#f07042', rose: '#c93362', muted: '#594351', outline: '#dccbd4',
    block: '#d7bdca', paper: '#ecdce4', glass: '#ffffffbd',
    shadow: '#000', screenShadow: '#0008', screenFill: '#250d29', screenBorder: '#ffffff44',
    ctaBorder: '#ffffff55', wireBorder: '#ffffff6b', blush: '#f1dce4', pale: '#fff8ee',
    berry: '#38002a', orbitAccent: '#ffc5ad', orbitGlow: '#da527a65', orbitRing: '#ffc0a980',
    orbitRingSoft: '#ffc0a940', orbitCore: '#ac426f', orbitBorder: '#ef997e',
    orbitShadow: '#eb852e44', orbitTag: '#ee9d8b85',
    gradient: 'radial-gradient(ellipse at 83% 16%, #f07042b3, transparent 50%), radial-gradient(ellipse at 86% 84%, #c93362bb, transparent 56%), radial-gradient(ellipse at 71% 103%, #be2625dd, transparent 64%), linear-gradient(122deg, #1b041e 12%, #320c34 49%, #38002a)',
  },
  fonts: {headline:'Oswald', body:'Geist'},
  intensity: 'low' as 'low' | 'medium' | 'high',
  grainOpacity: .055,
  spring: {damping: 12, stiffness: 150},
  textStagger: 4, exit: 10, cardStagger: 4, flash: 2, decay: 12,
  timing: {
    logo: [7, 33], logoSweep: 24, openingScale:[48,93],
    featureEnter:[0,39], featureShift:[63,106.2], featureCut:85,
    featureAccent:[97.2,134.4],
    projectLayout:[129,175.2], projectZoom:[304.8,469.8], projectPopStep:3.9, projectPopLength:40.2,
    processLine:[21,168], processSweep:40, processSweepLength:34,
    morph: [128,184.8], wireStart:8, wireStep:9, wireRipples:8,
    caseShow:[14.4,84], caseDetail:[126,190.2], caseMobile:[39,82.8],
    typeStep, typeBackdrop:[0,typeStep - 2], typeSlide:[0,13.2],
    appShotLength, appEntrance:24, appScreenStagger:7, appExit:12, musicFade:42,
    orbitEnter:[0,38.4], orbitExit:[200.4,225], orbitCardStep:6.6, orbitCardEnd:28.8,
    productEntrance:[0,34], productScrollStart:48, productScrollEndHold:48, cta:[0,22.2],
  },
};

const end = (scene: number) => (config.starts[scene + 1] ?? config.duration) - config.starts[scene];

export type TextWindow = {start: number; end: number};
const window = (scene: number, start: number, stop = end(scene)):TextWindow => ({start,end:stop});
const projectLabels = [165,305,363,421,end(2)];
export const windows = {
  opening:window(0,7),
  featureA:window(1,4,config.timing.featureCut),
  featureB:window(1,config.timing.featureCut),
  projects:projectLabels.slice(0,-1).map((frame,i)=>window(2,frame,projectLabels[i+1])),
  process:window(3,0),
  cards:Array.from({length:4},(_,i)=>window(3,10+i*config.cardStagger)),
  wire:window(4,4),
  morph:window(4,Math.round(config.timing.morph[0])),
  caseTitle:window(5,14),
  type:Array.from({length:5},(_,i)=>window(6,Math.round(i*config.timing.typeStep),Math.min(Math.round((i+1)*config.timing.typeStep),end(6)))),
  apps:appProjects.map((_,i)=>window(7,i*appShotLength,(i+1)*appShotLength)),
  orbit:window(orbitScene,5),
  orbitTags:Array.from({length:3},(_,i)=>window(orbitScene,Math.round(i*config.timing.orbitCardStep))),
  productsIntro:window(productsIntroScene,7),
  products:products.map((_,i)=>window(firstProductScene+i,0)),
  cta:window(closingScene,0),
};
export const wireFrames = Array.from({length:9},(_,i)=>config.timing.wireStart+i*config.timing.wireStep);
export const impacts = [config.timing.logoSweep,config.starts[1]+windows.featureA.start,config.starts[closingScene]+windows.cta.start];

type Sample = 'whoosh'|'hit'|'riser'|'pop'|'click'|'shimmer';
type Cue = {id:string; frame:number; sample:Sample; preRoll:number; gain:number; rate:number};
export const cues: Cue[] = [];
function cue(id:string, frame:number, sample:Sample, gain:number, preRoll=0, rate=1) {
  cues.push({id,frame:Math.round(frame),sample,preRoll,gain,rate});
}
function tick(scene:number,id:string,animation:TextWindow) {
  cue(id,config.starts[scene]+animation.start,'click',.21);
}
// The whoosh crest is 0.2s into the source. At 1.5x it lands eight frames after playback starts.
config.starts.slice(1).forEach((frame,i)=>cue('cut-'+i,frame,'whoosh',.38,8,1.5));
// Text ticks follow the first visible spring of each independent reveal.
tick(0,'showreel',windows.opening);
tick(1,'hook',windows.featureA);
tick(1,'promise',windows.featureB);
windows.projects.forEach((w,i)=>tick(2,'work-'+i,w));
tick(3,'process-heading',windows.process);
tick(4,'wire-heading',windows.wire);
tick(5,'case-heading',windows.caseTitle);
windows.type.forEach((w,i)=>tick(6,'type-'+i,w));
// Internal app changes use the same whoosh timing as the main scene cuts.
windows.apps.forEach((w,i)=>{
  if (i > 0) cue('app-cut-'+i,config.starts[7]+w.start,'whoosh',.27,8,1.5);
  tick(7,'app-title-'+i,w);
  cue('app-screen-'+i,config.starts[7]+w.start+config.timing.appScreenStagger,'pop',.15);
});
tick(orbitScene,'orbit-heading',windows.orbit);
windows.orbitTags.forEach((w,i)=>tick(orbitScene,'orbit-label-'+i,w));
tick(productsIntroScene,'products-intro',windows.productsIntro);
windows.products.forEach((w,i)=>{
  tick(firstProductScene+i,'product-title-'+i,w);
  cue('product-scroll-'+i,config.starts[firstProductScene+i]+config.timing.productScrollStart,'click',.10);
});
tick(closingScene,'cta-text',windows.cta);
// Each bento card and placed wire block begins its spring at its cue.
windows.cards.forEach((w,i)=>cue('card-'+i,config.starts[3]+w.start,'pop',.27));
wireFrames.forEach((frame,i)=>cue('wire-'+i,config.starts[4]+frame,'click',.22));
cue('final-ui',config.starts[4]+windows.morph.start,'shimmer',.34);
// Shorten the opening risers to fit the available preroll. Each crest still lands on its impact.
impacts.forEach((frame,i)=>{
  const preRoll=Math.min(config.fps,frame);
  cue('rise-'+i,frame,'riser',.25,preRoll,config.fps/preRoll);
  cue('impact-'+i,frame,'hit',.46);
});
