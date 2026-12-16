import {lessons} from './lessons'
const text=`Separating the database|6–9|When a report runs, even the home page slows down. Should both jobs still share a machine?
Web tier,Trip records,Report|Shared machine,Separate hosts|The web app and database share CPU and memory. A report starts scanning trip rows.|Move the database to its own machine. The web server reaches it over a private connection.|The scan competes with the app for processor time. Both user requests and reports slow down.|The scan now uses database resources. Pages that do not query it can keep working.|A crash of this machine stops both services.|A slow database still delays pages that need it. The network adds another possible failure.
Think of a single desk used for taking orders and preparing meals. Giving the cook a separate counter removes competition for space. It does not make the cook faster.
A tier groups responsibilities. The web tier handles incoming requests and business rules. The data tier owns persistent records. On a small application both can share a machine. Separate them when measurements show resource contention, or when you need to upgrade them independently.
When the app server opens a database connection, it sends a query and waits for rows. A connection pool keeps a limited number of connections ready for reuse. If every connection is busy, new requests wait even on an idle web server.
A report uses 7 of 8 CPU cores. The app wants 3, leaving a shortage of 2. A separate 4-core web machine gives the app room. The report still occupies 7 database cores.
Moving a database adds connection management and network latency. Start with one machine if it meets your needs. Split only when the benefit outweighs that overhead.
Does moving storage create a second copy?|No. There is still one database. Separation changes placement. Replication changes the number of copies.
What measurement would you check first?|Compare app CPU, database CPU, query duration and time waiting for a connection during and outside the report.
Alag machine se CPU ki competition kam hoti hai. Slow query phir bhi slow reh sakti hai.
SQL or NoSQL?|8|A trip has owners, bookings and day-by-day stops. Should we store one document or several linked tables?
Trip API,Data model,Read plan|Tables,Document|Create Trips, Members and Stops tables. Give each trip a unique ID.|Embed the stops in a trip document. Give the whole document one lookup key.|Store each stop with a trip ID that references its parent.|Read the document by ID to get the itinerary with its stops.|A join matches related rows to rebuild the itinerary.|A search across every trip by hotel may need an additional index.
A college keeps a student register and a course register. An enrolment sheet connects the two. A folder holding one student’s complete application is closer to a document.
A relational database uses tables. A primary key identifies a row. A foreign key references another row. A join combines related rows for a query. SQL is the language commonly used to query these tables.
NoSQL covers several distinct models. A key-value store retrieves a value by key. A document groups fields and nested values. A graph represents links explicitly. Decide by listing the reads, updates and rules that must hold even if two users edit together.
A member changes their display name. One user row can update every joined view. If copies of that name live in 200 documents, the app needs a plan for updating them or accepting old names.
A document works well for a bounded group usually read together. Tables suit many relationships and shared constraints. Transaction and query capabilities vary by product.
Does flexible structure remove validation?|No. The app or database still needs rules to reject impossible dates and missing IDs.
How would you prevent duplicate members?|In a relational model, make the pair of trip ID and user ID unique. Concurrent requests then cannot both create the same membership.
Pehle dekho data kaise read aur update hoga. Uske baad database choose karo.
Stateless application servers|20–22|Server A handles login. A moment later server B asks the same person to sign in again. What went missing?
Browser,Server B,Session store|Local session,Shared session|The browser sends a session identifier. Only A remembers the login.|The browser sends an opaque session identifier created at login.|B searches local memory and finds nothing. The user sees a login prompt.|B looks up the identifier in shared storage and checks expiry.|Routing every request to A hides the issue until A fails.|B finds the account and returns its trips. A can now restart without losing this session.
A theatre ticket is useful at any entrance if every attendant can check the same booking register.
A session connects separate requests to one signed-in user. A stateless application tier does not require a particular worker to remember earlier requests. The state still exists, often in a shared store or a verifiable token.
A load balancer can now pick any healthy worker. When traffic falls, you can remove a worker after it finishes its current requests. This is easier than moving each user’s local session to a replacement.
Imagine 1,000 sessions on A and none on B. Adding B cannot help existing users pinned to A. With shared sessions, either worker can validate the next request.
A shared store adds a lookup and becomes a dependency. Replicate it when the availability target demands it. Sticky routing can be a temporary option for older software.
Does stateless mean the app stores nothing?|It means the next request does not depend on private memory in the previous worker. The database still stores trips.
What if the session store is unreachable?|Avoid granting private access without verification. Show a temporary error and preserve unsent drafts where possible.
Login ki information kisi ek server par depend nahi karti. Isliye doosra server bhi request handle kar sakta hai.
Replication and read lag|12–14|You changed a trip from Goa to Pune. Refresh shows Goa again. Did your change disappear?
Trip API,Primary,Replica|Immediate read,After catch-up|The primary stores Pune at version 8 and acknowledges the edit.|The primary commits version 8 and records the change in its log.|The replica is still applying version 7. It can answer reads but has not seen Pune.|The replica applies the update in order and reaches version 8.|An immediate read from the replica returns Goa. The primary still holds Pune.|The replica can now return Pune. This example assumes no later edits.
A librarian updates the master register. Another desk works from a copy delivered every minute. Both desks are open, yet one has older information.
Replication maintains multiple copies of the same records. In a primary-replica design the primary accepts changes. Replicas replay them and can serve reads. Replication lag is the gap between a committed update and its visibility on a copy.
Asynchronous replication lets the primary respond before a replica catches up. For read-your-writes behaviour, route a user’s next read to the primary or wait until a replica has applied at least the version the user wrote.
At 900 reads and 100 writes per second, two replicas could each handle 450 reads. The primary still handles all 100 writes. Replication itself also consumes bandwidth and processing time.
Waiting for acknowledgements from other machines can reduce loss during a primary failure but can increase latency. Backups are still necessary because an accidental deletion can replicate too.
Will a third read replica fix a saturated write path?|Not by distributing ownership of writes. It may free the primary from some reads, but the primary still receives every change.
Could a successful response be followed by data loss?|Yes, if the only up-to-date machine fails permanently before an asynchronous copy receives the change.
Replica thodi der purana data dikha sakta hai. Iska matlab edit fail hona zaroori nahi hai.
Caching and invalidation|15–16|Ten thousand visitors open the same popular Goa guide. Why ask the database the same question ten thousand times?
Guide API,Cache,Database|Cold cache,Warm cache|The app looks up guide:goa. There is no usable entry.|The app asks for guide:goa while its stored copy is valid.|On a miss, the app reads the guide from durable storage.|On a hit, the app has the data already. Skip the database query.|The app stores a copy with a 60-second expiry and returns the guide.|The app returns the cached guide. An edit at the source might not appear immediately.
A student keeps a frequently used formula on a sticky note. If the textbook changes, the sticky note must be corrected or discarded.
A cache holds reusable copies. In cache-aside, application code checks the cache first, fetches from the source on a miss and fills the cache. Time to live, or TTL, limits how long the copy may be used before expiry. Eviction removes entries to make room.
On an edit, update the source of truth and invalidate the corresponding cache key. A concurrent reader can still refill the cache with an earlier value. Versioned keys or coordinated updates can help when freshness matters.
At 1,000 reads per second and a 90% hit rate, around 100 reads per second reach the database. If the cache stops working, the database may suddenly see ten times that traffic.
Caching helps repeated reads. Avoid relying on a cached seat count for final booking. The authoritative write must check availability again.
Why can simultaneous misses cause trouble?|Many callers may rebuild the same value at once. Let one request fetch the value while the others wait briefly for its result.
Does a longer TTL always help?|It can raise the hit rate but keep stale data longer. Choose a TTL based on how old a result can safely be.
Cache ek fast copy hai. Original data change hone par purani copy hataani pad sakti hai.
CDNs and the origin|17–19|A traveler in Delhi downloads a large photo hosted far away. How can the next visitor avoid repeating the whole journey?
Browser,Edge server,Origin|First visit,Nearby repeat|The browser requests a public image through a content delivery network.|Another nearby visitor requests the same image using the same cache key.|The nearby edge has no copy. It fetches the original over the longer route.|The edge finds a fresh local copy. The route to the origin is skipped.|The edge caches the response under its reuse rules and sends the bytes to the browser.|The browser receives the image from the edge. The original server sends no new image bytes.
A local bookshop orders a title from a central warehouse. Later buyers take copies from a nearby shelf.
A content delivery network, or CDN, runs servers near different groups of users. An edge is a server close to the viewer. The origin is the authoritative server for that resource. Cache settings decide which responses can be shared and for how long.
Give each new photo version a new URL, such as goa-v3.jpg. Old versions can remain cached while new pages reference the new URL. A purge removes an old copy before expiry when needed.
If 1,000 people request a 2 MB photo and 95% hit the edge, only 50 requests reach the origin. That is about 100 MB of origin traffic instead of 2,000 MB, ignoring headers.
Edges reduce long-distance transfers but introduce cache policy and delivery costs. Keep private itineraries out of a shared public cache unless authorization and cache isolation are explicitly designed.
Is an edge hit the same as a browser hit?|A browser hit reuses data on the device. An edge hit still crosses a network to a CDN server.
Why might two cities both see a first miss?|Different edge locations can maintain different copies. Warming one location need not populate every other one.
Photo paas ke edge se mil sakti hai. Har baar origin tak jaana zaroori nahi hai.
Queues and background work|25|Uploading a trip photo takes one second, but resizing it takes another twelve. Must the person wait for both?
Upload API,Job queue,Worker|Normal delivery,Worker crashes|Store the original photo, then enqueue a job containing its ID.|Enqueue job 81. The worker claims it for a limited time.|A worker reads the job and creates a thumbnail. The user can already see Processing.|The worker writes the thumbnail but crashes before confirming completion.|The worker acknowledges the job. The queue can retire it and the app shows Ready.|The claim expires. A replacement receives job 81 and reuses the same output key to avoid duplicate files.
A restaurant gives you a numbered receipt before the kitchen finishes cooking. Your order number lets you check the result later.
A queue buffers work between a producer that submits jobs and a consumer that processes them. An acknowledgement tells the broker that processing finished. A durable queue can retain accepted jobs through a restart under its configured guarantees.
The upload endpoint can return 202 Accepted with a status URL. That records acceptance, not completion. With at-least-once delivery, a job can be seen again, so use a stable job identifier and make repeated execution safe.
If 12 jobs arrive per second and two workers finish four each, backlog grows by four per second. After a minute that is 240 waiting jobs. Four workers finish 16 per second and can drain that backlog in one more minute while arrivals continue.
A queue absorbs short bursts and lets workers scale independently. It adds delayed results and retry handling. A user waiting for a permission decision needs that answer immediately.
When should the worker acknowledge?|After the output is durably recorded. Acknowledging first can silently lose work if the worker crashes.
What if a file can never be decoded?|Limit retries, record the failure and isolate the job for inspection so one bad item cannot consume unlimited worker time.
Queue mein job accept hona aur job complete hona do alag events hain.
Sharding and hot keys|28–30|One database can no longer hold every itinerary. Which machine should receive a new plan for user 42?
Trip API,Shard router,Storage|Four shards,Five shards|The app sends owner ID 42 as the routing key.|The owner is still 42, but a fifth machine has joined.|42 divided by 4 leaves remainder 2. Route to shard 2.|42 divided by 5 leaves remainder 2 again. Now compare owner 43 and owner 44.|Owner 43 goes to 3 and owner 44 to 0.|Owner 43 stays on 3, but owner 44 moves to 4. A changed formula needs a migration plan.
A library can divide books among buildings by subject. A reader knows where to look, but a popular subject may overload one building.
Horizontal partitioning separates rows. Sharding places those partitions on different machines. A shard key is the attribute the router uses to locate a record. Replication copies records. Sharding splits ownership. You can use both together.
With owner ID as the key, one person’s trips stay together. A query for every Goa trip across all owners may need to contact every shard. A secondary search index can answer that question at the cost of extra updates.
Four equal shards for eight million trips average two million rows each. If a travel agency sends half of all reads to a single owner ID, that shard can be busy despite an even row count.
Sharding increases capacity but complicates joins, moves and transactions. Before splitting, check query plans, indexes and whether a larger machine meets the need.
Why is changing the divisor risky?|A lookup may point to a new machine while the data is still on the old one. Copy and verify data before switching ownership.
Does equal storage imply equal workload?|No. One popular owner can generate more traffic than millions of inactive accounts.
Replication copies banata hai. Sharding alag records ko alag machines par baantti hai.`
const more=`Availability and reliability|10–14, 38|Every request received a response, but five travelers saw someone else’s trip. Is the service working?
Requests,Responses,Correct results|Fast but wrong,Correct but slow|Send 100 valid reads and start a timer for each.|Send 100 valid reads with a 300 ms target.|All 100 return within the deadline. Five return the wrong record.|All records are correct, but ten take longer than the limit.|Only 95 satisfy both conditions. A wrong record also needs immediate privacy investigation.|90 satisfy both conditions. Investigate slow operations rather than rewriting access rules.
A train can leave on time yet take you to the wrong destination. A timetable alone cannot measure a successful journey.
Availability asks whether the service can do useful work when needed. Reliability asks whether it continues to perform correctly over a period under stated conditions. Define a good event from the user’s perspective before choosing a metric.
A service level indicator is a measurement such as good reads divided by eligible reads. A service level objective is a target for that measurement over a time window. A service level agreement is a commitment that can specify consequences for missing it.
A 30-day month has 43,200 minutes. At 99.9% time-based availability the allowed downtime is 43,200 × 0.001 = 43.2 minutes. With a request-based target of 99.9% over 200,000 requests, the allowance is 200 bad requests.
Time-based and request-based percentages answer different questions. A short outage during peak traffic can harm more people than a longer outage at night.
Does HTTP 200 prove success?|No. Check ownership, correctness and the deadline as well as the status code.
How much downtime is allowed at 99.99% over 30 days?|43,200 × 0.0001 = 4.32 minutes, or 259.2 seconds. This assumes a time-based measure.
Sirf response aana kaafi nahi. Sahi user ko sahi result time par milna chahiye.
Fault tolerance and failover|10–14, 23–24|A regional outage takes down both application servers. Why did the extra machine fail to protect the service?
Users,Routing,Region B|Shared failure,Independent region|Both servers run in region A and depend on the same local network.|Region B has a healthy deployment and a replicated data store.|Region A loses connectivity. Both workers disappear from routing together.|Health checks flag region A. Routing starts sending clients to B.|No healthy destination is available. Two machines shared the same failure domain.|B handles reads. Confirm data freshness and exclusive write ownership before accepting changes.
Two keys on the same lost key ring fail together. A spare kept elsewhere protects against a different class of failure.
Redundancy means providing spare capacity or copies. Fault tolerance means continuing to meet a requirement despite a specified fault. A failure domain is a group of components that can stop working together. A single point of failure can stop an entire critical path on its own.
In active-passive service, a standby takes over when the primary becomes unhealthy. In active-active service, several locations already serve traffic. In either case, detection takes time. A failed health check can also reflect a network problem rather than a dead server.
Two regions each handle 600 reads per second. At 800 total, each normally serves 400. Losing one leaves 200 reads per second beyond the survivor’s capacity. Preserve itinerary access by temporarily disabling optional recommendations.
Geographic separation helps with local outages. It adds cost, data synchronization and routing delays. A standby without tested recovery procedures offers uncertain protection.
Why prevent the old primary from accepting writes?|If both sides independently accept conflicting edits, recovery needs reconciliation. Fencing prevents the old primary from committing changes after losing ownership.
Does a replica replace a backup?|No. Bad edits may propagate to every live replica. A recoverable historical copy offers a way back.
Do servers ek hi region mein hain toh region fail hone par dono band ho sakte hain.
Monitoring and maintainability|26–27|Travelers say photo uploads are stuck, but the app still accepts files. Where should you look?
Upload API,Queue,Workers|Healthy system,Slow worker|The API accepts 20 uploads each minute.|The API still accepts 20 uploads each minute.|Workers can handle 25. The queue stays near zero.|Workers now finish only five. The queue grows by 15 jobs per minute.|Completed thumbnails appear promptly. Track completion time as well as acceptance.|After ten minutes 150 jobs are waiting. Check the worker logs for recent failures.
A parcel tracking number follows one package. The warehouse’s daily count describes many packages. You need both to explain a late arrival.
Metrics summarize quantities over time. Logs record individual events. A trace links the operations behind one request. Maintainability is how easily a team can diagnose, change and safely operate the system.
Track request rate, errors, latency and saturation, meaning how close a resource is to its limit. For background jobs, watch the oldest pending job’s age. Include a job ID in logs so you can connect acceptance to completion without recording private trip contents.
A release changes image compression. Compare worker duration before and after the release. If only the new version is slow, roll it back and check whether completion rate exceeds arrivals long enough to drain the queue.
Automation makes tested deployments repeatable. A faulty automated rollout can spread quickly, so begin with a small share of traffic and define a rollback condition.
Can low CPU coexist with a large backlog?|Yes. Workers can spend most of their time waiting for a storage service. Examine dependency latency and worker concurrency.
Which metric best reflects a traveler waiting for a photo?|Time from accepted upload to visible thumbnail. API response time alone measures only the first part.
Upload accept ho raha hai lekin photo ready nahi ho rahi. Worker ki speed aur queue ki age check karo.
Latency, throughput and bandwidth|34–37|A new connection transfers twice as much data per second. Will every tiny itinerary request now finish twice as fast?
Browser,Network,Trip API|Small page,Large photo|Request a 20 KB page over a 10 MB per second link.|Request a 5 MB image on the same link.|Transfer takes 0.02 ÷ 10 seconds, or 2 ms.|Transfer takes 5 ÷ 10 seconds, or 500 ms.|Add 80 ms of fixed delay and 20 ms processing. Total ≈ 102 ms.|With the same fixed and processing costs, total ≈ 600 ms.
A wider road lets more cars through each minute. It does not shorten the distance between two cities.
Latency is elapsed time for a single operation. Throughput is completed work per unit of time. Bandwidth is the rate at which a link can carry bits. The actual useful transfer rate can be lower because of congestion and protocol overhead.
For one sequential operation, add fixed network delay, waiting, processing and transfer time. Independent calls that run in parallel contribute roughly the longest duration plus coordination overhead. A later call that needs an earlier result must wait.
A page requests weather in 120 ms and hotel details in 200 ms. Sequential calls need 320 ms. Running them together can approach 200 ms if neither competes for a constrained resource.
Batching reduces repeated round trips but may make an individual item wait for the rest of the batch. Measure the complete user action as well as server processing time.
How long does 8 MB take over 16 megabits per second?|Eight bits make a byte. The payload is 64 megabits. At the stated rate that is four seconds before other overhead.
What happens if the example link doubles in speed?|The small page drops from 102 to 101 ms. The photo drops from 600 to 350 ms. The fixed costs stay unchanged.
Bandwidth badhne se transfer fast hota hai. Server ki processing aur network ka fixed delay phir bhi rehta hai.
Estimating requests per second|39–40|A product manager expects 2.4 million daily travelers. How many requests should the API handle at lunchtime?
Daily users,Daily reads,Peak rate|Normal day,Holiday surge|2.4 million distinct people use the app today.|The same 2.4 million people use it today.|Each opens nine plans. That gives 21.6 million reads.|Each opens 18 plans. That gives 43.2 million reads.|Divide by 86,400 and multiply by a peak factor of four. Plan for 1,000 reads per second.|At six times average, the target is 3,000 reads per second.
A canteen serves most lunches in one hour. Its daily total divided by 24 cannot tell you how many counters to open at noon.
Daily active users count distinct people in a day. Requests per second count operations. Translate users to actions, actions to calls and calls to work at each tier. One page view may trigger several API calls.
Average rate equals daily operations divided by 86,400 seconds. Peak factor is the ratio of peak to average over defined windows. It is an assumption until measured. Estimate reads and writes separately because they use different resources.
At 1,000 peak reads per second and 180 reads per second per measured worker, 1,000 ÷ 180 = 5.56. Round up to six. Seven let one fail while six remain, assuming even routing and adequate storage.
A rough estimate reveals the size of the problem. Validate it with traffic traces and load tests before committing capacity. A cache hit may avoid a database read but still reach the web server.
If every view makes three calls, what changes?|Normal peak becomes 3,000 API calls per second if all three calls reach this tier together. Count only the calls each component actually sees.
Why not use monthly users divided by 30?|A returning person can be active on many days. Monthly distinct users alone cannot determine daily activity.
Users ko pehle actions mein badlo, phir actions ko requests mein. Daily average se peak alag hota hai.
Storage and capacity planning|35, 39–40|The app stores one small plan and several large photos. Which part should drive the storage budget?
Uploads,Daily volume,Stored copies|Plans only,With photos|100,000 plans arrive per day, each 2 KB.|100,000 plans arrive daily, each with two 1 MB photos.|100,000 × 2 KB gives 200 MB per day.|Photos add 200 GB each day. Plans add 0.2 GB.|Thirty days with three total copies require 18 GB.|200.2 GB × 30 × 3 gives 18,018 GB, or 18.018 TB.
Counting notebooks is not enough to size a shelf. You need their thickness, how long you keep them and how many copies you store.
Use decimal units consistently for this calculation. One KB means 1,000 bytes and one GB means one billion bytes. For binary units, one KiB is 1,024 bytes and one GiB is 1,024 cubed bytes.
Physical storage is approximately new objects per day × average bytes × retention days × total copies. Count the original in the copy factor. Then add indexes, metadata, growth allowance and independent backups separately.
For 18.018 TB of expected use, keeping 20% of provisioned space free means dividing by 0.8. Provision about 22.52 TB. Multiplying by 1.2 instead leaves only about 16.7% of total space free.
Compression may reduce bytes at a CPU cost. Already compressed images may shrink very little. A retention limit saves space only if an actual deletion process enforces it.
What change would halve the photo footprint?|Reduce the average image from 1 MB to 0.5 MB while keeping counts and retention constant. The plan records stay the same size.
How many bytes are in 2 MiB?|2 × 1,024 × 1,024 = 2,097,152 bytes. Decimal 2 MB is 2,000,000 bytes.
Plan ka text chhota hai. Photos ka size, copies aur retention milkar storage budget decide karte hain.`
for(const block of [text,more]){
let lines=block.split('\n')
while(lines.length){
let [head,flow,analogy,concept,depth,example,trade,q1,q2,hi]=lines.splice(0,10)
let [title,pages,intro]=head.split('|'),[nodes,opts,...paths]=flow.split('|')
let options=opts.split(','),qa=[q1.split('|'),q2.split('|'),['What changes between the two runs?',paths[4]+' '+paths[5]]]
lessons.push({title,short:title,pages,intro,demo:title,nodes:nodes.split(','),labels:['Start','Process','Result'],options,paths,analogy,concept,depth,example,trade,qa,hi,goal:'Explain the difference between the two scenarios and predict the outcome before running them.',try:'Play “'+options[0]+'”, then switch to “'+options[1]+'”. Predict the final step before revealing it.',notes:[concept.split('. ')[0]+'.',depth.split('. ')[0]+'.',example,trade.split('. ')[0]+'.'] } as any)
}}
export const chapterOf=i=>i<14?0:i<17?1:2
