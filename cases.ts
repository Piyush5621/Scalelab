export const book=['6–32','10–14, 23–26, 38','34–40','6–7','7, 178–185','17–19','9, 20–22','10–11','20–25','8','87–92','12–14, 28–30','244–263','15–16','15–19','51–70','87–95','90–101','71–86','87–109','87–118','25, 151–165','25, 166–177','151–165','23–24, 38','26','51–55','26','42–50','42–50','42–50','119–131','51–70','87–109','110–118','151–165','178–199','166–177','200–219','132–150','220–243','244–263','42–50','42–50','42–50','42–50','42–50','264']
export const challenges=`Which traffic estimate changes when trip photos are added?|Storage and delivery bandwidth grow with photo size. The number of itinerary saves could stay unchanged.
Two redundant servers use one power supply. What can still stop both?|A power failure. Place capacity across independent failure domains and test the routing change.
How would you estimate daily writes for 600,000 users who each edit twice?|1.2 million edits divided by 86,400 gives about 13.9 writes per second on average, assuming one write per edit.
A name resolves but a page never loads. What comes next?|Check connectivity to the address, the TLS handshake and the HTTP response separately. Name resolution alone verifies none of these.
Which channel fits itinerary collaboration with live edits in both directions?|A WebSocket supports messages from either side. Keep a versioned change log so a reconnect can recover missed edits.
Can a CDN share one private itinerary response with every visitor?|No. Use private caching rules or a carefully authorized cache key. Public assets are simpler candidates.
One of four 100-request workers fails at 350 requests per second. What happens?|The surviving workers finish 300 per second. Another 50 per second wait or fail unless demand falls or capacity grows.
One server can do twice as much work. How should it receive six similar requests?|With weighted round robin at 2 to 1, send four requests to the faster server and two to the slower one. Measure actual load for unequal jobs.
Should a two-person team split every feature into a separate service?|Start with a modular application unless scaling, release independence or isolation justify network and operational overhead.
How would you model many users joining many trips?|Use a membership table with foreign keys to trips and users. Enforce a unique pair and store each member’s role.
Which index helps list one owner’s trips newest first?|Consider a composite index on owner ID then creation time. Check the query plan and account for extra write cost.
Can a replica return an older itinerary after an edit?|Yes. Route the next read to the primary or wait for a replica to reach the edit version.
A 100 MB file changes in one 4 MB chunk. How much content must be uploaded?|With stable chunk boundaries and an existing manifest, only the 4 MB replacement plus metadata may be needed.
At 500 lookups per second with an 80% hit rate, how many reach storage?|About 100 per second, assuming a single read per miss and no background refresh.
What if 5,000 requests arrive just after a popular key expires?|Coalesce concurrent misses so one fetch replenishes the entry. Jitter expiries across different keys to avoid synchronized load.
Can a fixed 60-second window capped at 100 allow 200 requests in two seconds?|Yes. Send 100 just before a boundary and 100 just after it. A rolling window tracks recent activity more closely.
What should an isolated seat reservation service do if it cannot verify availability?|Reject or defer the reservation to avoid two confirmed owners of one seat. Read-only browsing can continue with a freshness warning.
With three replicas and two acknowledgements for writes, can a read of one miss an edit?|Yes. The third copy might lag. Two reads intersect the write set, but version comparison and concurrency rules still matter.
Nodes are at 10, 50 and 90. Which keys move when 70 joins?|Under clockwise ownership, keys greater than 50 and up to 70 move from 90 to 70. Other intervals stay put.
Can both sides of a 3–2 split elect a new leader in a five-member majority system?|Only the three-member side can obtain a majority. The smaller side must not commit changes independently.
Why reserve some ID bits for a worker number?|Independent workers can issue IDs in the same millisecond without sharing a counter. Worker IDs must be unique while active.
What prevents sending a receipt twice after a worker restarts?|Use a stable delivery key and a provider that deduplicates it. A local log alone leaves a gap if the provider succeeds just before a crash.
How can a search screen lag a successful write?|An event-driven read model may not have consumed the update yet. Show a pending state or wait for a known version.
Why store the event and business update together?|An outbox row committed in the same transaction avoids a saved booking with no event to publish. Consumers still handle duplicates.
What is the difference between losing ten minutes of data and needing ten minutes to restore?|The first concerns the recovery point. The second concerns the recovery time. Define and test both separately.
How would you tell whether a slow dependency affects only some users?|Compare latency distributions by route and region, then inspect traces for slow requests and identify the longest dependency spans.
A logged-in traveler changes a trip ID in the URL. What must the server check?|Check permission on the requested record for every read and write. A valid login alone is insufficient.
What should stop a canary rollout?|A meaningful regression in errors, correctness or latency compared with the stable version under similar traffic. Define the rollback rule beforehand.
How could a test simulate unavailable storage?|Inject a repository implementation that reports failure and assert the service never returns a false success.
Which pattern lets a planner switch between shortest and cheapest route algorithms?|Strategy. Each implementation satisfies the same route interface. The caller selects the policy.
How would you stop two vehicles claiming the same spot?|Put the free-to-occupied transition behind a single atomic operation. Test concurrent attempts and confirm only one succeeds.
How many seven-character codes can 62 symbols represent?|62 to the seventh power gives 3,521,614,606,208 possible strings. Random generation still needs collision handling.
Where should a limiter sit if several API servers share one quota?|Use a shared atomic counter at the gateway or coordinate quota allocations. Separate full quotas on each server multiply the allowance.
How would you repair mismatched replicas without copying every value?|Compare hashes of key ranges in a Merkle tree, descend only through differing branches, then reconcile the affected versions.
A worker uses 12 sequence bits per millisecond. What if 4,097 requests arrive?|There are 4,096 sequence values. Wait for a safe new time unit or distribute work. Never wrap and repeat an ID in the same time unit.
How should a notification system react to a permanent invalid-address error?|Stop retrying that address, record the failure and request an update. Retry temporary provider failures with a bounded delay.
How does a phone catch up after an hour offline?|Store ordered messages and a per-device checkpoint. Fetch after the last acknowledged sequence and deduplicate repeated IDs.
Why avoid precomputing every celebrity post for every follower?|One post can cause millions of writes. Merge high-fan-out posts during reads while precomputing smaller accounts.
How can the top five suggestions appear without scanning all matching words?|Precompute ranked suggestions at frequently used prefix nodes. Refresh them periodically or when popularity shifts.
How do you avoid repeatedly scheduling the same page?|Normalize URLs, use an atomic visited check and compare content fingerprints for different URLs leading to identical content.
Why generate several video resolutions before playback?|Segmented versions let a player switch bitrates as available bandwidth changes. The cost is extra encoding time and storage.
Two laptops upload changes from the same file version. How do you avoid silent loss?|Compare a base revision during commit. Preserve a conflicting version or merge compatible edits before replacing the manifest.
How can a ride search avoid missing a closer driver across a cell boundary?|Query adjacent cells and rank candidates by actual estimated pickup time. Reserve the chosen driver atomically.
What if payment succeeds after the stock hold expires?|Recheck inventory before confirming. If stock cannot be reserved again, void or refund the payment and notify the buyer.
A bank times out after accepting a charge. Should the client create another charge?|Check the existing payment intent and provider records. Retry with the same supported idempotency key to avoid duplicate charges.
A ticket hold expires as payment finishes. Who gets the seat?|Commit conditionally against the active hold and version. If another buyer owns the seat, reconcile the late payment without double booking.
What would you ask before drawing a news feed?|Clarify ranking, audience, post formats, reads versus writes, celebrity traffic and freshness expectations. Each changes the architecture.
How do you evaluate a design after drawing it?|Trace one read and one write. Remove the busiest component and recalculate capacity, then explain the cost of your mitigation.`.split('\n').map(x=>x.split('|'))
