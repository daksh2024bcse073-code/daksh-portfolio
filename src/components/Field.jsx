import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/profile'

// Project a twisted torus or a spherical grid through the same camera.
const tau = Math.PI * 2
function geometry(globe) {
  const points = []
  const rows = globe ? 41 : 76
  const cols = globe ? 100 : 300
  for (let j=0; j<rows; j++) {
    const v = tau*j/rows
    for(let i=0;i<cols;i++){
      const u = tau*i/cols
      if(globe) {
        const lat = Math.PI*(j/(rows-1)-.5)
        points.push([Math.cos(lat)*Math.cos(u),Math.sin(lat),Math.cos(lat)*Math.sin(u)])
      } else {
        // A tube following a trefoil, sampled in the normal plane.
        const path = t => [Math.sin(t)+2*Math.sin(2*t), Math.cos(t)-2*Math.cos(2*t), -Math.sin(3*t)]
        const center = path(u)
        const [dx,dy,dz] = path(u+.001).map((n,k)=>n-center[k])
        const h = Math.hypot(dx,dy), length = Math.hypot(h,dz)
        const normal = [-dy/h,dx/h,0]
        const binormal = [-dx*dz/h/length,-dy*dz/h/length,h/length]
        const radius = .82+.075*Math.sin(6*v+3*u)
        points.push(center.map((n,k)=>(n+radius*(normal[k]*Math.cos(v)+binormal[k]*Math.sin(v)))/3.65))
      }
    }
  }
  return { points,cols }
}

export default function Field({ selected, choose }) {
  const [paused,setPaused] = useState(false)
  const box = useRef(null)
  const globe = selected !== undefined
  useEffect(()=>{
    const root = box.current
    const canvas = root.querySelector('canvas')
    const ctx = canvas.getContext('2d')
    if(!ctx) return
    const nodes = root.querySelectorAll('.field-node')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const {points,cols} = geometry(globe)
    const screen = points.map(()=>[0,0,0])
    let frame, last=0, time=0, turn=0, start=null, visible=false, width
    function draw(now){
      if(!visible) return
      if(!reduce.matches && !root.matches(".paused")) frame=requestAnimationFrame(draw)
      if(last && now-last<32 && !reduce.matches && !root.matches(".paused")) return
      if(!reduce.matches && start===null && !root.matches('.paused') && !root.querySelector('.field-node:hover, .field-node:focus-visible')) time+=Math.min(now-last,60)/1000
      last=now
      const progress=reduce.matches?0:Math.min(1,Math.max(0,-root.getBoundingClientRect().top/width))
      const angle=turn+time*(globe ? .17 : .07)-.32+progress*1.5
      const tilt=globe ? .28:.34+.18*Math.sin(time*.4)+progress*.5
      const c=Math.cos(angle),s=Math.sin(angle),a=Math.cos(tilt),b=Math.sin(tilt)
      ctx.clearRect(0,0,600,600)
      for(let i=0;i<points.length;i++){
        const [x,y,z]=points[i]
        const X=x*c-z*s, Z=x*s+z*c
        const depth=y*b+Z*a
        const scale=(globe?225:265)*(1+progress*.22)/(1-depth*.19)
        const p=screen[i]
        p[0]=300+X*scale
        p[1]=(globe?300:331)+(y*a-Z*b)*scale
        p[2]=depth
      }
      ctx.strokeStyle='#b298ff'
      ctx.lineWidth=.78
      ctx.globalAlpha=globe ? .21:.16
      ctx.beginPath()
      for(let i=0;i<screen.length;i++){
        const [x,y]=screen[i]
        if(i%cols% (globe?5:30)===0 && i>=cols){
          ctx.moveTo(x,y);ctx.lineTo(screen[i-cols][0],screen[i-cols][1])
        }
        if(i%cols && (!globe || Math.floor(i/cols)%4===0)){
          ctx.moveTo(x,y);ctx.lineTo(screen[i-1][0],screen[i-1][1])
        }
      }
      ctx.stroke()
      ctx.fillStyle='#e0d6ff'
      for(let i=0;i<screen.length;i++){
        const [x,y,z]=screen[i]
        const bright=i%223===0
        const size=bright?2.7:1.42+z*.75
        ctx.globalAlpha=bright?1:Math.max(.12,.54+.45*z)
        ctx.fillRect(x-size/2,y-size/2,size,size)
      }
      nodes.forEach((node,i)=>{
        const t=i*tau/nodes.length+angle*.55
        node.style.left=50+38*Math.sin(t)+'%'
        node.style.top=50-35*Math.cos(t)+'%'
      })
    }
    function refresh(){
      cancelAnimationFrame(frame)
      if(!visible)return
      last=0
      width=root.clientWidth || 1
      canvas.width=canvas.height=Math.ceil(width*Math.min(devicePixelRatio,2))
      ctx.scale(canvas.width/600,canvas.width/600)
      draw(performance.now())
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; refresh()})
    observer.observe(root)
    const resize=new ResizeObserver(refresh)
    resize.observe(root)
    const play=new MutationObserver(refresh)
    play.observe(root,{attributes:true,attributeFilter:['class']})
    function down(e){
      if(e.target!==canvas)return
      start=e.clientX
      canvas.setPointerCapture(e.pointerId)
    }
    function move(e){
      if(start===null)return
      turn+=(e.clientX-start)*.012
      start=e.clientX
      if(reduce.matches || root.matches(".paused"))draw(performance.now())
    }
    function up(){start=null}
    canvas.addEventListener('pointerdown',down)
    canvas.addEventListener('pointermove',move)
    canvas.addEventListener('lostpointercapture',up)
    reduce.addEventListener('change',refresh)
    return ()=>{
      cancelAnimationFrame(frame)
      observer.disconnect();resize.disconnect();play.disconnect()
      canvas.removeEventListener('pointerdown',down)
      canvas.removeEventListener('pointermove',move)
      canvas.removeEventListener('lostpointercapture',up)
      reduce.removeEventListener('change',refresh)
    }
  },[globe])
  return <div ref={box} className={paused ? "field paused" : "field"}>
    <canvas aria-hidden="true"/>
    <button className="pause-field" aria-label={(paused?'Play ':'Pause ')+(globe?'globe':'mesh')} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button>
    {globe && projects.map((p,i)=><button className="field-node" key={p.title} aria-label={'Explore '+p.title} aria-pressed={selected===i} onClick={()=>choose(i)}>0{i+1}</button>)}
  </div>
}
