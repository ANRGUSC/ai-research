const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const input=one('input[type=search]'),list=one('#list'),papers=all('article'),buttons=all('.filters button'),sort=one('select'),more=one('.more')
const withCode=one('#with-code'),withData=one('#with-data')
let category='all',limit=9
const clean=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const index=papers.map(p=>clean([...p.querySelectorAll('time,h3,.citation p,.related')].map(e=>e.textContent).join(' ')+' '+p.dataset.search))
const compact=index.map(s=>s.replaceAll(' ',''))
const slugs={"L": "llms", "G": "graph-learning", "R": "reinforcement-learning", "M": "bandits", "E": "game-theory-economics", "O": "optimization"}
const keys=Object.keys(slugs)
function setTopic(key){
 reset(key)
 const url=new URL(location.href)
 if(key==='all')url.searchParams.delete('topic')
 else url.searchParams.set('topic',slugs[key])
 if(url.hash && url.hash!=='#publications')url.hash='publications'
 if(location.protocol.startsWith('http'))history.replaceState(null,'',url)
}
function render(){
 const query=clean(input.value).split(' ')
 const matches=papers.filter((p,i)=>(category==='all'||p.dataset.topic.includes(category))&&(!withCode.checked||p.hasAttribute("data-code"))&&(!withData.checked||p.hasAttribute("data-dataset"))&&query.every(t=>index[i].includes(t) || compact[i].includes(t)))
 if(sort.value==='asc')matches.sort((a,b)=>Number(a.querySelector('time').innerText)-Number(b.querySelector('time').innerText))
 list.replaceChildren(...matches.slice(0,limit))
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.value===category))
 one('output').textContent=matches.length+' '+(matches.length===1?'result':'results')
 one('.empty').hidden=matches.length!==0
 more.hidden=matches.length<=limit
 more.textContent='Show '+Math.min(9,Math.max(0,matches.length-limit))+' more'
}
function reset(t){category=t;limit=9;render()}
buttons.forEach(b=>b.onclick=()=>setTopic(b.value))
function clearResources(){withCode.checked=withData.checked=false}
all('[data-filter]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();input.value='';clearResources();setTopic(a.dataset.filter);one('#publications').scrollIntoView()})
one('.empty button').onclick=()=>{input.value='';clearResources();setTopic('all')}
withCode.onchange=withData.onchange=input.oninput=sort.onchange=()=>reset(category)
more.onclick=()=>{limit+=9;render()}
reset(keys.find(k=>slugs[k]===new URLSearchParams(location.search).get('topic'))||'all')
const c=one('canvas'),g=c.getContext('2d')
function draw(){
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio)
 c.width=w*d;c.height=h*d;g.scale(d,d)
 for(let j=0;j<94;j++){
 const v=j/93,points=[]
 for(let i=0;i<175;i++){
 let u=i/174,x=w*u,phase=6.8*u+3.9*v,amp=.07+.22*Math.sin(Math.PI*u)
 let y=h*(.57+.32*(v-.5)+amp*Math.sin(phase)+.145*Math.cos(u*10-v*4.4)-.12*u)
 points.push([x,h*.5+(y-h*.52)*.84])
 }
 g.beginPath();points.forEach(([x,y])=>g.lineTo(x,y));g.strokeStyle='rgba(149,8,36,.085)';g.lineWidth=.5;g.stroke()
 points.forEach(([x,y],i)=>{
 let u=i/174,weight=(.45+.55*Math.sin(Math.PI*v))*(.76+.24*Math.sin(9*u+v*5))
 g.fillStyle='rgba('+(138+Math.floor(72*v))+',13,'+(31+Math.floor(v*14))+','+(Math.min(1,u*3.4)*weight)+')'
 g.beginPath();g.arc(x,y,(.48+weight*1.04)*Math.min(1,w/600+.18),0,7);g.fill()
 })
 }
}
new ResizeObserver(draw).observe(c)
