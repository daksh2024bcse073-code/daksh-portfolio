const series = (n, render) => Array.from({ length: n }, (_, i) => render(i))

function Voice() {
  return series(73, i => {
    const x = i - 36
    const amplitude = 4 + 49 * Math.exp(-x*x/430) * (.55 + .45*Math.cos(x*.61))
    return <path key={i} d={`M${240+x*6} ${70-amplitude}v${2*amplitude}`}
      strokeWidth="3" strokeLinecap="round" className="voice-band"
      style={{ animationDelay: -i*.13+'s', opacity: 1-Math.abs(x)/50 }} />
  })
}

function Radar() {
  return <>
    {series(5,i => <circle key={i} cx="240" cy="70" r={16+i*16} opacity=".34"/>)}
    <path opacity=".32" d="M40 70H440M240 0V140M150 0L330 140M330 0L150 140"/>
    <g className="radar-arm">
      <path fill="currentColor" opacity=".14" d="M240 70l56-56a79 79 0 0 1 23 56Z"/>
      <path d="M240 70H320" strokeWidth="2"/>
    </g>
    {[[206,44],[255,88],[282,34],[189,101],[251,24]].map(([x,y])=>
      <g key={x}><circle cx={x} cy={y} r="3" fill="currentColor"/><circle cx={x} cy={y} r="7" opacity=".5"/></g>)}
  </>
}

function Network() {
  const layers = [3,5,6,5,3].map((count,i)=>series(count,j=>[80+i*80,70+(j-(count-1)/2)*20]))
  return <>
    {layers.slice(1).map((layer,i)=><g key={i} opacity=".3">
      {layer.map(([x,y])=>layers[i].map(([a,b])=><path key={y+'-'+b} d={`M${a} ${b}L${x} ${y}`}/>))}
    </g>)}
    <path className="signal-route" strokeWidth="3" d="M80 50L160 90L240 20L320 70L400 90"/>
    {layers.flat().map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="4" fill="currentColor"/>)}
  </>
}

function Inspection() {
  return <>
    {series(5,i=><g key={i} transform={`translate(${112+i*64},41)`} opacity={i===2?1:.43}>
      <path d="M0 15L26 0L52 15V45L26 60L0 45ZM0 15L26 30L52 15M26 30V60" transform="translate(-26)" />
    </g>)}
    <path strokeWidth="2" d="M96 36V21H118M362 21H384V36M96 104V119H118M362 119H384V104"/>
    <path className="inspect-line" strokeWidth="3" d="M96 20V120"/>
  </>
}

function Plan() {
  const walls = 'M125 18H355V122H125ZM205 18V55M205 72V122M125 80H182M282 18V75H308M325 75H355M242 122V93H282'
  return <>
    <path opacity=".36" d="M105 18V122M99 18H111M99 122H111M370 18V122M364 18H376M364 122H376M205 55H188A17 17 0 0 0 205 72M308 75V92A17 17 0 0 0 325 75"/>
    <path d={walls} strokeWidth="3" opacity=".4"/>
    <path className="plan-trace" pathLength="1" d={walls} strokeWidth="3"/>
  </>
}

const visuals = { Jarvis: Voice, 'AI Risk Manager': Radar, FauxHate: Network, 'SmartInspect-AI': Inspection, ResPlan: Plan }

export default function ProjectArt({ title }) {
  const Graphic = visuals[title]
  if (!Graphic) return null
  return <svg aria-hidden="true" className="project-art" viewBox="0 0 480 140" fill="none" stroke="currentColor">
    <path d="M14 25V14H25M455 14H466V25M14 115V126H25M455 126H466V115" opacity=".6"/>
    <Graphic/>
  </svg>
}
