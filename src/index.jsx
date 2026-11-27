import React, {useEffect} from 'react';
import {AbsoluteFill, Composition, Img, Sequence, registerRoot, staticFile, useCurrentFrame, useDelayRender} from 'remotion';

import {appProjects, config, products, windows} from './cues';
import {BounceText, Effects, MaskText, ShowreelAudio, WireCanvas, bounce, ease, tween} from './motion';

const {fps, duration, dissolve, timing} = config;
const colors = config.colors;
const {accent, cream, dark, gradient: brandGradient} = colors;
const display = {fontFamily: config.fonts.headline + ', Arial Narrow, sans-serif', textTransform: 'uppercase'};
const move = tween;
const asset = (name) => staticFile(name);
const position = (left, top, width, height) => ({position: 'absolute', left, top, width, height});

function Screen({file, x, y, w, h, transform, opacity = 1, radius = 22, fit = 'cover'}) {
  return <div style={{...position(x, y, w, h), transform, opacity, borderRadius: radius,
    overflow: 'hidden', border: '1px solid #ffffff44', background: colors.screenFill,
    boxShadow: `0 28px 75px ${colors.screenShadow}`}}>
    <Img src={asset(file)} style={{display: 'block', width: '100%', height: '100%',
      objectFit: fit, objectPosition: 'center top'}} />
  </div>;
}

function Stage({children, background}) {
  return <AbsoluteFill style={{background: background ?? brandGradient,
    overflow: 'hidden', color: cream, fontFamily: config.fonts.body + ', Arial, sans-serif', perspective: 1450}}>
    {children}
  </AbsoluteFill>;
}

function Opening({t}) {
  return <Stage>
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 26,
      transform: `scale(${1 + .08 * move(t, timing.openingScale)})`}}>
      <div style={{position:'relative', opacity:move(t,timing.logo),
        filter:`drop-shadow(0 0 ${18 * (1-move(t,[timing.logoSweep,timing.logoSweep+config.decay]))}px ${accent})`}}>
        <Img src={asset('logo.svg')} style={{width:260,display:'block'}}/>
        <div style={{position:'absolute',inset:0,maskImage:`url("${asset('logo.svg')}")`,maskSize:'contain',maskRepeat:'no-repeat',
          background:`linear-gradient(105deg, transparent ${100*move(t,[timing.logoSweep-config.decay,timing.logoSweep+config.decay])-15}%, ${cream} ${100*move(t,[timing.logoSweep-config.decay,timing.logoSweep+config.decay])}%, transparent ${100*move(t,[timing.logoSweep-config.decay,timing.logoSweep+config.decay])+15}%)`,
          opacity:t>=timing.logoSweep-config.decay&&t<timing.logoSweep+config.decay?.5:0}}/>
      </div>
      <div style={{fontSize: 23, letterSpacing: 10, textTransform: 'uppercase'}}><MaskText frame={t} timing={windows.opening}>Agency showreel</MaskText></div>
    </AbsoluteFill>
  </Stage>;
}

function Feature({t}) {
  const enter = move(t,timing.featureEnter);
  const shift = move(t,timing.featureShift);
  const x = 145 + 690 * shift;
  return <Stage>
    <Screen file="home.jpg" x={x} y={234 - 14 * shift} w={930} h={523}
      transform={`translateY(${130 * (1 - enter)}px) rotateY(${-18 + 28 * shift}deg)`} opacity={enter} />
    <div style={{...position(1110 - 940 * shift, 316, 630, 440),
      ...display, fontSize: 100, lineHeight: 1.04, letterSpacing: -3, fontWeight: 700}}>
      {t < timing.featureCut
        ? <><BounceText frame={t} timing={windows.featureA}>Websites</BounceText><br/><MaskText frame={t} timing={windows.featureA}>with intent.</MaskText></>
        : <><MaskText frame={t} timing={windows.featureB}>Built around</MaskText><br/><span style={{color:accent}}><MaskText frame={t} timing={windows.featureB}>your goals.</MaskText></span></>}
    </div>
    <div style={{...position(x - 48, 792, 1050, 95), opacity: move(t,timing.featureAccent),
      transform: `rotate(-9deg) translateX(${105 * (1 - move(t,timing.featureAccent))}px)`,
      borderRadius: '50%', borderBottom: `4px solid ${colors.coral}`, boxShadow: `0 12px 28px -22px ${colors.coral}`}} />
  </Stage>;
}

const websites = Array.from({length: 10}, (_, index) => `${index + 1}.jpg`);

function Projects({t}) {
  const layout = move(t,timing.projectLayout);
  const zoom = move(t,timing.projectZoom);
  const labels = ['Selected work', 'Brand websites', 'Online stores', 'Service websites'];
  return <Stage>
    <AbsoluteFill style={{transform: `translate(${-9 * zoom}px,${-9 * zoom}px) rotateX(${10 * zoom}deg) rotateZ(${-2 * zoom}deg) scale(${1 + zoom * .035})`}}>
      {websites.map((file, i) => {
        const pop = move(t,[i*timing.projectPopStep,i*timing.projectPopStep+timing.projectPopLength]);
        const col = i % 5;
        const row = Math.floor(i / 5);
        return <Screen key={file} file={file}
          x={176 + 157 * i + layout * (96 + 350 * col - (176 + 157 * i))}
          y={242 + 32 * Math.cos(i) + layout * (160 + 485 * row - (242 + 32 * Math.cos(i))) + (1 - pop) * 120}
          w={142 + 178 * layout} h={590 - 410 * layout}
          radius={13 + 8 * layout} opacity={pop}
          transform={`rotateY(${(i - 4.5) * (3 - 2 * layout)}deg) translateY(${layout * Math.sin(t / fps * 2 + i) * 14}px)`} />;
      })}
    </AbsoluteFill>
    {labels.map((label,i)=>t>=windows.projects[i].start&&t<windows.projects[i].end&&
      <div key={label} style={{...position(536,467,848,146),display:'grid',placeItems:'center',...display,
        fontSize:80,fontWeight:700,letterSpacing:-4,color:cream,textShadow:`0 4px 30px ${colors.shadow}`}}>
        <MaskText frame={t} timing={windows.projects[i]}>{label}</MaskText>
      </div>)}
  </Stage>;
}

const process = [
  ['Discover', 'Goals, audience, and requirements'],
  ['Structure', 'Sitemap, user flows, and wireframes'],
  ['Design', 'Visual direction and responsive UI'],
  ['Develop', 'Build, test, and launch'],
];

const processIcons = ['M4 12h16M12 4v16M6 6l12 12', 'M4 5h16v14H4z M4 9h16 M10 9v10', 'M4 18L18 4l2 2L6 20H4z', 'M8 6l-5 6 5 6 M16 6l5 6-5 6'];
function Process({t}) {
  const drift=move(t,timing.processLine);
  return <Stage background={`radial-gradient(ellipse at 90% 0%, ${colors.blush}, ${cream} 72%)`}>
    <div style={{...position(144,95,1550,150),color:dark,...display,fontSize:108,fontWeight:750,letterSpacing:-7}}>
      <MaskText frame={t} timing={windows.process}>How we build websites</MaskText>
    </div>
    <div style={{...position(144,289,1632,620),display:'grid',gridTemplateColumns:'repeat(12,minmax(0,1fr))',
      gridTemplateRows:'1fr 1fr',gap:20,transform:`translateY(${-8*drift}px) rotateX(${3*(1-drift)}deg)`}}>
      {process.map(([title,caption],i)=>{
        const animation=windows.cards[i],age=t-animation.start,p=bounce(age);
        const sweep=move(age,[timing.processSweep,timing.processSweep+timing.processSweepLength]);
        const glow=Math.sin(Math.PI*sweep);
        return <div key={title} style={{gridColumn:`span ${[7,5,5,7][i]}`,visibility:age<0?'hidden':'visible',
          position:'relative',overflow:'hidden',borderRadius:20,padding:'29px 34px',
          border:'1px solid transparent',color:dark,backdropFilter:'blur(12px)',
          background:`linear-gradient(${colors.glass},${colors.glass}) padding-box,linear-gradient(120deg,${colors.rose},${colors.outline},${colors.accent}) border-box`,
          boxShadow:`0 14px ${32+18*glow}px ${colors.rose}22`,transform:`translateY(${(1-p)*46}px) scale(${.9+.1*p})`}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',color:colors.rose,fontSize:26,fontWeight:700}}>
            <MaskText frame={t} timing={animation}>{'0'+(i+1)}</MaskText>
            <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d={processIcons[i]} pathLength="1" strokeDasharray="1" strokeDashoffset={Math.max(0,1-p)}/>
            </svg>
          </div>
          <div style={{marginTop:26,...display,fontSize:46,letterSpacing:-2,fontWeight:750}}><MaskText frame={t} timing={animation}>{title}</MaskText></div>
          <div style={{marginTop:8,fontSize:21,color:colors.muted}}><MaskText frame={t} timing={animation}>{caption}</MaskText></div>
          <div style={{position:'absolute',inset:0,pointerEvents:'none',
            background:`linear-gradient(108deg, transparent 40%, ${cream} 50%, transparent 60%)`,
            transform:`translateX(${-100+200*sweep}%)`,opacity:glow*.23}}/>
        </div>;
      })}
    </div>
  </Stage>;
}
function Wireframe({t}) {
  const reveal=move(t,timing.morph);
  return <Stage>
    <div style={{...position(148,210,525,465),color:cream}}>
      <div style={{fontSize:24,fontWeight:700,color:accent,letterSpacing:4}}><MaskText frame={t} timing={windows.wire}>RESPONSIVE DESIGN</MaskText></div>
      <div style={{...display,fontSize:95,fontWeight:700,letterSpacing:-3,lineHeight:.97,marginTop:30}}>
        <MaskText frame={t} timing={windows.wire}>From wireframe to interface.</MaskText>
      </div>
      <div style={{fontSize:31,marginTop:35,color:colors.blush}}><MaskText frame={t} timing={windows.wire}>Layout, hierarchy, and calls to action.</MaskText></div>
    </div>
    <div style={{...position(720,218,968,545),borderRadius:24,overflow:'hidden',
      background:cream,border:`1px solid ${colors.wireBorder}`,boxShadow:`0 28px 75px ${colors.screenShadow}`}}>
      <WireCanvas frame={t}/>
      <Img src={asset('home.jpg')} style={{...position(0,0,'100%','100%'),objectFit:'contain',
        clipPath:`inset(0 ${100*(1-reveal)}% 0 0)`}}/>
      {reveal>0&&reveal<1&&<div style={{...position(968*reveal-1,0,2,545),background:accent,boxShadow:`0 0 20px ${accent}`}}/>}
    </div>
    <div style={{...position(720,799,968,65),fontSize:25,color:cream}}><MaskText frame={t} timing={windows.morph}>Wireframe → Final UI</MaskText></div>
  </Stage>;
}

function CaseStudy({t}) {
  const show = move(t,timing.caseShow);
  const detail = move(t,timing.caseDetail);
  return <Stage>
    <div style={{...position(126, 101, 1600, 89), ...display, fontSize: 58, fontWeight: 700, letterSpacing: -2}}>
      <MaskText frame={t} timing={windows.caseTitle}>Sultani Dawakhana</MaskText> <span style={{color: accent, fontSize: 25, marginLeft: 25}}><MaskText frame={t} timing={windows.caseTitle}>E-COMMERCE</MaskText></span>
    </div>
    <Screen file="home.jpg" x={126 - 97 * detail} y={222 + 99 * detail} w={1300 - 578 * detail} h={731 - 325 * detail}
      opacity={show} transform={`translateY(${150 * (1 - show)}px) rotateY(${-24 * (1 - show)}deg)`} />
    <Screen file="mobile.jpg" x={1480 - 20 * detail} y={226} w={325} h={713} radius={34}
      opacity={move(t,timing.caseMobile)} transform={`translateY(${145 * (1 - show)}px) rotateY(${12 * (1 - show)}deg)`} />
    <Screen file="product.jpg" x={746 + 157 * (1 - detail)} y={306} w={694} h={506} fit="contain"
      opacity={detail} transform={`rotateY(${-15 * (1 - detail)}deg)`} />
  </Stage>;
}

const typeBeats = [
  [colors.plum, colors.cream, 'PLAN', 'with purpose'],
  [colors.cream, colors.dark, 'DESIGN', 'for people'],
  [colors.rose, colors.pale, 'BUILD', 'for everyday use'],
  [colors.coral, colors.dark, 'LAUNCH', 'with confidence'],
  [colors.berry, colors.pale, 'GROW', 'with the business'],
];

function Typography({t}) {
  const index = Math.max(0, windows.type.filter(animation=>t>=animation.start).length-1);
  const [bg, ink, word, line] = typeBeats[index];
  const local = t - windows.type[index].start;
  const animation = windows.type[index];
  return <Stage background={bg}>
    <div style={{...position(-380 + 335 * move(local,timing.typeBackdrop), -50, 3100, 300), color: ink,
      ...display, fontSize: 258, lineHeight: 1, fontWeight: 800, whiteSpace: 'nowrap', opacity: .38}}>
      <MaskText frame={t} timing={animation}>{[word,word,word].join(' ')}</MaskText>
    </div>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', color: index === 4 ? colors.cream : ink,
      transform: `translateX(${(1 - move(local,timing.typeSlide)) * 140}px)`}}>
      <div style={{...display, fontSize: 244, lineHeight: .95, letterSpacing: -16, fontWeight: 850}}><BounceText frame={t} timing={animation}>{word}</BounceText></div>
      <div style={{fontSize: 58, letterSpacing: -2, fontWeight: 600}}><MaskText frame={t} timing={animation}>{line}</MaskText></div>
    </AbsoluteFill>
  </Stage>;
}

function AppShowcase({t}) {
  const index = Math.min(appProjects.length - 1, Math.floor(t / timing.appShotLength));
  const project = appProjects[index];
  const animation = windows.apps[index];
  const age = t - animation.start;
  const exit = move(t, [animation.end - timing.appExit, animation.end]);

  return <Stage>
    <div style={{...position(138, 220, 800, 610), display:'flex',
      flexDirection:'column', justifyContent:'center', alignItems:'flex-start', gap:28}}>
      <div style={{fontSize:24, letterSpacing:5, color:accent, fontWeight:700, textTransform:'uppercase'}}>
        <MaskText frame={t} timing={animation}>Selected app work</MaskText>
      </div>
      <div style={{...display, fontSize:103, lineHeight:1.01, letterSpacing:-3, fontWeight:750}}>
        <MaskText frame={t} timing={animation}>{project.title}</MaskText>
      </div>
      <div style={{fontSize:29, color:colors.blush}}>
        <MaskText frame={t} timing={animation}>{project.category}</MaskText>
      </div>
    </div>
    {project.screens.map(({file, ratio}, screenIndex) => {
      const screenAge = age - screenIndex * timing.appScreenStagger;
      const enter = move(screenAge, [0, timing.appEntrance]);
      const isMain = screenIndex === 0;
      const height = isMain ? 748 : 638;
      return <Screen key={file} file={'app-projects/' + file} x={isMain ? 1004 : 1417}
        y={isMain ? 163 : 245} w={height * ratio} h={height} radius={34} fit="contain"
        opacity={enter * (1 - exit)}
        transform={`translateY(${(1 - enter) * 62 - 28 * exit}px) rotateY(${(isMain ? -1 : 1) * (1 - enter) * 13}deg)`} />;
    })}
  </Stage>;
}

const orbitProjects = [
  {file: '4.jpg', label: 'Brand websites'},
  {file: '1.jpg', label: 'Online stores'},
  {file: '6.jpg', label: 'Service websites'},
];

function WebsiteOrbit({t}) {
  const enter = move(t,timing.orbitEnter);
  const exit = move(t,timing.orbitExit);
  const cx = 1280;
  const cy = 527;
  const rx = 388;
  const ry = 251;
  return <AbsoluteFill>
    <div style={{...position(138, 277, 610, 495),
      transform: `translateY(${26 * (1 - enter)}px)`}}>
      <div style={{color: accent, fontSize: 23, letterSpacing: 5, fontWeight: 700}}>
        <MaskText frame={t} timing={windows.orbit}>WEBSITE DESIGN &amp; DEVELOPMENT</MaskText>
      </div>
      <div style={{...display, fontSize: 84, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2, marginTop: 29}}>
        <MaskText frame={t} timing={windows.orbit}>Websites built</MaskText><br/><MaskText frame={t} timing={windows.orbit}>for</MaskText>{' '}<span style={{color:colors.orbitAccent}}><MaskText frame={t} timing={windows.orbit}>your goals.</MaskText></span>
      </div>
    </div>
    <div style={{...position(cx - 550, cy - 385, 1100, 770),
      background: `radial-gradient(ellipse, ${colors.orbitGlow}, transparent 68%)`}} />
    {[.68, 1, 1.17].map((ratio) => <div key={ratio} style={{
      ...position(cx - rx * ratio, cy - ry * ratio, 2 * rx * ratio, 2 * ry * ratio),
      boxSizing: 'border-box', border: ratio === 1 ? `1px solid ${colors.orbitRing}` : `1px solid ${colors.orbitRingSoft}`,
      borderRadius: '50%',
    }} />)}
    <div style={{...position(cx - 121, cy - 121, 242, 242), borderRadius: '50%',
      background: `radial-gradient(circle at 32% 23%, ${colors.orbitCore}, ${colors.plum} 67%)`,
      border: `1px solid ${colors.orbitBorder}`, boxShadow: `0 0 75px ${colors.orbitShadow}`, display: 'grid', placeItems: 'center'}}>
      <Img src={asset('logo.svg')} style={{width: 150}} />
    </div>
    {orbitProjects.map(({file, label}, i) => {
      const angle = -.56 + i * Math.PI * 2 / orbitProjects.length + .31 * t / fps;
      const x = cx + rx * Math.cos(angle);
      const y = cy + ry * Math.sin(angle);
      const drift = move(t,[i*timing.orbitCardStep,i*timing.orbitCardStep+timing.orbitCardEnd]);
      return <div key={file} style={{...position(x - 146, y - 98, 292, 196),
        opacity: drift * (1-exit), transform: `translateY(${22 * (1 - drift)}px)`}}>
        <Screen file={file} x={0} y={0} w={292} h={164} fit="contain" radius={16} />
        <div style={{...position(0, 148, 292, 51), display: 'grid', placeItems: 'center',
          boxSizing: 'border-box', background: colors.plum, border: `1px solid ${colors.orbitTag}`,
          borderRadius: 14, fontSize: 24, fontWeight: 650, letterSpacing: -.3}}>
          <MaskText frame={t} timing={windows.orbitTags[i]}>{label}</MaskText>
        </div>
      </div>;
    })}
  </AbsoluteFill>;
}

function ProductsIntro({t}) {
  const text = windows.productsIntro;
  const enter = move(t,timing.productEntrance);
  return <Stage background={cream}>
    <AbsoluteFill style={{alignItems:'center',justifyContent:'center',color:dark}}>
      <div style={{...display,fontSize:188,fontWeight:800,letterSpacing:-8,lineHeight:1}}>
        <MaskText frame={t} timing={text}>Pixcile Products</MaskText>
      </div>
      <div style={{height:4,width:280,marginTop:34,background:colors.rose,
        transform:`scaleX(${enter})`}}/>
    </AbsoluteFill>
  </Stage>;
}

function DashboardLaptop({product,t,index}) {
  const screenWidth = 1120;
  const screenHeight = screenWidth * 1080 / 1920;
  const imageHeight = screenWidth / product.ratio;
  const scrollDistance = imageHeight - screenHeight;
  const scroll = move(t, [timing.productScrollStart, product.length - timing.productScrollEndHold]);
  const enter = move(t,timing.productEntrance);
  const side = index === 0 ? -1 : 1;
  const bezel = 16;
  const lidWidth = screenWidth + 2 * bezel;
  const lidHeight = screenHeight + 2 * bezel;
  return <div style={{...position(653,186,lidWidth,lidHeight+38),opacity:enter,
    transform:`translateY(${(1-enter)*52}px) rotateY(${side*(6+(1-enter)*5)}deg) rotateX(3deg) rotateZ(${side*1.1}deg)`,
    transformOrigin:'center center'}}>
    <div style={{...position(0,0,lidWidth,lidHeight),borderRadius:22,background:colors.dark,
      boxShadow:`0 30px 80px ${colors.screenShadow}, inset 0 0 0 1px ${colors.screenBorder}`}}>
      <div style={{...position(lidWidth/2-3,6,6,6),borderRadius:'50%',background:colors.outline,opacity:.56}}/>
      <div style={{...position(bezel,bezel,screenWidth,screenHeight),overflow:'hidden',borderRadius:6,
        background:cream}}>
        <Img src={asset(`product-slides/${product.file}`)} style={{
          display:'block',width:screenWidth,height:imageHeight,
          transform:`translateY(${-scrollDistance*scroll}px)`,
        }}/>
      </div>
    </div>
    <div style={{...position(-46,lidHeight-1,lidWidth+92,29),
      borderRadius:'5px 5px 35px 35px',
      background:`linear-gradient(180deg,${colors.paper},${colors.muted})`,
      boxShadow:`0 22px 36px ${colors.screenShadow}`}}>
      <div style={{...position(lidWidth/2-25,0,142,8),borderRadius:'0 0 9px 9px',
        background:colors.muted,opacity:.92}}/>
    </div>
  </div>;
}

function ProductSpotlight({t,index}) {
  const product = products[index];
  const text = windows.products[index];
  return <Stage>
    <div style={{...position(124,207,480,648),display:'flex',flexDirection:'column',
      justifyContent:'center',alignItems:'flex-start',gap:24}}>
      <div style={{...display,fontSize:110,fontWeight:750,letterSpacing:-4,lineHeight:1.02}}>
        <MaskText frame={t} timing={text}>{product.title}</MaskText>
      </div>
      <div style={{fontSize:26,color:colors.blush}}>
        <MaskText frame={t} timing={text}>{product.description}</MaskText>
      </div>
    </div>
    <DashboardLaptop product={product} t={t} index={index}/>
  </Stage>;
}

function KasheerProduct({t}) {return <ProductSpotlight t={t} index={0}/>;}
function CrmProduct({t}) {return <ProductSpotlight t={t} index={1}/>;}
function Orbit({t}) {return <Stage><WebsiteOrbit t={t}/></Stage>;}

function Closing({t}) {
  const cta = move(t,timing.cta);
  return <Stage>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 46,
      opacity: cta, transform: `translateY(${20 * (1 - cta)}px)`}}>
      <Img src={asset('logo.svg')} style={{width: 300}} />
      <div style={{padding: '28px 47px', border: `1px solid ${colors.ctaBorder}`, borderRadius: 80,
        background: cream, color: dark, fontSize: 47, letterSpacing: -1.4, boxShadow:`0 0 ${36 * Math.sin(Math.PI*cta)}px ${accent}`}}>
        <MaskText frame={t} timing={windows.cta}>Visit www.pixciletechnologies.com</MaskText> <span style={{color:dark,marginLeft:16}}><MaskText frame={t} timing={windows.cta}>↗</MaskText></span>
      </div>
    </AbsoluteFill>
  </Stage>;
}

const scenes = [Opening, Feature, Projects, Process, Wireframe, CaseStudy, Typography, AppShowcase, Orbit, ProductsIntro, KasheerProduct, CrmProduct, Closing]
  .map((component,i)=>[config.starts[i],component]);

function TimedScene({component: Component, first}) {
  const frame = useCurrentFrame();
  const opacity = first ? 1 : ease(frame / dissolve);
  return <AbsoluteFill style={{opacity}}><Component t={frame} /></AbsoluteFill>;
}

export function Showreel() {
  const frame = useCurrentFrame();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    const handle = delayRender('Loading Pixcile typography');
    const definitions = [
      ['Oswald', 'fonts/Oswald.ttf', '200 700'],
      ['Geist', 'fonts/Geist.woff2', '100 900'],
    ];
    Promise.all(definitions.map(async ([family, file, weight]) => {
      const face = new FontFace(family, `url("${asset(file)}")`, {weight});
      document.fonts.add(await face.load());
    })).then(() => continueRender(handle)).catch(cancelRender);
  }, [delayRender, continueRender, cancelRender]);
  return <AbsoluteFill style={{background: dark}}>
    <ShowreelAudio />
    {scenes.map(([from, component], i) => <Sequence key={from} from={from}
      durationInFrames={(scenes[i + 1]?.[0] ?? duration) - from + (i < scenes.length - 1 ? dissolve : 0)} name={component.name}>
      <TimedScene component={component} first={i === 0} />
    </Sequence>)}
    <Effects frame={frame}/>
  </AbsoluteFill>;
}

function Root() {
  return <Composition id="PixcileAgencyShowreel" component={Showreel} width={1920} height={1080}
    fps={fps} durationInFrames={duration} />;
}

registerRoot(Root);
