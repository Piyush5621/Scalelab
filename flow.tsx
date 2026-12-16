import React,{useState as S,useEffect as E} from 'react'
import {BookOpen,Layers,Play,Pause,RotateCcw,Maximize,Minimize,SkipBack,SkipForward,Database,Server,Globe,Smartphone,ShieldCheck,Timer,Braces,FileCode,Users,Route,Monitor,HardDrive,MapPin} from 'lucide-react'
import {lessons} from './lessons'
function build(t,o,x){
let {nodes,labels}=lessons[t],icons=[Monitor,Server,Database],steps=[],metrics=[],bad=false
function add(a,b,name,desc,tag='',error=false){steps.push({a,b,name,desc,tag,error})}
if(t>=6){
const v=lessons[t],base=v.paths,headings=['Set the conditions','Trace the work','Check the result']
let route=[[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,o?0:2],[0,1,o?0:2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2]][t-6]
icons=[[Server,Database,FileCode],[Server,Database,BookOpen],[Monitor,Server,Database],[Server,Database,Database],[Server,HardDrive,Database],[Monitor,Server,Database],[Server,Layers,Server],[Server,Route,Database],[Users,Server,ShieldCheck],[Users,Route,Server],[Server,Layers,Server],[Monitor,Globe,Server],[Users,FileCode,Timer],[FileCode,Database,HardDrive]][t-6]
labels=[['App','Storage','Analytics'],['Write','Organize','Retrieve'],['Session ID','New worker',o?'Available':'Not shared'],['Edit','Version 8',o?'Version 8':'Version 7'],['Read',o?'Hit':'Miss',o?'Skipped':'Source'],['Photo',o?'Hit':'Miss',o?'Skipped':'Source'],['Producer','Pending jobs',o?'Retry':'Done'],['Owner ID','Modulo '+(o?5:4),'Partition'],['100 reads','Check status',o?'90 on time':'95 correct'],['Traffic','Health check',o?'Available':'No standby'],['20 / min','Waiting',o?'5 / min':'25 / min'],['Request','10 MB/s',o?'600 ms':'102 ms'],['2.4 million',o?'43.2 million':'21.6 million',o?'3,000 /s':'1,000 /s'],['100k plans',o?'200.2 GB':'200 MB',o?'18.018 TB':'18 GB']][t-6]
for(let h=0;h<3;h++)add(route[Math.max(0,h-1)],route[h],headings[h],base[2*h+o],h===2&&route[h]===0?'Return':'')
}
if(t===0){
add(0,0,'Create a draft','Enter Goa and three days. So far only this tab knows about the trip. What needs to happen before you can switch devices?')
if(o){add(0,0,'Keep the draft in memory','The screen shows the plan immediately. No request leaves the browser.');add(0,0,'Close the tab','The draft is gone. Your phone cannot retrieve a record that never reached shared storage.','',true)}
else{
add(0,1,'Send the itinerary','The browser collects destination and duration into a request. The application server receives the data and checks the signed-in account.','POST /trips')
add(1,2,'Store the plan','The server validates three days and writes a record linked to the user. Storage now owns the lasting copy.','Insert trip')
add(2,1,'Confirm the write','The database commits the record and returns its identifier. The server can now report success.','ID 42')
add(1,0,'Show the confirmation','The browser receives the new ID and displays Saved. You can close this tab without deleting the server record.','201 Created')
add(0,1,'Open on another device','The phone signs in to the same account and requests the saved trip from the server.','GET /trips/42')
add(1,2,'Look up the record','The server reads trip 42 for this owner. The laptop does not need to be online.','Read 42')
add(2,1,'Return the data','Storage finds the saved destination and duration. The server prepares a response.','Goa · 3 days')
add(1,0,'Display the itinerary','The phone renders the same trip from the shared record. The devices never exchanged data directly.','200 OK')}}
if(t===1){
let multi=o>0,c=o===1?100:50,y=Math.min(x,c,90)
nodes=multi?['Students','Balancer','App pool','Database']:['Students','App server','Database'];labels=multi?[x+' req/s','Routes traffic',o===1?'A + B · 100/s':'A offline · B 50/s','90 writes/s']:[x+' req/s','50 req/s','90 writes/s'];icons=multi?[Users,Route,Server,Database]:[Users,Server,Database]
add(0,0,'Count incoming work',x+' requests arrive each second. Assume one database write per request, no retries and an empty queue.')
add(0,1,multi?'Receive the traffic':'Reach the app',multi?'A load balancer receives the requests. It checks which servers can accept work.':'The app can finish at most 50 requests each second. Excess requests must wait.',x+' /s')
if(multi)add(1,2,o===1?'Rotate between A and B':'Route around the failure',o===1?'Round robin alternates requests. Each server can handle 50 per second.':'A has already failed its health check. All new requests go to B. The model assumes immediate detection.',o===1?'A, B, A, B':'Only B')
add(nodes.length-2,nodes.length-1,'Check the shared database','The app tier can process '+c+' per second, but storage accepts 90. The smaller capacity sets the ceiling.',Math.min(c,x)+' /s')
add(nodes.length-1,nodes.length-1,'Inspect the queue',y<x?'After ten seconds, ('+x+' − '+y+') × 10 = '+(x-y)*10+' requests are waiting. The limiting stage is '+(c>90?'the database.':'the app tier.'):'All arrivals fit within the model’s capacity. Real systems still need room for bursts.', '',y<x)
metrics=[['Completed / s',y],['Waiting after 10 s',(x-y)*10],['Limit / s',Math.min(c,90)]]}
if(t===2){
if(o){nodes=['Controller','Service','Repository'];labels=['Parse input','Check days','Write row'];icons=[Braces,FileCode,HardDrive]}
add(0,0,o?'Parse the request':'Choose the boundary',o?'The controller converts JSON into a request object. Duration is '+(o===2?0:3)+' days.':'The browser knows the server address and the request format. It does not need database credentials.')
add(0,1,o?'Check the rule':'Ask to create a trip',o?'The service accepts a duration between 1 and 30 days, inclusive.':'The trip API owns validation and chooses how to store the result.',o?'validDays()':'POST /trips')
if(o===2)add(1,0,'Reject zero days','The service returns an error to the controller. No repository method is called, so no invalid record exists.','Invalid',true)
else{add(1,2,o?'Call the repository':'Persist the record',o?'The service calls save only after validation. A repository handles database-specific details.':'The API writes a valid trip to the database. The internal classes are hidden at this scale.',o?'save(trip)':'Write')
add(2,1,'Return the ID','The saved identifier travels back to the caller.','42');add(1,0,'Report success',o?'The controller maps the service result to an HTTP response.':'The browser receives the new trip identifier.','Created')}}
if(t===3){
icons=[Monitor,ShieldCheck,Timer];let fast=o===1?94:98,correct=o===2?99:100,good=(x>=900?100:x>=180?fast:0)-(o===2&&x>=180?1:0)
add(0,0,'Define the test','Send 100 reads for the same authorized trip. Expect trip 42 in every reply and at least 95 correct replies within '+x+' ms.')
add(0,1,'Verify the returned IDs',o===2?'One fast reply contains trip 41. Count it as a failure even though it was quick.':'All 100 replies contain trip 42. The feature works on these inputs.',correct+' correct',o===2)
add(1,2,'Apply the deadline',fast+' responses take 180 ms. The remaining '+(100-fast)+' take 900 ms. Count correct responses at or below '+x+' ms.',good+' timely')
add(2,2,good>=95&&correct===100?'Both targets met':'Acceptance test failed',correct<100?'One record is wrong. A longer deadline cannot fix that.':good>=95?'At least 95 replies are correct and on time. All 100 contain the right ID.':'Only '+good+' qualify. Check the slow requests before changing the target.','',good<95||correct<100)
metrics=[['Correct',correct+'/100'],['Correct in time',good+'%'],['Mean',((fast*180+(100-fast)*900)/100).toFixed(1)+' ms']]}
if(t===4){
icons[0]=Smartphone
add(0,0,'Prepare a stable reference','Assign req-84 to this save. Keep the same key if the app needs to retry.')
add(0,1,'Request the save','The server reads the identity, verifies access and checks the submitted plan.','POST /trips')
if(o===2)add(1,0,'Deny access','The signed-in account lacks permission. The server returns 403 without writing a row.','403',true)
else{add(1,2,'Save once','Store the request reference and trip together. The uniqueness rule prevents a second copy for this user and key.','req-84')
add(2,1,'Commit the change','The database confirms trip 42. At this moment the server knows the outcome but the phone does not.','ID 42')
add(1,0,o?'Lose the reply':'Deliver the receipt',o?'The connection breaks. The phone cannot tell whether the write happened. The trip is still saved.':'The phone displays Saved only after receiving the ID.',o?'Lost':'201',!!o)
if(o){add(0,1,'Retry with the same key','The phone repeats the identical operation. The server looks for the earlier outcome.','req-84');add(1,2,'Check for duplicates','Storage already contains the same key and input. No second trip is created.','Lookup');add(2,1,'Reuse the stored result','The original identifier comes back.','ID 42');add(1,0,'Resolve the uncertainty','The phone learns the original result. Two attempts created one record.','ID 42')}}}
if(t===5){
icons=[Monitor,Globe,Server,Database]
add(0,0,'Read the URL','The browser separates trips.example from the path /trips/42. Assume a new connection and no cached page.')
if(o===1)add(0,0,'Reuse the address','The browser has a valid cached address. It skips the external lookup, but still needs a page.')
else{add(0,1,'Find the host','Ask a DNS resolver for the address of trips.example. The resolver may answer from cache or consult other name servers.','Host name');add(1,0,'Receive the IP address','The resolver returns an illustrative address, 192.0.2.10. No trip data has been transferred.','192.0.2.10')}
add(0,2,'Establish a secure connection','TCP connects the two endpoints. TLS verifies the certificate and negotiates encryption. This diagram groups multiple messages.','TCP + TLS')
add(0,2,'Request the page','The browser sends the HTTP path inside the protected connection. The web server checks the session.','GET /trips/42')
add(2,3,'Query storage','The handler searches for trip 42 belonging to the signed-in user.','Read')
add(3,2,o===2?'No matching row':'Return the plan',o===2?'The query completed, but there is no matching record. The handler selects an error page.':'The handler combines the Goa record with a page template.',o===2?'No row':'Goa')
add(2,0,'Send HTML',o===2?'The server returns a 404 page. The earlier address lookup succeeded.':'The server returns the HTML with status 200. The browser now has the markup.',o===2?'404':'200 OK',o===2)
add(0,0,'Render the page','The browser builds a document tree, applies styles, calculates layout and paints '+(o===2?'a missing-trip message.':'your itinerary.'))}
return {nodes,labels,icons,steps,metrics}}
export function Flow({t}){
let [o,O]=S(0),[k,K]=S(0),[play,P]=S(false),[speed,B]=S(1),[full,F]=S(false),[x,X]=S(t===1?80:300)
let {nodes,labels,icons,steps,metrics}=build(t,o,x),l=steps.length,s=steps[k],end=k===l-1
E(()=>{if(!play)return;if(end){P(false);return}let id=setTimeout(()=>K(k+1),3500/speed);return()=>clearTimeout(id)},[k,play,speed])
E(()=>{function esc(e){if(e.key==='Escape')F(false)}window.addEventListener('keydown',esc);document.body.style.overflow=full?'hidden':'';return()=>{window.removeEventListener('keydown',esc);document.body.style.overflow=''}},[full])
function jump(j){P(false);K(j)}
let pos=j=>nodes.length===3?130+j*270:89+j*210,from=pos(s.a),to=pos(s.b),sign=Math.sign(to-from),long=Math.abs(s.a-s.b)>1,path=long?'M'+from+' 58 Q'+((from+to)/2)+' -30 '+to+' 58':'M'+(from+sign*50)+' 94 H'+(to-sign*50)
let palette=['#6546d8','#2674cf','#098773','#be6109']
return <section className={'flow '+(full?'full':'')} aria-label={lessons[t].demo}><div className="bar"><b>{lessons[t].demo}</b><button title={full?'Exit full screen':'Full screen'} onClick={()=>F(!full)}>{full?<Minimize/>:<Maximize/>}</button></div>
<div className="scene"><div className="tabs">{lessons[t].options.map((v,j)=><button key={j} aria-pressed={o===j} onClick={()=>{O(j);jump(0)}}>{v}</button>)}</div>
<svg key={k+"-"+o+"-"+speed} className="network" viewBox="0 0 800 222" role="img" aria-label={s.name+' · '+nodes[s.a]+' to '+nodes[s.b]}>
<defs><filter id="sh" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#2e296a" floodOpacity=".12"/></filter><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3 0 6" fill="none" stroke={s.error?'#c23741':'#795be1'}/></marker></defs>
{nodes.map((_,j)=>j>0&&!(t===5&&j===2)&&<path key={j} d={'M'+(pos(j-1)+44)+' 94 H'+(pos(j)-44)} stroke="#b1b9cf" strokeDasharray="5 5" strokeWidth="2"/>)}
{t===5&&<path d="M89 58 Q299 -30 509 58" fill="none" stroke="#b1b9cf" strokeDasharray="5 5" strokeWidth="2"/>}
{nodes.map((node,j)=>{let I=icons[j],c=palette[I===Database?2:I===Server?1:j===0?0:3],on=j===s.b;return <g key={j} transform={'translate('+pos(j)+' 94)'}>{on&&<rect x="-53" y="-51" rx="20" width="106" height="102" fill={s.error?'#ffe0df':c+'1a'}/>}<rect x="-44" y="-42" rx="14" width="88" height="84" fill="#fff" filter="url(#sh)" stroke={on?c:'#dce1eb'} strokeWidth={on?2:1}/><I x="-25" y="-25" size="50" color={c} fill={c+'13'} strokeWidth="1.55"/>{I===Monitor&&<MapPin x="-8" y="-16" color={c} size="16"/>}<text y="80" textAnchor="middle" fontWeight="650" fontSize="19" fill="#1e2439">{node}</text><text y="105" textAnchor="middle" fontSize="15" fill="#545e77">{labels[j]}</text></g>})}
{!k&&t<5&&!(t===0&&o===1)&&nodes.slice(1).map((v,j)=><g key={j}><path d={"M"+(pos(j)+51)+" 94 H"+(pos(j+1)-51)} stroke="#9985dd" strokeWidth="2" markerEnd="url(#arrow)"/><text x={(pos(j)+pos(j+1))/2} y="78" fontSize="15" textAnchor="middle" fill="#6049b8">{[["Request","Write"],(o?["Traffic","Route","Store"]:["Traffic","Store"]),(o?["Validate","Save"]:["API call","Insert"]),["Verify","Time"],["Request","Commit"]][t][j]||"Route"}</text></g>)}{sign!==0&&<g key={k+'-'+speed}><path d={path} stroke={s.error?'#c23741':'#795be1'} fill="none" strokeWidth="2" markerEnd="url(#arrow)"/><text x={(from+to)/2} y={long?48:77} fontSize="15" fontWeight="600" textAnchor="middle" fill={s.error?'#b92a33':'#6143c9'}>{s.tag}</text><circle r="7" stroke="white" strokeWidth="2" fill={s.error?'#c23741':'#6948e0'}><animateMotion dur={1.15/speed+'s'} path={path} fill="freeze"/></circle></g>}</svg>
{[1,3].includes(t)&&<div className="experiment"><label>{t===1?'Traffic':'Deadline'} · {x}{t===1?' req/s':' ms'} <input type="range" min={t===1?10:100} max={t===1?150:1000} step={t===1?10:50} value={x} onChange={e=>X(+e.target.value)}/></label><div>{metrics.map(([m,v])=><span key={m}>{m} <strong>{v}</strong></span>)}</div></div>}
</div><div className="caption" aria-live="polite"><span>Step {k+1} of {l}</span><b>{s.name}</b><p>{s.desc}</p></div>
<div className="controls"><button className="primary" onClick={()=>{if(end)K(0);P(!play)}}>{play?<Pause/>:<Play fill="currentColor"/>}{play?'Pause':end?'Replay':'Play'}</button><button aria-label="Previous step" title="Previous step" disabled={!k} onClick={()=>jump(k-1)}><SkipBack/></button><button aria-label="Next step" title="Next step" disabled={end} onClick={()=>jump(k+1)}><SkipForward/></button><div className="tracks">{steps.map((a,j)=><button key={j} aria-label={'Step '+(j+1)+' '+a.name} className={j<=k?'past':''} onClick={()=>jump(j)}/>)}</div><button title="Restart" aria-label="Restart" onClick={()=>jump(0)}><RotateCcw/></button><select aria-label="Animation speed" value={speed} onChange={e=>B(+e.target.value)}>{[0.5,1,1.5,2].map(v=><option value={v} key={v}>{v}×</option>)}</select></div></section>}
