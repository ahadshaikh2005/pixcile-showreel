import React, {Fragment, type ReactNode} from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, random, spring, staticFile} from 'remotion';
import {config, cues, impacts, wireFrames, type TextWindow} from './cues';
const c=config.colors;
export const clamp=(x:number)=>Math.max(0,Math.min(1,x));
export const ease=(x:number)=>{const p=clamp(x);return p*p*(3-2*p);};
export const tween=(f:number, range:number[])=>ease((f-range[0])/(range[1]-range[0]));
export const bounce=(age:number)=>spring({fps:config.fps,frame:Math.max(0,age),config:config.spring});

type TextProps={children:string; frame:number; timing:TextWindow};
function AnimatedText({children,frame,timing,letters}:TextProps&{letters:boolean}) {
  const exit=tween(frame,[timing.end-config.exit,timing.end]);
  const words=children.split(/(\s+)/);
  let index=0;
  return <span style={{display:'inline-block',clipPath:`inset(-18% -8% ${exit*119}% -8%)`}}>
    {words.map((word,i)=>!word.trim()?word:<span key={i} style={{display:'inline-block',whiteSpace:'nowrap'}}>
      {(letters?[...word]:[word]).map((part,j)=>{
        const p=bounce(frame-timing.start-index++*config.textStagger);
        return <Fragment key={j}><span style={{display:'inline-block',transform:`translateY(${(1-p)*(letters?-124:122)}%)`}}>{part}</span></Fragment>;
      })}
    </span>)}
  </span>;
}
export function MaskText(props:TextProps){return <AnimatedText {...props} letters={false}/>;}
export function BounceText(props:TextProps){return <AnimatedText {...props} letters/>;}

const blocks=[
  [32,28,904,54],[32,96,904,186],[32,300,286,66],[341,300,286,66],[650,300,286,66],
  [32,382,253,92],[303,382,132,92],[451,382,485,92],[32,491,904,33],
];
export function WireCanvas({frame}:{frame:number}) {
  const active=Math.max(0,wireFrames.filter(at=>frame>=at).length-1);
  const [x,y,w,h]=blocks[active];
  const [px,py]=blocks[Math.max(0,active-1)];
  const tick=frame-wireFrames[active];
  const p=tween(tick,[0,config.timing.wireRipples]);
  return <svg viewBox="0 0 968 545" width="100%" height="100%" role="img" aria-label="Website wireframe with placement guides">
    <defs><pattern id="wire-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill={c.outline}/></pattern></defs>
    <rect width="968" height="545" fill="url(#wire-dots)"/>
    {blocks.map(([left,top,width,height],i)=>{
      const age=frame-wireFrames[i];
      if(age<0)return null;
      const bar=(x:number,y:number,w:number,h:number)=> <rect x={x} y={y} width={w} height={h} rx="7" fill={c.block}/>;
      return <g key={i} transform={`translate(${left} ${top+18*(1-bounce(age))})`}>
        <rect width={width} height={height} rx="7" fill={c.cream} stroke={c.muted} strokeWidth="1" strokeDasharray="5 4"/>
        {i===0?<>{bar(18,19,88,15)}{[0,1,2].map(j=><g key={j}>{bar(width-215+j*64,22,45,8)}</g>)}</>:
         i===1?<>{bar(22,25,324,21)}{bar(22,59,260,21)}{bar(22,102,282,9)}{bar(22,120,216,9)}{bar(22,145,115,25)}
           <path d="M500 12h382v162H500z M500 12l382 162m0-162L500 174" fill="none" stroke={c.block}/></>:
         i===7?<><path d="M19 17v57h440 M34 62l48-20 48 12 78-30 73 18 92-23 70 13" fill="none" stroke={c.muted}/></>:
         i===5?<>{bar(12,11,86,8)}{bar(12,28,224,16)}{bar(12,52,224,16)}{bar(12,76,70,9)}</>:
         i===8?bar(15,12,124,8):<>{bar(12,14,width*.57,9)}{bar(12,32,width*.69,7)}{bar(12,49,width*.46,7)}</>}
      </g>;
    })}
    {tick>=0&&<g stroke={c.rose} strokeWidth="1" fill="none">
      <path d={`M0 ${y}H968 M${x} 0V545`} strokeDasharray="4 6" opacity=".7"/>
      <rect x={x} y={y} width={w} height={h}/>
      {[x,x+w].flatMap(left=>[y,y+h].map(top=><rect key={left+':'+top} x={left-3} y={top-3} width="6" height="6" fill={c.cream}/>))}
      <text x={x+8} y={y-7} fontFamily={config.fonts.body} fontSize="13" fill={c.rose} stroke="none">{w} × {h}</text>
      <g transform={`translate(${px+(x-px)*p+14} ${py+(y-py)*p+14})`}>
        <circle r={8+19*p} opacity={1-p}/>
        <path d="M0 0l4 20 5-7 9-3z" fill={c.rose}/>
      </g>
    </g>}
  </svg>;
}

export function Effects({frame}:{frame:number}) {
  const strength={low:.32,medium:.57,high:.82}[config.intensity];
  const since=(frames:number[])=>Math.min(...frames.filter(at=>at<=frame).map(at=>frame-at));
  const cut=since(config.starts.slice(1)), hit=since(impacts);
  const particleAge=frame-impacts[0];
  const split=(1-tween(cut,[0,config.decay]))*strength;
  const particleLife=config.timing.processSweepLength;
  return <AbsoluteFill style={{pointerEvents:'none'}}>
    {split>0&&<AbsoluteFill style={{boxShadow:`inset ${split*17}px 0 ${c.rose},inset ${-split*17}px 0 ${c.accent}`,opacity:split}}/>}
    {hit<config.flash&&<AbsoluteFill style={{background:c.cream,opacity:strength*.29}}/>}
    {particleAge>=0&&particleAge<particleLife&&Array.from({length:28},(_,i)=>{
      const a=random(i)*Math.PI*2,r=62+tween(particleAge,[0,particleLife])*(70+random(i+50)*230);
      return <i key={i} style={{position:'absolute',left:960+Math.cos(a)*r,top:540+Math.sin(a)*r,
        width:4,height:4,borderRadius:'50%',background:c.accent,boxShadow:`0 0 14px ${c.coral}`,opacity:strength*(1-particleAge/particleLife)}}/>;
    })}
    <svg width="100%" height="100%" style={{opacity:config.grainOpacity}}>
      <filter id="showreel-grain"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="8"/></filter>
      <rect width="100%" height="100%" filter="url(#showreel-grain)"/>
    </svg>
  </AbsoluteFill>;
}

export function ShowreelAudio(){
  return <>
    <Audio src={staticFile('sfx/music-bed.mp3')} loop loopVolumeCurveBehavior="extend" volume={frame=>{
      const distance=Math.min(...cues.map(cue=>Math.abs(frame-cue.frame)));
      const duck = interpolate(distance,[0,config.decay],[.17,.29],{extrapolateRight:'clamp'});
      const fade = 1 - tween(frame,[config.duration-config.timing.musicFade,config.duration-1]);
      return duck * fade;
    }}/>
    {cues.map(cue=><Sequence key={cue.id} from={cue.frame-cue.preRoll} layout="none">
      <Audio src={staticFile(`sfx/${cue.sample}-01.wav`)} playbackRate={cue.rate} volume={cue.gain}/>
    </Sequence>)}
  </>;
}
