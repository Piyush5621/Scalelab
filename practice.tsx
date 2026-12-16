import React,{useState as S} from 'react'
import {book,challenges} from './cases'
import {rows} from './data'
import {ChevronDown,BookOpen} from 'lucide-react'
export function Quiz({k}){
let r=rows[k], [answer,set]=S(''),[q,a]=challenges[k]
return <section className="quiz"><h2>Test your design</h2><p>{r[4]}</p>{[r[5],r[6]].sort().map(v=><button className="choice" key={v} onClick={()=>set(v)} aria-pressed={answer===v}>{v}</button>)}{answer&&<p role="status"><strong>{answer===r[5]?'Correct. ':'Try again. '}</strong>{r[7]}</p>}<details><summary>{q}<ChevronDown/></summary><p>{a}</p></details></section>}
export function Practice({k,go}){
let r=rows[k]
return <main><div className="eyebrow"><BookOpen/>Chapter {k+1} · Practice preview</div><h1>{r[0]}</h1><p className="lead">{r[2]}</p><section className="reading"><h2>Topics to explore</h2><ul>{r[1].split(',').map(a=><li key={a}>{a}</li>)}</ul><h2>Worked example</h2><p>{r[3]}</p><Quiz k={k}/><p className="refs">Related reading · Alex Xu, System Design Interview · PDF pp. {book[k]}. The exercise extends the reading. Full lesson in development.</p><div className="bar bottom"><button onClick={()=>go(k===3?19:19+k)}>Previous</button><button className="primary" onClick={()=>go(k===47?0:21+k)}>{k===47?'Back to first lesson':'Next practice'}</button></div></section></main>}
const prompts=`Sketch how a plan saved on a laptop reaches a phone.|Draw two clients connected to the same API. The API checks account identity, stores the first request, then retrieves the record for the second client. No direct laptop-to-phone link is needed.
How many 50-request servers are needed for 140 requests per second if one can fail?|Four. Three surviving workers provide 150 requests per second. The database must also support 140 operations per second, so the original 90-per-second database must change.
The product now allows 60 days per trip. What would you change and test?|Update the service rule and any client hints. Check 0, 1, 60 and 61 days. Keep the same public API if the field format and contract still fit.
How would you make “fast itinerary search” measurable?|Define the dataset and load. For example, at 100 searches per second over an hour, at least 95% of all searches must return correct results within 300 ms measured at the client.
The same request key is reused for a different trip. What should happen?|Compare the new payload to the original payload. Reject the conflict rather than silently returning the earlier record or creating a second one.
The hostname works but trip 42 returns 404. Where do you investigate?|Inspect the path, routing rule, authenticated account and record lookup. DNS already returned an address and a server sent an HTTP reply.
A pool has ten connections and each query takes 0.2 seconds. What is the ideal throughput ceiling?|Each connection handles five sequential queries per second. Ten handle about 50 per second if all stay busy and no other resource limits performance.
Should hotel details be repeated in every historical booking?|Store a reference for current hotel information. Preserve a booking-time snapshot for details that must stay historically accurate, such as the agreed price.
Can a signed token replace shared session storage?|Sometimes. Workers can verify a signature locally, but immediate revocation and permission changes need a separate mechanism or short token lifetimes.
How far behind is a replica applying 80 changes per second when 100 arrive each second?|Its backlog grows by 20 changes per second, or 1,200 changes in a minute. This measures changes, not time lag.
Why should a guide cache key include language?|Two visitors can request the same guide in different languages. Include the language or users could receive a cached response intended for someone else.
Why might a new image appear for some people but not others?|Different edges or browsers may hold copies with different ages. A versioned URL lets all clients explicitly request the new image.
How many workers handling four jobs per second are needed to drain a queue when 12 jobs arrive each second?|Three workers only match arrivals. Four create spare capacity for four waiting jobs each second.
Can two owners with different IDs share a shard?|Yes. With four shards, owners 42 and 46 both map to shard 2. The lookup must still filter by owner ID.
What is the success percentage if 17 of 10,000 eligible requests fail?|9,983 ÷ 10,000 × 100 = 99.83%. This misses a 99.9% target for that measurement window.
What is the minimum capacity for either region to survive the other failing at 800 reads per second?|Each region needs at least 800 reads per second at the target quality, plus room for bursts. Test shared dependencies too.
How long would a backlog of 150 jobs take to clear if the workers recover to 25 per minute?|With 20 arrivals per minute, spare capacity is five per minute. Clearing 150 takes 30 minutes.
How much time does a 10 MB payload need over a 40 megabit per second link?|10 MB equals 80 megabits. Divide by 40 megabits per second to get two seconds before other overhead.
How many calls per second result from 864,000 daily users making five calls each?|4,320,000 ÷ 86,400 = 50 calls per second on average. At a fourfold peak, expect 200 per second.
What if stored photos are retained for only 15 days while plans remain for 30 days?|Photos require 200 GB × 15 × 3 = 9,000 GB. Plans require 18 GB. The combined footprint is 9,018 GB before overhead.`.split('\n').map(s=>s.split('|'))
export function Question({i}){
const key='answer-v2-'+i,[v,V]=S(localStorage.getItem(key)||''),[q,a]=prompts[i]
return <section className="exercise"><h3>Try it yourself</h3><label>{q}<textarea value={v} onChange={e=>{V(e.target.value);localStorage.setItem(key,e.target.value)}} placeholder="Write your reasoning here. Saved on this device."/></label><details><summary>Compare with a worked answer<ChevronDown/></summary><p>{a}</p></details></section>}
