import React,{useState as S,useEffect as E} from 'react'
import {createRoot} from 'react-dom/client'
import {phases,rows,groups} from './data'
import {lessons} from './lessons'
import {Flow} from './flow'
import {BookOpen,Layers,ChevronDown,ChevronRight,PanelLeft,NotebookPen,Check,Circle,CircleDot,Printer,X,Languages,GraduationCap,Lightbulb} from 'lucide-react'
const read=()=>JSON.parse(localStorage.getItem('class-v2')||'{"i":0,"done":[],"notes":{},"hi":false}')
import {chapterOf} from './extra'
import {Quiz,Practice,Question} from './practice'
const chapterIndex=j=>j>=20?j-20:chapterOf(j)
const phaseIndex=j=>groups.findIndex(g=>g.includes(chapterIndex(j)))
function App(){
const [d,D]=S(read),[side,A]=S(innerWidth>=960),[phase,B]=S(phaseIndex(d.i)),[chapter,C]=S(chapterIndex(d.i))
let i=d.i,r=lessons[i],done=d.done.includes(i),ch=chapterIndex(i),start=[0,14,17][ch],length=[14,3,3][ch]
function save(o){let a={...d,...o};localStorage.setItem('class-v2',JSON.stringify(a));D(a)}
const initial=React.useRef(true)
function go(j){
localStorage.setItem('position-v2-'+j,'0')
save({i:j});B(phaseIndex(j));C(chapterIndex(j));if(innerWidth<960)A(false)
if(i===j)window.scrollTo(0,0)
}
React.useLayoutEffect(()=>{
history.scrollRestoration='manual'
const key='position-v2-'+i
const y=initial.current?Number(localStorage.getItem(key)||0):0
initial.current=false
document.querySelector('main')?.setAttribute('tabindex','-1')
document.querySelector('main')?.focus({preventScroll:true})
window.scrollTo(0,y)
function remember(){localStorage.setItem(key,String(window.scrollY))}
window.addEventListener('scroll',remember)
return()=>window.removeEventListener('scroll',remember)
},[i])
return <div className={side?'shown':''}>
{side&&<><button className="backdrop" aria-label="Close curriculum" onClick={()=>A(false)}/><aside><div className="logo"><Layers/>ScaleLab<button aria-label="Hide curriculum" onClick={()=>A(false)}><X/></button></div><div className="small">Course curriculum</div>
{groups.map((g,j)=><section key={j} className="phase"><button className="phaseTitle" aria-expanded={phase===j} onClick={()=>B(phase===j?-1:j)}><span>{String(j+1).padStart(2,'0')}</span>{phases[j]}{phase===j?<ChevronDown/>:<ChevronRight/>}</button>
{phase===j&&g.map(k=><div key={k} className="chapter"><button aria-expanded={chapter===k} onClick={()=>C(chapter===k?-1:k)}>{chapter===k?<ChevronDown/>:<ChevronRight/>}<span>{k+1}. {rows[k][0]}</span></button>
{chapter===k&&(k<3?lessons.map((v,n)=>chapterOf(n)===k&&<button key={n} className={n===i?'current':''} aria-current={n===i?'page':undefined} onClick={()=>go(n)}>{d.done.includes(n)?<Check color="#168267"/>:i===n?<CircleDot/>:<Circle/>}{v.short}</button>):<button className={ch===k?'current':''} onClick={()=>go(20+k)}><BookOpen/>Topics &amp; practice questions</button>)}</div>)}</section>)}
<p className="later">Chapters 4–48 include practice previews.</p></aside></>}
<div className="body"><header><button title="Toggle curriculum" aria-label="Toggle curriculum" onClick={()=>A(!side)}><PanelLeft/></button><span className="crumb">{phases[phaseIndex(i)]} <ChevronRight/> </span>Chapter {ch+1} <div className="spacer"/>{i<20&&<><button aria-pressed={d.hi} onClick={()=>save({hi:!d.hi})}><Languages/>Hinglish</button><button onClick={()=>document.getElementById('notes').scrollIntoView()}><NotebookPen/>Notes</button></>}</header>
{i>=20?<Practice key={i} k={ch} go={go}/>:<main key={i}><div className="eyebrow"><BookOpen/>Lesson {i-start+1} of {length}</div><h1>{r.title}</h1>
<p className="lead">{r.intro}</p><Flow t={i}/>
<div className="reading"><p className="try"><Lightbulb/>{r.try}</p>
<h2>What you’ll learn</h2><p>{r.goal}</p><p>{r.analogy}</p>
<h2>{['Three jobs behind one click','When requests start waiting','Two views of the same feature','Make the promise testable','A request is only half the story','How a name becomes a page'][i]||'How it works'}</h2><p>{r.concept}</p><p>{r.depth}</p>
{d.hi&&<div className="hint"><b>Hinglish</b><p>{r.hi}</p></div>}
<h2>Inside the travel planner</h2><p>{r.example}</p>
{[2,4,5].includes(i)&&<pre>{i===2?'// Java · one rule inside TripService\nstatic boolean validDays(int days) {\n    return days >= 1 && days <= 30;\n}\n// 0 → false     1 → true\n// 30 → true    31 → false':i===4?'POST /trips HTTP/1.1\nHost: trips.example\nIdempotency-Key: req-84\nContent-Type: application/json\n\n{"destination":"Goa","days":3}':'GET /trips/42 HTTP/1.1\nHost: trips.example\n\nHTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Goa · 3 days</h1>'}</pre>}
<h2>What do we gain, and at what cost?</h2><p>{r.trade}</p>{r.mistake&&<p><strong>Common mistake. </strong>{r.mistake}</p>}
<h2>Check your understanding</h2><p>Try answering aloud before opening each explanation.</p>{r.qa.map(([a,b])=><details key={a}><summary>{a}<ChevronDown/></summary><p>{b}</p></details>)}
<Question i={i}/>{i===start+length-1&&<Quiz k={ch}/>}<section id="notes"><div className="bar"><h2>Notebook notes</h2><button onClick={()=>window.print()}><Printer/>Print / PDF</button></div><h3>{r.title}</h3><ul>{r.notes.map(n=><li key={n}>{n}</li>)}</ul><label>My notes <small>Saved in this browser</small><textarea placeholder="Write a takeaway or a question…" value={d.notes[i]||''} onChange={e=>save({notes:{...d.notes,[i]:e.target.value}})}/></label><p className="print">{d.notes[i]}</p></section>
<div className="refs"><b>Further reading</b><br/>Alex Xu, <i>System Design Interview</i>, {['Ch. 1 · Single server setup','Ch. 1 · Vertical scaling and load balancers','Ch. 3 · High-level design and deep dives','Ch. 3 · Clarifying scope','Ch. 1 · Web and mobile clients','Ch. 1 · Request flow'][i]||'PDF pp. '+r.pages}<br/>{i<6&&<a href={['https://github.com/donnemartin/system-design-primer','https://github.com/ashishps1/awesome-system-design-resources','https://github.com/donnemartin/system-design-primer','https://sre.google/sre-book/service-level-objectives/','https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST','https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works'][i]} target="_blank" rel="noreferrer">{['System Design Primer','Awesome System Design Resources','System Design Primer','Google SRE · Service level objectives','MDN · POST requests','MDN · How the web works'][i]}</a>}</div>
<label className="complete"><input type="checkbox" checked={done} onChange={()=>save({done:done?d.done.filter(j=>j!==i):[...d.done,i]})}/>{done?'Lesson completed':'Mark lesson complete'}</label>
<div className="bar bottom"><button disabled={!i} onClick={()=>go(i-1)}>Previous lesson</button><button className="primary" onClick={()=>go(i===19?23:i+1)}>{i===19?'Start chapter 4 practice':'Next lesson'}</button></div>
</div></main>}</div></div>}
createRoot(document.getElementById('root')).render(<App/>)
