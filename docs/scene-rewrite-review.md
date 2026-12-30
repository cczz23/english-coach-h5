# Scene rewrite review

Before/after comparison for the 2026-12-30 rewrite of repetitive example scenes. This change is **not live**. Nothing has been merged or deployed.

Chris asked on 2026-12-30 to rewrite the existing repetitive operations-story examples, not only future batches. The 32 encounter-word original sentences are unchanged. `w494` still around had no original sentence; only its operations-story examples were rewritten.

## Counts

- Cards touched: **166**
- Stage A sentences changed: **84**
- Stage B sentences changed: **387**
- Total sentences changed: **471**
- Card count remains **440**

New scene mix among rewritten sentences:

- customer renewal: 101
- hiring and organization: 95
- negotiation: 72
- investment discussion: 71
- product and technical reviews: 70
- interviews and expert conversations: 43
- everyday life: 19

## Remaining mentions

These tokens can still appear in natural one-off scenes. None of the remaining sentences belong to the looping operations story.

- night shift: **2**
  - `w243` B4: Night-shift response times [[deteriorated]] after they outsourced the desk.
  - `w291` B1: A [[sticky]] workflow is one the night shift complains about when it goes down.
- handoff: **0**
- second office: **3**
  - `w008` B5: The board asked whether the [[burn rate]] still falls if we open a second office.
  - `w283` B3: Cutting the second office is part of their [[path to profitability]], and it is specific.
  - `w288` B3: Hiring one seller is [[incremental]]; opening a second office is a different decision.
- checklist: **0**
- June: **3**
  - `w051` B4: The offer is [[contingent on]] a background check and a June start.
  - `w307` B1: Exclusivity through June [[preclude]]s a conversation with the other bidder.
  - `w328` B4: The [[working assumption]] on close is June; slip it and the cash math changes.

- June launch story remaining: **0** (the three remaining June lines are a job start, a contract month, and an investing close assumption)

## Changed sentences

| Card | Term | Slot | Old sentence | New sentence | New scene |
| --- | --- | --- | --- | --- | --- |
| w363 | warranted | B4 | Pausing the rollout is [[warranted]] until someone owns the handoff. | Pausing the follow-on is [[warranted]] until the founder answers the customer calls. | investment discussion |
| w364 | unwarranted | B3 | Calling the pilot a failure is [[unwarranted]] when three sites have not reported. | Calling the trial a failure is [[unwarranted]] when two reference customers have not replied. | customer renewal |
| w365 | overstated | B3 | A polished demo can [[overstate]] what the operator still does by hand. | A polished demo can [[overstate]] how much of the workflow a nurse still does by hand. | interviews and expert conversations |
| w367 | premature | B1 | Announcing a date is [[premature]] until the second site confirms. | Naming a close date is [[premature]] until the lead investor confirms. | investment discussion |
| w367 | premature | B5 | It is [[premature]] to retire the old checklist while the new one still drops requests. | It is [[premature]] to throw out the winter coats after one warm afternoon. | everyday life |
| w374 | far-fetched | B3 | I cut the [[far-fetched]] picture of every office adopting this by June. | I cut the [[far-fetched]] picture of every hospital adopting this by year-end. | investment discussion |
| w376 | muted | B2 | Keep the praise [[muted]] until the night shift has tried it. | Keep the praise [[muted]] until she has actually tried the new route to school. | everyday life |
| w381 | reluctant | B2 | A [[reluctant]] yes from the operator is a warning, not a go-ahead. | A [[reluctant]] yes from the plant manager is a warning, not a go-ahead. | interviews and expert conversations |
| w390 | outweigh | B2 | One unhappy office does not [[outweigh]] the same pattern at six sites. | One unhappy clinic does not [[outweigh]] the same pattern at six hospitals. | interviews and expert conversations |
| w393 | surface | B5 | The questions [[surfaced]] a split between the two offices. | The questions [[surfaced]] a split between the two founders. | hiring and organization |
| w399 | friction | B1 | Most of the [[friction]] sits in the handoff, not in the work itself. | Most of the [[friction]] sits in the approval step, not in the work itself. | product and technical reviews |
| w400 | inertia | A | [[Inertia]] is why the old checklist is still in use. | [[Inertia]] is why the spare key is still in the old drawer. | everyday life |
| w404 | impasse | B5 | The two offices hit an [[impasse]] and stopped answering. | The two founders hit an [[impasse]] and stopped answering. | negotiation |
| w406 | blind spot | B2 | The [[blind spot]] was the night shift, which never came up in interviews. | The [[blind spot]] was after-sales service, which never came up in the expert calls. | interviews and expert conversations |
| w407 | red herring | B4 | Which tool we buy is a [[red herring]] if the handoff stays broken. | Which vendor we pick is a [[red herring]] if nobody owns the renewal. | customer renewal |
| w410 | cursory | B5 | [[Cursory]] notes from the visit are not enough to judge the handoff. | [[Cursory]] notes from the visit are not enough to judge the security review. | product and technical reviews |
| w412 | corollary | B1 | The [[corollary]] is uncomfortable: the old checklist has to go. | The [[corollary]] is uncomfortable: the old approval path has to go. | hiring and organization |
| w413 | this brings us to | B1 | [[This brings us to]] how support will cover the night shift. | [[This brings us to]] the price we still have not settled. | negotiation |
| w415 | the short answer is | B4 | [[The short answer is]] I'd wait until the second office is live. | [[The short answer is]] I'd wait until the reference customer renews. | customer renewal |
| w415 | the short answer is | B5 | [[The short answer is]] no. The training takes two weeks, and I can walk through why. | [[The short answer is]] no. The dentist needs two weeks, and I can walk through why. | everyday life |
| w419 | what I'm trying to get at is | A | [[What I'm trying to get at is]] we should wait for the second site. | [[What I'm trying to get at is]] we should wait for the second reference call. | investment discussion |
| w420 | to put it simply | B1 | [[To put it simply]], three teams are doing the same handoff. | [[To put it simply]], three teams are chasing the same approval. | hiring and organization |
| w420 | to put it simply | B2 | [[To put it simply]], we're not ready to promise June. | [[To put it simply]], we're not ready to name a close date. | negotiation |
| w420 | to put it simply | B3 | [[To put it simply]], your staff keeps the checklist, and we run the setup. | [[To put it simply]], your team keeps the current workflow, and we run the setup. | product and technical reviews |
| w421 | the upshot is | B2 | [[The upshot is]] I would not hire until the second office is steady. | [[The upshot is]] I would not sign until the first two accounts are steady. | customer renewal |
| w421 | the upshot is | B4 | [[The upshot is]] we fix the handoff first and leave the naming alone. | [[The upshot is]] we fix the permission model first and leave the naming alone. | product and technical reviews |
| w422 | that said | B1 | The demo landed well. [[That said]], I wouldn't promise the extra sites yet. | The demo landed well. [[That said]], I wouldn't promise the extra clinics yet. | negotiation |
| w423 | unless I'm missing something | B2 | [[Unless I'm missing something]], nobody has signed off on the June date. | [[Unless I'm missing something]], nobody has signed off on the close date. | investment discussion |
| w423 | unless I'm missing something | B3 | [[Unless I'm missing something]], your operators never got the new login. | [[Unless I'm missing something]], your analysts never got the new login. | product and technical reviews |
| w423 | unless I'm missing something | B4 | [[Unless I'm missing something]], that chart leaves out the night shift. | [[Unless I'm missing something]], that chart leaves out the after-sales cost. | investment discussion |
| w425 | let me rephrase that | B3 | [[Let me rephrase that]]. You keep the checklist. We run the first month. | [[Let me rephrase that]]. You keep the current process. We run the first month. | negotiation |
| w425 | let me rephrase that | B5 | [[Let me rephrase that]] without the extra words: the handoff is still breaking. | [[Let me rephrase that]] without the extra words: the approval path is still breaking. | product and technical reviews |
| w427 | relentless | B5 | Tickets came in a [[relentless]] stream while nobody covered the night shift. | Questions came in a [[relentless]] stream after the founder skipped the customer call. | investment discussion |
| w429 | dogged | B5 | He stayed [[dogged]] about the handoff until someone owned it. | He stayed [[dogged]] about the missing expert note until someone produced it. | interviews and expert conversations |
| w430 | tenacious | B3 | [[Tenacious]] operators will not drop a tool after one bad week. | [[Tenacious]] buyers will not drop a vendor after one bad week. | customer renewal |
| w430 | tenacious | B5 | His [[tenacious]] hold on the old checklist is why the pilot stalls. | His [[tenacious]] hold on the old spreadsheet is why the trial stalls. | product and technical reviews |
| w431 | sustained | B3 | [[Sustained]] pressure on June is wearing the builders down. | [[Sustained]] pressure on price is wearing the founders down. | negotiation |
| w431 | sustained | B5 | Follow-through has to be [[sustained]], or the new checklist fades. | Follow-through has to be [[sustained]], or the new hiring bar fades. | hiring and organization |
| w432 | cadence | A | Let's put a weekly [[cadence]] on this rollout. | Let's put a weekly [[cadence]] on these founder calls. | investment discussion |
| w432 | cadence | B2 | A monthly [[cadence]] is too slow while the pilot is live. | A monthly [[cadence]] is too slow while the security review is live. | product and technical reviews |
| w433 | breakneck | A | A [[breakneck]] pace is how the handoff gets missed. | A [[breakneck]] pace is how the expert calls get missed. | interviews and expert conversations |
| w433 | breakneck | B1 | [[Breakneck]] hiring filled desks and skipped the training. | [[Breakneck]] packing filled the car and skipped the grocery list. | everyday life |
| w433 | breakneck | B2 | The launch ran at a [[breakneck]] pace, and support read the notes live. | The review ran at a [[breakneck]] pace, and counsel read the notes live. | product and technical reviews |
| w433 | breakneck | B5 | [[Breakneck]] is not praise when the second office is already late. | [[Breakneck]] is not praise when the renewal conversation is already late. | customer renewal |
| w434 | mounting | A | There is [[mounting]] worry about the June date. | There is [[mounting]] worry about the valuation. | investment discussion |
| w434 | mounting | B1 | [[Mounting]] complaints from the pilot sites need a named owner. | [[Mounting]] complaints from the reference customers need a named owner. | customer renewal |
| w434 | mounting | B2 | The evidence is [[mounting]] that the handoff, not the tool, is failing. | The evidence is [[mounting]] that the pricing, not the product, is failing. | negotiation |
| w434 | mounting | B3 | [[Mounting]] fatigue is why Friday's review keeps running long. | [[Mounting]] fatigue is why the partner meeting keeps running long. | hiring and organization |
| w435 | piecemeal | A | A [[piecemeal]] rollout will confuse the operators. | A [[piecemeal]] rollout of the new process will confuse the hiring managers. | hiring and organization |
| w435 | piecemeal | B3 | [[Piecemeal]] training left two offices on the old screen. | [[Piecemeal]] onboarding left two teams on the old approval path. | hiring and organization |
| w436 | front-load | B1 | [[Front-load]] the hard conversations so launch week stays quiet. | [[Front-load]] the hard conversations so the partner meeting stays quiet. | investment discussion |
| w436 | front-load | B2 | We [[front-loaded]] the training, and the go-live still moved. | We [[front-loaded]] the reference calls, and the close still moved. | investment discussion |
| w437 | outpace | A | Requests may [[outpace]] what support can cover. | Requests may [[outpace]] what this team can answer this week. | hiring and organization |
| w438 | slip | A | The launch date has [[slipped]] by two weeks. | The term-sheet date has [[slipped]] by two weeks. | negotiation |
| w438 | slip | B1 | Thursday [[slipped]] because the second office is not ready. | The IC meeting [[slipped]] because the expert calls are not done. | investment discussion |
| w439 | stagger | A | [[Stagger]] the go-lives so support is not in two cities at once. | [[Stagger]] the customer visits so the same two people are not in two cities at once. | customer renewal |
| w439 | stagger | B1 | We should [[stagger]] the office launches by two weeks. | We should [[stagger]] the offer letters by a week. | hiring and organization |
| w439 | stagger | B2 | A [[staggered]] training plan kept the night shift covered. | A [[staggered]] interview plan kept every panel covered. | hiring and organization |
| w439 | stagger | B5 | One start date looks tidy, but thin support means we [[stagger]] onboarding. | One start date looks tidy, but a thin team means we [[stagger]] onboarding. | hiring and organization |
| w440 | overshoot | B5 | That [[overshoot]] came from treating a pilot like a full launch. | That [[overshoot]] came from treating a trial like a signed renewal. | customer renewal |
| w441 | taper off | A | Questions should [[taper off]] once the first office is stable. | Questions should [[taper off]] once the first expert call is done. | interviews and expert conversations |
| w441 | taper off | B1 | Complaints [[tapered off]] after the handoff had a name on it. | Complaints [[tapered off]] after the renewal had a name on it. | customer renewal |
| w441 | taper off | B5 | If usage [[tapers off]], ask whether the tool failed or the training did. | If the evening walks [[taper off]], ask whether the route failed or the weather did. | everyday life |
| w443 | unabated | A | Demand for the pilot remained [[unabated]]. | Demand from the first hospital remained [[unabated]]. | customer renewal |
| w443 | unabated | B4 | Questions arrived [[unabated]] from both offices. | Questions arrived [[unabated]] from both founders. | investment discussion |
| w444 | untenable | A | Promising June is [[untenable]] without a second trainer. | Promising a term sheet this month is [[untenable]] without the missing expert call. | investment discussion |
| w444 | untenable | B4 | The draft defense is [[untenable]]. It ignores the night shift. | The draft defense is [[untenable]]. It ignores the security review. | product and technical reviews |
| w445 | defensible | B1 | A [[defensible]] date is one support can actually cover. | A [[defensible]] date is one legal can actually review. | negotiation |
| w447 | disproportionate | B5 | The worry is not [[disproportionate]]. Three sites reported the same gap. | The worry is not [[disproportionate]]. Three customers reported the same gap. | customer renewal |
| w448 | reductive | B5 | I cut the [[reductive]] opening and started with the handoff. | I cut the [[reductive]] opening and started with the missing reference. | investment discussion |
| w449 | orthogonal | B5 | Training and the contract language are [[orthogonal]]. Settle them apart. | The hiring plan and the contract language are [[orthogonal]]. Settle them apart. | hiring and organization |
| w450 | even-handed | A | Be [[even-handed]] when you describe both offices. | Be [[even-handed]] when you describe both founders. | investment discussion |
| w450 | even-handed | B3 | Stay [[even-handed]] about credit. Two teams fixed the handoff. | Stay [[even-handed]] about credit. Two teams fixed the renewal. | customer renewal |
| w451 | misplaced | B3 | A [[misplaced]] priority put the rename ahead of training. | A [[misplaced]] priority put the rename ahead of the customer calls. | product and technical reviews |
| w453 | conflate | B2 | [[Conflating]] interest and a commitment is how June got promised. | [[Conflating]] interest and a commitment is how the term sheet got promised. | investment discussion |
| w453 | conflate | B4 | If we [[conflate]] the offices, the pilot story becomes useless. | If we [[conflate]] the two accounts, the renewal story becomes useless. | customer renewal |
| w454 | stem from | A | The delay [[stems from]] the handoff, not the tool. | The delay [[stems from]] the security review, not the product. | product and technical reviews |
| w454 | stem from | B4 | Do not claim it [[stems from]] culture when the checklist is the cause. | Do not claim it [[stems from]] culture when the approval path is the cause. | hiring and organization |
| w454 | stem from | B5 | The objection [[stems from]] the office we still have not visited. | The objection [[stems from]] the plant we still have not visited. | interviews and expert conversations |
| w455 | crowd out | B1 | A logo debate will [[crowd out]] the training plan. | A logo debate will [[crowd out]] the reference-call plan. | investment discussion |
| w456 | amplify | B1 | The outage [[amplified]] a handoff problem we already knew about. | The outage [[amplified]] a renewal risk we already knew about. | customer renewal |
| w456 | amplify | B2 | Do not [[amplify]] one complaint into a story about the whole pilot. | Do not [[amplify]] one complaint into a story about the whole trial. | product and technical reviews |
| w457 | dampen | B1 | Early noise [[dampened]] interest before the pilot had a fair chance. | Early noise [[dampened]] interest before the trial had a fair chance. | investment discussion |
| w457 | dampen | B2 | [[Dampen]] the June expectation in this meeting. | [[Dampen]] the term-sheet expectation in this meeting. | negotiation |
| w458 | bear out | B1 | The logs [[bear out]] what the operators described. | The notes [[bear out]] what the plant manager described. | interviews and expert conversations |
| w458 | bear out | B2 | If the site visits [[bear out]] the memo, we should pause. | If the customer visits [[bear out]] the memo, we should pause. | customer renewal |
| w458 | bear out | B4 | The second office [[bore out]] the same handoff gap. | The second reference call [[bore out]] the same pricing gap. | investment discussion |
| w459 | downplay | B2 | He [[downplayed]] the role, and nobody noticed who fixed the handoff. | He [[downplayed]] the role, and nobody noticed who saved the renewal. | customer renewal |
| w459 | downplay | B3 | [[Downplaying]] the risk will not make June safer. | [[Downplaying]] the risk will not make the term sheet safer. | investment discussion |
| w460 | gloss over | B2 | We [[glossed over]] the training gap because the demo went well. | We [[glossed over]] the security gap because the demo went well. | product and technical reviews |
| w460 | gloss over | B3 | [[Glossing over]] the second office is how the date stayed fictional. | [[Glossing over]] the missing expert call is how the date stayed fictional. | interviews and expert conversations |
| w463 | overcorrect | B4 | If we [[overcorrect]], operators will route around the new rule. | If we [[overcorrect]], buyers will route around the new rule. | customer renewal |
| w464 | calibrate | B4 | A pilot is where we [[calibrate]], not where we promise every office. | A trial is where we [[calibrate]], not where we promise every hospital. | product and technical reviews |
| w464 | calibrate | B5 | I [[calibrated]] the recommendation after the second site disagreed. | I [[calibrated]] the recommendation after the second expert disagreed. | interviews and expert conversations |
| w465 | inconclusive | B1 | An [[inconclusive]] pilot is not a no, and it is not a yes. | An [[inconclusive]] expert call is not a no, and it is not a yes. | interviews and expert conversations |
| w465 | inconclusive | B2 | The numbers stay [[inconclusive]] until the night shift reports. | The numbers stay [[inconclusive]] until the mechanic actually looks at the car. | everyday life |
| w466 | fallout | A | The [[fallout]] was a week of confused operators. | The [[fallout]] was a week of confused hiring managers. | hiring and organization |
| w466 | fallout | B1 | Plan for the [[fallout]] if the date moves, not only for the launch. | Plan for the [[fallout]] if the date moves, not only for the announcement. | negotiation |
| w466 | fallout | B2 | The [[fallout]] landed on support, not on the people who promised June. | The [[fallout]] landed on the account team, not on the people who promised the close. | customer renewal |
| w466 | fallout | B4 | The real [[fallout]] was trust, more than a missed Thursday. | The real [[fallout]] was trust, more than a missed IC meeting. | investment discussion |
| w467 | backlash | A | A surprise change will draw [[backlash]] from the operators. | A surprise change will draw [[backlash]] from the buyers. | customer renewal |
| w467 | backlash | B3 | Customer [[backlash]] started when the old screen vanished overnight. | Customer [[backlash]] started when the old report vanished overnight. | product and technical reviews |
| w468 | disingenuous | B1 | A [[disingenuous]] recap praised the pilot and hid the move. | A [[disingenuous]] recap praised the trial and hid the price move. | negotiation |
| w469 | intractable | B2 | The handoff looks [[intractable]] only because nobody owns the step. | The approval path looks [[intractable]] only because nobody owns the step. | hiring and organization |
| w469 | intractable | B5 | What felt [[intractable]] in March moved once we split the rollout. | What felt [[intractable]] in March moved once we split the hiring plan. | hiring and organization |
| w470 | let's not get ahead of ourselves | A | [[Let's not get ahead of ourselves]]. The second site has not reported. | [[Let's not get ahead of ourselves]]. The second expert has not replied. | interviews and expert conversations |
| w470 | let's not get ahead of ourselves | B1 | [[Let's not get ahead of ourselves]] on a company-wide launch. | [[Let's not get ahead of ourselves]] on a company-wide hire. | hiring and organization |
| w470 | let's not get ahead of ourselves | B4 | [[Let's not get ahead of ourselves]]. One strong office is not a pattern. | [[Let's not get ahead of ourselves]]. One strong renewal is not a pattern. | customer renewal |
| w471 | that doesn't necessarily follow | B1 | The demo went well. [[That doesn't necessarily follow]]. It is not a reason to promise June. | The demo went well. [[That doesn't necessarily follow]]. It is not a reason to promise a term sheet. | investment discussion |
| w471 | that doesn't necessarily follow | B3 | Support can cover two cities. [[That doesn't necessarily follow]]. The other offices are a different story. | We can cover two interviews. [[That doesn't necessarily follow]]. The later panels are a different story. | hiring and organization |
| w471 | that doesn't necessarily follow | B4 | One site succeeded. [[That doesn't necessarily follow]]. The next site might not. | One hospital stayed. [[That doesn't necessarily follow]]. The next account might not. | customer renewal |
| w472 | I wouldn't go that far | A | The concern is fair. [[I wouldn't go that far]] and call the pilot a failure. | The concern is fair. [[I wouldn't go that far]] and call the trial a failure. | product and technical reviews |
| w472 | I wouldn't go that far | B2 | There is a real gap. [[I wouldn't go that far]] and blame the operators. | There is a real gap. [[I wouldn't go that far]] and blame the buyers. | customer renewal |
| w472 | I wouldn't go that far | B3 | Interest looks solid. [[I wouldn't go that far]] and hire ahead of a second office. | Interest looks solid. [[I wouldn't go that far]] and hire ahead of a second expert call. | interviews and expert conversations |
| w472 | I wouldn't go that far | B5 | I share the worry. [[I wouldn't go that far]] on pausing every site. | I share the worry. [[I wouldn't go that far]] on pausing every account. | customer renewal |
| w473 | that cuts both ways | B1 | [[That cuts both ways]]. A tight date forces focus and also skips training. | [[That cuts both ways]]. A tight date forces focus and also skips the expert calls. | interviews and expert conversations |
| w474 | what would change my mind is | A | [[What would change my mind is]] a second office with the same result. | [[What would change my mind is]] a second hospital with the same result. | customer renewal |
| w474 | what would change my mind is | B1 | [[What would change my mind is]] a named owner and a date support will accept. | [[What would change my mind is]] a named owner and a date counsel will accept. | negotiation |
| w474 | what would change my mind is | B2 | [[What would change my mind is]] logs showing the handoff is actually fixed. | [[What would change my mind is]] notes showing the permission gap is actually fixed. | product and technical reviews |
| w474 | what would change my mind is | B4 | [[What would change my mind is]] proof the night shift finished training. | [[What would change my mind is]] proof the new manager finished the first month. | hiring and organization |
| w475 | in hindsight | B1 | [[In hindsight]], the pilot needed an owner before any launch announcement. | [[In hindsight]], the trial needed an owner before any announcement. | product and technical reviews |
| w475 | in hindsight | B3 | The call looked reasonable then. [[In hindsight]], we ignored the night shift. | The call looked reasonable then. [[In hindsight]], we ignored the renewal risk. | customer renewal |
| w475 | in hindsight | B4 | [[In hindsight]], splitting the offices would have saved Thursday. | [[In hindsight]], splitting the interviews would have saved the IC meeting. | hiring and organization |
| w476 | hold off | A | [[Hold off]] on the announcement until the second site is live. | [[Hold off]] on the announcement until the second expert call is done. | interviews and expert conversations |
| w476 | hold off | B1 | [[Hold off]] on hiring until we know which office is real. | [[Hold off]] on hiring until we know which account is real. | hiring and organization |
| w476 | hold off | B3 | [[Hold off]] on the training invite. The screens are still changing. | [[Hold off]] on the interview invite. The role is still changing. | hiring and organization |
| w476 | hold off | B4 | Let's [[hold off]] on promising June while we are still in this room. | Let's [[hold off]] on promising a term sheet while we are still in this room. | negotiation |
| w477 | for everyone's benefit | B1 | [[For everyone's benefit]], the pilot is still waiting on legal. | [[For everyone's benefit]], the term sheet is still waiting on legal. | negotiation |
| w477 | for everyone's benefit | B3 | [[For everyone's benefit]], we are not announcing June in this room. | [[For everyone's benefit]], we are not naming a term-sheet date in this room. | investment discussion |
| w478 | on reflection | A | [[On reflection]], we should have waited for the second site. | [[On reflection]], we should have waited for the second expert call. | interviews and expert conversations |
| w478 | on reflection | B3 | The date looked safe on Monday. [[On reflection]], we ignored the training load. | The date looked safe on Monday. [[On reflection]], we ignored the permission model. | product and technical reviews |
| w479 | as we've been saying all along | B1 | [[As we've been saying all along]], support cannot cover two launches in one week. | [[As we've been saying all along]], this team cannot cover two IC meetings in one week. | investment discussion |
| w479 | as we've been saying all along | B2 | The delay is a handoff problem. [[As we've been saying all along]], the tool was never the issue. | The delay is a permissions problem. [[As we've been saying all along]], the product idea was never the issue. | product and technical reviews |
| w479 | as we've been saying all along | B3 | [[As we've been saying all along]], we need a named owner before Friday. | [[As we've been saying all along]], we need a named owner before the IC meeting. | hiring and organization |
| w479 | as we've been saying all along | B4 | They asked for a new plan. [[As we've been saying all along]], the old one still holds if staffing is real. | They asked for a new plan. [[As we've been saying all along]], the old one still holds if the expert calls are real. | interviews and expert conversations |
| w480 | to your point | A | [[To your point]], the second office has not started training. | [[To your point]], the second expert has not replied. | interviews and expert conversations |
| w480 | to your point | B2 | [[To your point]], I would not promise June in this room. | [[To your point]], I would not promise a term sheet in this room. | negotiation |
| w480 | to your point | B3 | The date is the worry. [[To your point]], the night shift is the actual gap. | The date is the worry. [[To your point]], the permission model is the actual gap. | product and technical reviews |
| w480 | to your point | B4 | [[To your point]] about staffing, we still have no named owner. | [[To your point]] about hiring, we still have no named owner. | hiring and organization |
| w480 | to your point | B5 | [[To your point]], a quieter launch would keep support from drowning. | [[To your point]], a smaller first order would keep the account team from drowning. | customer renewal |
| w481 | building on that | B1 | [[Building on that]], the second site needs the same checklist. | [[Building on that]], the second hospital needs the same security answers. | customer renewal |
| w481 | building on that | B2 | The handoff is the gap. [[Building on that]], I would pause the announcement. | The missing expert call is the gap. [[Building on that]], I would pause the announcement. | interviews and expert conversations |
| w481 | building on that | B3 | [[Building on that]] concern, let's ask support what Thursday actually looks like. | [[Building on that]] concern, let's ask counsel what the signing week actually looks like. | negotiation |
| w481 | building on that | B4 | [[Building on that]], training has to finish before we add another office. | [[Building on that]], onboarding has to finish before we add another hire. | hiring and organization |
| w481 | building on that | B5 | She flagged the night shift. [[Building on that]], I want a coverage plan, not a slogan. | She flagged the after-sales cost. [[Building on that]], I want a service plan, not a slogan. | product and technical reviews |
| w482 | stepping back | A | [[Stepping back]], the real issue is who owns the handoff. | [[Stepping back]], the real issue is who owns the permission model. | product and technical reviews |
| w482 | stepping back | B1 | [[Stepping back]], we are arguing about a screen while the date is slipping. | [[Stepping back]], we are arguing about a slide while the term sheet is slipping. | investment discussion |
| w482 | stepping back | B2 | [[Stepping back]], two launches in one week is more than support can cover. | [[Stepping back]], two IC meetings in one week is more than this team can cover. | hiring and organization |
| w482 | stepping back | B4 | [[Stepping back]] from the demo, the client still cannot finish the old task. | [[Stepping back]] from the demo, the buyer still cannot finish the old task. | product and technical reviews |
| w483 | just to level-set | A | [[Just to level-set]], the second site is not live yet. | [[Just to level-set]], the second expert call is not done yet. | interviews and expert conversations |
| w483 | just to level-set | B4 | [[Just to level-set]], June is a hope, not a date support has accepted. | [[Just to level-set]], a signing this month is a hope, not a date counsel has accepted. | negotiation |
| w483 | just to level-set | B5 | [[Just to level-set]], the pilot covers one office, not the whole company. | [[Just to level-set]], the trial covers one hospital, not the whole chain. | customer renewal |
| w484 | where we landed | A | Let me recap [[where we landed]] on the June date. | Let me recap [[where we landed]] on the term sheet. | investment discussion |
| w484 | where we landed | B3 | The debate was long. [[Where we landed]] is that support owns the night shift. | The debate was long. [[Where we landed]] is that the account team owns the renewal. | customer renewal |
| w485 | point taken | A | [[Point taken]]. I will not promise June in this room. | [[Point taken]]. I will not promise a term sheet in this room. | negotiation |
| w485 | point taken | B1 | [[Point taken]] on the night shift. I had undercounted the load. | [[Point taken]] on the permission model. I had undercounted the load. | product and technical reviews |
| w485 | point taken | B3 | You are right about training. [[Point taken]]. | You are right about the school pickup. [[Point taken]]. | everyday life |
| w485 | point taken | B4 | [[Point taken]] on the second office. I will stop treating it as live. | [[Point taken]] on the second expert. I will stop treating that call as done. | interviews and expert conversations |
| w485 | point taken | B5 | [[Point taken]], and I still want a named owner before Friday. | [[Point taken]], and I still want a named owner before the IC meeting. | hiring and organization |
| w486 | walk me through | A | [[Walk me through]] how the handoff actually happens on Thursday. | [[Walk me through]] how the renewal conversation actually happens. | customer renewal |
| w486 | walk me through | B1 | [[Walk me through]] the night shift, hour by hour. | [[Walk me through]] the permission model, step by step. | product and technical reviews |
| w486 | walk me through | B3 | [[Walk me through]] what the operator sees after the screen changes. | [[Walk me through]] what the nurse sees after the screen changes. | interviews and expert conversations |
| w486 | walk me through | B5 | [[Walk me through]] why June is still realistic after the training slip. | [[Walk me through]] why a signing this month is still realistic after the expert-call slip. | investment discussion |
| w488 | pan out | B3 | I would not staff the next hire until this pilot [[pans out]]. | I would not staff the next hire until this trial [[pans out]]. | hiring and organization |
| w488 | pan out | B4 | If the handoff does not [[pan out]], we should say so before June. | If the renewal does not [[pan out]], we should say so before the IC meeting. | customer renewal |
| w488 | pan out | B5 | Let's wait a week and see whether the quieter launch [[pans out]]. | Let's wait a week and see whether the smaller first order [[pans out]]. | negotiation |
| w489 | kick in | A | The extra coverage should [[kick in]] next week. | The extra reviewer should [[kick in]] next week. | product and technical reviews |
| w489 | kick in | B3 | Support load [[kicked in]] the day after the announcement. | The account load [[kicked in]] the day after the announcement. | customer renewal |
| w490 | pile up | B3 | Do not let small exceptions [[pile up]] until Friday's review. | Do not let small exceptions [[pile up]] until the IC meeting. | investment discussion |
| w490 | pile up | B4 | The questions [[piled up]] after we skipped the handoff slide. | The questions [[piled up]] after we skipped the permissions slide. | product and technical reviews |
| w490 | pile up | B5 | If we wait, the training gaps will [[pile up]] across both offices. | If we wait, the onboarding gaps will [[pile up]] across both new hires. | hiring and organization |
| w491 | on the brink of | B4 | The pilot is [[on the brink of]] losing the operators' trust. | The trial is [[on the brink of]] losing the buyer's trust. | customer renewal |
| w492 | snap back | B1 | Interest [[snapped back]] as soon as the second site went live. | Interest [[snapped back]] as soon as the second expert replied. | interviews and expert conversations |
| w492 | snap back | B2 | Do not assume usage will [[snap back violently]] if we restore the old screen. | Do not assume usage will [[snap back violently]] if we restore the old report. | product and technical reviews |
| w492 | snap back | B5 | Once inventory cleared, orders [[snapped back violently]] and support was underwater. | Once inventory cleared, orders [[snapped back violently]] and the account team was underwater. | customer renewal |
| w493 | retrenchment | B1 | [[Retrenchment]] in spending does not have to mean dropping the pilot. | [[Retrenchment]] in spending does not have to mean dropping the hospital trial. | customer renewal |
| w493 | retrenchment | B4 | Call it [[retrenchment]] if we are pulling the rollout back, not a delay. | Call it [[retrenchment]] if we are pulling the hiring plan back, not a delay. | hiring and organization |
| w493 | retrenchment | B5 | During [[retrenchment]], keep the one office that is actually live. | During [[retrenchment]], keep the one account that is actually staying. | customer renewal |
| w494 | still around | B1 | Is the old checklist [[still around]], or did we replace it? | Is the old kettle [[still around]], or did we replace it? | everyday life |
| w494 | still around | B2 | The staffing gap is [[still around]] after three reviews. | The hiring gap is [[still around]] after three reviews. | hiring and organization |
| w494 | still around | B3 | If the exception is [[still around]] on Friday, do not announce June. | If the exception is [[still around]] on Friday, do not send the term sheet. | negotiation |
| w494 | still around | B5 | Ask whether the night-shift problem is [[still around]] before we expand. | Ask whether the renewal risk is [[still around]] before we expand the account. | customer renewal |
| w495 | play out | A | Let's see how the pilot [[plays out]] this week. | Let's see how the trial [[plays out]] this week. | product and technical reviews |
| w495 | play out | B1 | I want to watch how the handoff [[plays out]] before we add a site. | I want to watch how the renewal [[plays out]] before we add a clinic. | customer renewal |
| w495 | play out | B2 | The review will [[play out]] differently if support is in the room. | The review will [[play out]] differently if legal is in the room. | negotiation |
| w495 | play out | B3 | Nobody knows how the client conversation will [[play out]] after Thursday. | Nobody knows how the customer conversation will [[play out]] after the IC meeting. | investment discussion |
| w495 | play out | B4 | Give the new checklist a week to [[play out]] before rewriting it. | Give the new approval path a week to [[play out]] before rewriting it. | hiring and organization |
| w495 | play out | B5 | How this [[plays out]] depends on whether training actually finishes. | How this [[plays out]] depends on whether onboarding actually finishes. | hiring and organization |
| w496 | unfold | B3 | As the week [[unfolded]], the night shift became the real constraint. | As the week [[unfolded]], the permission model became the real constraint. | product and technical reviews |
| w496 | unfold | B4 | Let the second office [[unfold]] on its own timeline. | Let the second expert call [[unfold]] on its own timeline. | interviews and expert conversations |
| w497 | peter out | B3 | The pilot traffic [[petered out]] when the old screen disappeared. | The trial traffic [[petered out]] when the old report disappeared. | customer renewal |
| w497 | peter out | B4 | If the reminders [[peter out]], the night shift will skip the checklist. | If the reminders [[peter out]], the new manager will skip the first-month check-ins. | hiring and organization |
| w498 | run its course | B2 | I would not announce June until this pause [[runs its course]]. | I would not send the term sheet until this pause [[runs its course]]. | negotiation |
| w498 | run its course | B4 | Do not cut the training short. Let it [[run its course]]. | Do not cut the holiday short. Let it [[run its course]]. | everyday life |
| w499 | plateau | A | Usage has [[plateaued]] since the second office slipped. | Usage has [[plateaued]] since the second expert call slipped. | interviews and expert conversations |
| w499 | plateau | B1 | The pilot [[plateaued]] after the first enthusiastic week. | The trial [[plateaued]] after the first enthusiastic week. | product and technical reviews |
| w499 | plateau | B2 | If hiring [[plateaus]], we cannot cover two launches. | If hiring [[plateaus]], we cannot cover two IC meetings. | hiring and organization |
| w499 | plateau | B4 | Training scores [[plateaued]] until someone sat with the night shift. | Interview scores [[plateaued]] until someone sat with the hiring managers. | hiring and organization |
| w499 | plateau | B5 | We hit a [[plateau]] because the handoff, not demand, is stuck. | We hit a [[plateau]] because the renewal, not demand, is stuck. | customer renewal |
| w500 | lose steam | A | The rollout is starting to [[lose steam]]. | The renewal conversation is starting to [[lose steam]]. | customer renewal |
| w500 | lose steam | B2 | If we skip Thursday, the pilot will [[lose steam]] with the operators. | If we skip the IC meeting, the trial will [[lose steam]] with the buyers. | investment discussion |
| w500 | lose steam | B4 | Do not let the training push [[lose steam]] in week two. | Do not let the first-month check-ins [[lose steam]] in week two. | hiring and organization |
| w501 | pick up steam | A | The second office is starting to [[pick up steam]]. | The second expert call is starting to [[pick up steam]]. | interviews and expert conversations |
| w501 | pick up steam | B1 | Training [[picked up steam]] once a named owner sat in. | Onboarding [[picked up steam]] once a named owner sat in. | hiring and organization |
| w501 | pick up steam | B3 | If support joins, the launch plan can [[pick up steam]] this week. | If legal joins, the close plan can [[pick up steam]] this week. | negotiation |
| w501 | pick up steam | B4 | Interest [[picked up steam]] when we stopped promising June. | Interest [[picked up steam]] when we stopped promising a term sheet. | investment discussion |
| w501 | pick up steam | B5 | Do not assume the pilot will [[pick up steam]] without night-shift coverage. | Do not assume the trial will [[pick up steam]] without a named account owner. | customer renewal |
| w502 | gain ground | A | The quieter launch plan is starting to [[gain ground]]. | The smaller first-order plan is starting to [[gain ground]]. | negotiation |
| w502 | gain ground | B1 | Support's view [[gained ground]] after Thursday's miss. | Counsel's view [[gained ground]] after the IC miss. | negotiation |
| w502 | gain ground | B2 | The second office has not [[gained ground]] with operators yet. | The second hospital has not [[gained ground]] with the buyers yet. | customer renewal |
| w502 | gain ground | B3 | If we keep showing the logs, the handoff story will [[gain ground]]. | If we keep showing the notes, the security story will [[gain ground]]. | product and technical reviews |
| w502 | gain ground | B4 | A pause is [[gaining ground]] over a public June promise. | A pause is [[gaining ground]] over a public term-sheet promise. | negotiation |
| w502 | gain ground | B5 | The new checklist [[gained ground]] once the night shift tried it. | The new approval path [[gained ground]] once the hiring managers tried it. | hiring and organization |
| w503 | lose ground | A | The June date is starting to [[lose ground]] in this room. | The term-sheet date is starting to [[lose ground]] in this room. | investment discussion |
| w503 | lose ground | B1 | The old process [[lost ground]] after operators tried the new one. | The old process [[lost ground]] after the buyers tried the new one. | product and technical reviews |
| w503 | lose ground | B2 | If we skip another review, the pilot will [[lose ground]] with the client. | If we skip another review, the trial will [[lose ground]] with the client. | customer renewal |
| w503 | lose ground | B4 | The first office [[lost ground]] when training stalled. | The first hire [[lost ground]] when onboarding stalled. | hiring and organization |
| w504 | in flux | A | The launch date is still [[in flux]]. | The term-sheet date is still [[in flux]]. | investment discussion |
| w504 | in flux | B1 | Staffing is [[in flux]], so I would not announce June. | Hiring is [[in flux]], so I would not send the term sheet. | hiring and organization |
| w504 | in flux | B2 | The checklist is [[in flux]] while the night shift is still testing it. | The approval path is [[in flux]] while the hiring managers are still testing it. | hiring and organization |
| w504 | in flux | B5 | The second office is [[in flux]]. Treat it as unready. | The second expert call is [[in flux]]. Treat it as unfinished. | interviews and expert conversations |
| w505 | looming | A | There is a [[looming]] deadline on the second site. | There is a [[looming]] deadline on the second expert call. | interviews and expert conversations |
| w505 | looming | B2 | A [[looming]] staffing gap will hit as soon as the first office expands. | A [[looming]] hiring gap will hit as soon as the first account expands. | hiring and organization |
| w505 | looming | B4 | The [[looming]] night-shift hole is already shaping Thursday. | The [[looming]] permissions hole is already shaping the IC meeting. | product and technical reviews |
| w505 | looming | B5 | I can feel a [[looming]] argument if we announce June without support. | I can feel a [[looming]] argument if we send the term sheet without counsel. | negotiation |
| w506 | brewing | A | There is trouble [[brewing]] over the night shift. | There is trouble [[brewing]] over who does the school run. | everyday life |
| w506 | brewing | B1 | A [[brewing]] dispute between the two offices needs an owner now. | A [[brewing]] dispute between the two founders needs an owner now. | hiring and organization |
| w506 | brewing | B2 | I can hear a [[brewing]] complaint in how operators talk about the new screen. | I can hear a [[brewing]] complaint in how buyers talk about the new screen. | product and technical reviews |
| w506 | brewing | B3 | The [[brewing]] delay will be obvious once training slips again. | The [[brewing]] delay will be obvious once onboarding slips again. | hiring and organization |
| w506 | brewing | B5 | Something is [[brewing]] in support. Ask before Friday's review. | Something is [[brewing]] with counsel. Ask before the IC meeting. | negotiation |
| w507 | simmering | A | There is [[simmering]] tension between the two offices. | There is [[simmering]] tension over the renewal terms. | negotiation |
| w507 | simmering | B1 | The [[simmering]] complaint about the night shift finally reached the review. | The [[simmering]] complaint about the renewal finally reached the review. | customer renewal |
| w507 | simmering | B2 | A [[simmering]] disagreement over ownership is slowing every handoff. | A [[simmering]] disagreement over ownership is slowing every approval. | hiring and organization |
| w507 | simmering | B4 | The [[simmering]] issue with the old screen came up again on Thursday. | The [[simmering]] issue with the old report came up again in the architecture review. | product and technical reviews |
| w508 | creeping | A | There is [[creeping]] delay in every handoff. | There is [[creeping]] delay in every approval. | product and technical reviews |
| w508 | creeping | B1 | [[Creeping]] scope is why the June date keeps moving. | [[Creeping]] scope is why the term-sheet date keeps moving. | negotiation |
| w508 | creeping | B3 | The [[creeping]] load on support did not show up in the first demo. | The [[creeping]] load on the account team did not show up in the first demo. | customer renewal |
| w508 | creeping | B4 | A [[creeping]] habit of skipping the checklist will undo the training. | A [[creeping]] habit of skipping the first-month check-ins will undo the hiring plan. | hiring and organization |
| w509 | come to a head | A | The staffing fight will [[come to a head]] on Thursday. | The hiring fight will [[come to a head]] at the IC meeting. | hiring and organization |
| w509 | come to a head | B1 | The night-shift issue [[came to a head]] when two tickets sat overnight. | The renewal issue [[came to a head]] when two accounts sat unanswered. | customer renewal |
| w509 | come to a head | B3 | Ownership has to [[come to a head]] before anyone announces June. | Ownership has to [[come to a head]] before anyone sends the term sheet. | investment discussion |
| w509 | come to a head | B4 | The split between the offices [[came to a head]] after the second miss. | The split between the founders [[came to a head]] after the second miss. | hiring and organization |
| w510 | tipping point | A | We are close to a [[tipping point]] on operator trust. | We are close to a [[tipping point]] on buyer trust. | customer renewal |
| w510 | tipping point | B2 | The [[tipping point]] is when the night shift stops using the checklist. | The [[tipping point]] is when the hiring managers stop using the new path. | hiring and organization |
| w510 | tipping point | B4 | Support hit a [[tipping point]] after the second launch landed on the same day. | The account team hit a [[tipping point]] after the second renewal landed on the same day. | customer renewal |
| w510 | tipping point | B5 | If training slips again, that is the [[tipping point]] for pausing June. | If onboarding slips again, that is the [[tipping point]] for pausing the term sheet. | hiring and organization |
| w511 | inflection point | A | The second office going live was an [[inflection point]]. | The second expert call coming back was an [[inflection point]]. | interviews and expert conversations |
| w511 | inflection point | B1 | I think we are at an [[inflection point]] in how support covers nights. | I think we are at an [[inflection point]] in how the account team covers renewals. | hiring and organization |
| w511 | inflection point | B2 | The review marked an [[inflection point]]: after that, June was no longer assumed. | The review marked an [[inflection point]]: after that, a term sheet was no longer assumed. | investment discussion |
| w511 | inflection point | B4 | Hiring the night lead was the [[inflection point]] for the pilot. | Hiring the account lead was the [[inflection point]] for the trial. | hiring and organization |
| w511 | inflection point | B5 | If the client renews, that is an [[inflection point]], not just a good Thursday. | If the client renews, that is an [[inflection point]], not just a good meeting. | customer renewal |
| w512 | escalate | B1 | The ticket [[escalated]] after nobody owned the night shift. | The ticket [[escalated]] after nobody owned the renewal. | customer renewal |
| w512 | escalate | B3 | A small exception [[escalated]] into a week of confused operators. | A small exception [[escalated]] into a week of confused hiring managers. | customer renewal |
| w512 | escalate | B4 | I would rather [[escalate]] the staffing gap now than hide it until June. | I would rather [[escalate]] the hiring gap now than hide it until the term sheet. | hiring and organization |
| w513 | subside | B3 | The ticket volume [[subsided]] when the old screen came back. | The ticket volume [[subsided]] when the old report came back. | product and technical reviews |
| w513 | subside | B4 | I will not announce June while the argument is still refusing to [[subside]]. | I will not send the term sheet while the argument is still refusing to [[subside]]. | negotiation |
| w513 | subside | B5 | Pressure on the night shift [[subsided]] only after a second person joined. | Pressure on the weekend [[subsided]] only after a second person joined the cooking. | everyday life |
| w514 | emanate | B2 | Most of the delay [[emanates]] from the handoff, not from the tool. | Most of the delay [[emanates]] from the permission model, not from the product idea. | negotiation |
| w514 | emanate | B4 | If the worry [[emanates]] from one office, start the interviews there. | If the worry [[emanates]] from one hospital, start the interviews there. | interviews and expert conversations |
| w515 | boil down to | B3 | After an hour, the argument [[boiled down to]] who owns the handoff. | After an hour, the argument [[boiled down to]] who owns the renewal. | customer renewal |
| w515 | boil down to | B4 | The client worry [[boils down to]] one missed Thursday. | The client worry [[boils down to]] one missed IC meeting. | investment discussion |
| w515 | boil down to | B5 | Strip the noise away and the miss [[boils down to]] an unnamed owner. | Strip the noise away and the miss [[boils down to]] an unnamed owner. | hiring and organization |
| w516 | dictate | A | The night-shift load will [[dictate]] the timing. | The permission-model load will [[dictate]] the timing. | product and technical reviews |
| w516 | dictate | B4 | Do not let one loud complaint [[dictate]] the whole rollout. | Do not let one loud complaint [[dictate]] the whole hiring plan. | hiring and organization |
| w516 | dictate | B5 | The logs should [[dictate]] the recommendation, not the hope for June. | The notes should [[dictate]] the recommendation, not the hope for a term sheet. | investment discussion |
| w517 | confounding factor | B1 | The new checklist is a [[confounding factor]] if we also changed staffing. | The new approval path is a [[confounding factor]] if we also changed hiring. | hiring and organization |
| w517 | confounding factor | B2 | Do not credit the tool until we remove the [[confounding factor]] of extra training. | Do not credit the tool until we remove the [[confounding factor]] of extra onboarding. | product and technical reviews |
| w517 | confounding factor | B5 | If we ignore that [[confounding factor]], we will misread the pilot. | If we ignore that [[confounding factor]], we will misread the trial. | investment discussion |
| w518 | concatenation | A | The miss was a [[concatenation]] of small handoff errors. | The miss was a [[concatenation]] of small approval errors. | product and technical reviews |
| w519 | feed into | A | Skipped training will [[feed into]] Thursday's miss. | Skipped onboarding will [[feed into]] the partner meeting miss. | hiring and organization |
| w519 | feed into | B1 | The night-shift gap [[feeds into]] every client complaint. | The renewal gap [[feeds into]] every client complaint. | customer renewal |
| w519 | feed into | B2 | Do not let side comments [[feed into]] a story the logs do not support. | Do not let side comments [[feed into]] a story the expert notes do not support. | interviews and expert conversations |
| w519 | feed into | B4 | Each small exception [[feeds into]] operator distrust. | Each small exception [[feeds into]] buyer distrust. | customer renewal |
| w520 | hinge on | A | June [[hinges on]] whether the night shift finishes training. | A term sheet this month [[hinges on]] whether the second expert replies. | investment discussion |
| w520 | hinge on | B1 | The recommendation [[hinges on]] a second office with the same result. | The recommendation [[hinges on]] a second hospital with the same result. | investment discussion |
| w520 | hinge on | B2 | Client trust [[hinges on]] us keeping Thursday, not on a nicer deck. | Client trust [[hinges on]] us keeping the review date, not on a nicer deck. | product and technical reviews |
| w520 | hinge on | B4 | Whether we expand [[hinges on]] support, not on the demo. | Whether we expand [[hinges on]] the account team, not on the demo. | customer renewal |
| w521 | predicated on | A | The June plan is [[predicated on]] a trained night shift. | The term-sheet plan is [[predicated on]] a finished permission review. | product and technical reviews |
| w521 | predicated on | B2 | A second office is [[predicated on]] support actually covering nights. | A second hire is [[predicated on]] the first account actually renewing. | hiring and organization |
| w522 | knock-on effect | A | The date slip had a [[knock-on effect]] on training. | The train delay had a [[knock-on effect]] on dinner. | everyday life |
| w522 | knock-on effect | B1 | Watch the [[knock-on effect]] if we pull the night-shift lead onto the demo. | Watch the [[knock-on effect]] if we pull the account lead onto the demo. | customer renewal |
| w522 | knock-on effect | B3 | The [[knock-on effect]] of skipping Thursday is a messier Friday review. | The [[knock-on effect]] of skipping the IC meeting is a messier Friday review. | investment discussion |
| w522 | knock-on effect | B4 | Do not count only the direct delay. Count the [[knock-on effect]] on support. | Do not count only the direct delay. Count the [[knock-on effect]] on the account team. | customer renewal |
| w522 | knock-on effect | B5 | The hiring freeze had a [[knock-on effect]] on who could cover nights. | The hiring freeze had a [[knock-on effect]] on who could cover the renewals. | hiring and organization |
| w523 | spill over | A | The night-shift fight will [[spill over]] into the client review. | The renewal fight will [[spill over]] into the IC meeting. | investment discussion |
| w523 | spill over | B1 | Do not let an internal argument [[spill over]] into the operator channel. | Do not let an internal argument [[spill over]] into the buyer channel. | customer renewal |
| w523 | spill over | B2 | The delay [[spilled over]] from the first office into the second. | The delay [[spilled over]] from the first hospital into the second. | customer renewal |
| w523 | spill over | B3 | If training slips, the load will [[spill over]] onto support. | If onboarding slips, the load will [[spill over]] onto the account team. | hiring and organization |
| w523 | spill over | B5 | Frustration [[spilled over]] once Thursday was missed a second time. | Frustration [[spilled over]] once the IC meeting was missed a second time. | investment discussion |
| w524 | byproduct | B1 | Operator distrust is a [[byproduct]] of promises we could not keep. | Buyer distrust is a [[byproduct]] of promises we could not keep. | customer renewal |
| w524 | byproduct | B2 | Do not treat the cleaner checklist as a [[byproduct]]. It was the point. | Do not treat the cleaner approval path as a [[byproduct]]. It was the point. | hiring and organization |
| w524 | byproduct | B3 | A quieter launch is a useful [[byproduct]] of waiting for legal. | A smaller first order is a useful [[byproduct]] of waiting for legal. | negotiation |
| w524 | byproduct | B4 | The night-shift load is a [[byproduct]] of opening two sites at once. | The account load is a [[byproduct]] of opening two hospitals at once. | customer renewal |
| w525 | give rise to | A | A vague owner will [[give rise to]] another missed Thursday. | A vague owner will [[give rise to]] another missed IC meeting. | investment discussion |
| w525 | give rise to | B1 | The skipped checklist [[gave rise to]] a week of tickets. | The skipped approval [[gave rise to]] a week of tickets. | product and technical reviews |
| w525 | give rise to | B3 | The training gap [[gave rise to]] the night-shift errors. | The onboarding gap [[gave rise to]] the new-hire errors. | hiring and organization |
| w526 | be suggestive of | B3 | Nobody should call a quiet Tuesday [[suggestive of]] a solved handoff. | Nobody should call a quiet Tuesday [[suggestive of]] a solved renewal. | customer renewal |
| w526 | be suggestive of | B5 | Say it plainly when the logs [[are suggestive of]] a skipped checklist. | Say it plainly when the notes [[are suggestive of]] a skipped approval. | product and technical reviews |
| w527 | bear scrutiny | A | The June date does not [[bear scrutiny]]. | The term-sheet date does not [[bear scrutiny]]. | investment discussion |
| w527 | bear scrutiny | B2 | Ask whether the staffing plan can [[bear scrutiny]] from support. | Ask whether the hiring plan can [[bear scrutiny]] from the account team. | hiring and organization |
| w528 | hold up | B1 | The June plan will not [[hold up]] if the night shift is uncovered. | The term-sheet plan will not [[hold up]] if the permission review is unfinished. | product and technical reviews |
| w528 | hold up | B2 | Ask whether the handoff story still [[holds up]] after Thursday. | Ask whether the renewal story still [[holds up]] after the partner meeting. | customer renewal |
| w528 | hold up | B4 | The recommendation [[held up]] once the second office showed the same gap. | The recommendation [[held up]] once the second expert showed the same gap. | interviews and expert conversations |
| w529 | come across as | B1 | A sudden June promise will [[come across as]] careless. | A sudden term-sheet promise will [[come across as]] careless. | negotiation |
| w530 | ring true | A | The handoff story does not [[ring true]]. | The renewal story does not [[ring true]]. | customer renewal |
| w530 | ring true | B1 | Her account of Thursday [[rang true]] once the logs appeared. | Her account of the IC meeting [[rang true]] once the notes appeared. | investment discussion |
| w530 | ring true | B3 | Ask which explanation [[rings true]] to the operators. | Ask which explanation [[rings true]] to the buyers. | customer renewal |
| w530 | ring true | B4 | The apology [[rang true]] because it named the night shift. | The apology [[rang true]] because it named the security gap. | product and technical reviews |
| w530 | ring true | B5 | If the June date does not [[ring true]] to support, do not announce it. | If the term-sheet date does not [[ring true]] to counsel, do not send it. | negotiation |
| w531 | stack up | A | How does the second office [[stack up]] against the first? | How does the second expert call [[stack up]] against the first? | interviews and expert conversations |
| w531 | stack up | B1 | The June plan does not [[stack up]] once support is in the room. | The term-sheet plan does not [[stack up]] once counsel is in the room. | negotiation |
| w531 | stack up | B2 | Let's see how the new checklist [[stacks up]] after a real night shift. | Let's see how the new grocery list [[stacks up]] after a real week. | everyday life |
| w532 | corroborate | A | The logs [[corroborate]] what the operators described. | The notes [[corroborate]] what the plant manager described. | product and technical reviews |
| w532 | corroborate | B1 | A second office would [[corroborate]] the handoff gap. | A second expert call would [[corroborate]] the pricing gap. | interviews and expert conversations |
| w532 | corroborate | B2 | We need someone outside the demo team to [[corroborate]] Thursday. | We need someone outside the demo team to [[corroborate]] the permission review. | product and technical reviews |
| w532 | corroborate | B3 | The client email [[corroborated]] the missed night shift. | The client email [[corroborated]] the missed renewal. | customer renewal |
| w532 | corroborate | B5 | If support cannot [[corroborate]] the date, keep June off the note. | If counsel cannot [[corroborate]] the date, keep the term sheet off the note. | negotiation |
| w533 | far-reaching | A | A public June promise would be [[far-reaching]]. | A public term-sheet promise would be [[far-reaching]]. | investment discussion |
| w533 | far-reaching | B1 | The night-shift change is more [[far-reaching]] than a screen tweak. | The renewal change is more [[far-reaching]] than a slide tweak. | customer renewal |
| w533 | far-reaching | B3 | A [[far-reaching]] pause needs a named owner, not a quiet delay. | A [[far-reaching]] pause needs a named owner, not a quiet delay. | hiring and organization |
| w533 | far-reaching | B4 | The exception looks small and is still [[far-reaching]] for support. | The exception looks small and is still [[far-reaching]] for the account team. | customer renewal |
| w533 | far-reaching | B5 | If we skip training, the miss will be [[far-reaching]] across both offices. | If we skip onboarding, the miss will be [[far-reaching]] across both new hires. | hiring and organization |
| w534 | sweeping | A | That is a [[sweeping]] claim about both offices. | That is a [[sweeping]] claim about both founders. | investment discussion |
| w534 | sweeping | B1 | A [[sweeping]] rewrite will hide the one handoff that failed. | A [[sweeping]] rewrite will hide the one approval that failed. | product and technical reviews |
| w534 | sweeping | B2 | Do not make a [[sweeping]] promise about June from one good demo. | Do not make a [[sweeping]] promise about a term sheet from one good demo. | negotiation |
| w534 | sweeping | B4 | I would rather fix the night shift than announce a [[sweeping]] process change. | I would rather fix the renewal than announce a [[sweeping]] process change. | customer renewal |
| w535 | broad-brush | A | This is a [[broad-brush]] plan, not a Thursday checklist. | This is a [[broad-brush]] plan, not an IC memo. | product and technical reviews |
| w535 | broad-brush | B2 | The review stayed [[broad-brush]] and never named the night shift. | The review stayed [[broad-brush]] and never named the permission gap. | product and technical reviews |
| w535 | broad-brush | B5 | [[Broad-brush]] staffing numbers hid the uncovered nights. | [[Broad-brush]] hiring numbers hid the uncovered interviews. | hiring and organization |
| w536 | rule of thumb | A | A useful [[rule of thumb]] is no launch without a named owner. | A useful [[rule of thumb]] is no term sheet without a named owner. | negotiation |
| w536 | rule of thumb | B1 | My [[rule of thumb]] is to wait for the second office before announcing. | My [[rule of thumb]] is to wait for the second expert call before announcing. | interviews and expert conversations |
| w536 | rule of thumb | B2 | As a [[rule of thumb]], do not promise a date support has not accepted. | As a [[rule of thumb]], do not promise a date counsel has not accepted. | negotiation |
| w536 | rule of thumb | B3 | The [[rule of thumb]] broke when two launches landed on the same Thursday. | The [[rule of thumb]] broke when two renewals landed on the same day. | customer renewal |
| w536 | rule of thumb | B5 | A [[rule of thumb]] is not a law. Night shift still needs a real look. | A [[rule of thumb]] is not a law. The permission review still needs a real look. | product and technical reviews |
| w537 | on balance | B1 | [[On balance]], the quieter launch is safer than a public June date. | [[On balance]], the smaller first order is safer than a public term-sheet date. | customer renewal |
| w537 | on balance | B2 | The demo went well. [[On balance]], support still cannot cover nights. | The demo went well. [[On balance]], the account team still cannot cover the renewals. | customer renewal |
| w537 | on balance | B5 | [[On balance]], the second office is not ready, even with a good first week. | [[On balance]], the second expert call is not done, even with a good first week. | interviews and expert conversations |
| w538 | that's a stretch | A | [[That's a stretch]]. One good demo does not make June real. | [[That's a stretch]]. One good demo does not make a term sheet real. | investment discussion |
| w538 | that's a stretch | B1 | One quiet night does not prove the handoff is fixed. [[That's a stretch]]. | One quiet Sunday does not prove the leak is fixed. [[That's a stretch]]. | everyday life |
| w538 | that's a stretch | B2 | If we call this a launch while legal has not signed, [[that's a stretch]]. | If we call this a signing while counsel has not signed, [[that's a stretch]]. | negotiation |
| w538 | that's a stretch | B3 | Jumping from one office to the whole company? [[That's a stretch]]. | Jumping from one hospital to the whole chain? [[That's a stretch]]. | negotiation |
| w538 | that's a stretch | B4 | I would not call support ready after the uncovered shift. [[That's a stretch]]. | I would not call the account team ready after the missed renewal. [[That's a stretch]]. | customer renewal |
| w538 | that's a stretch | B5 | Unless the second site has finished training, [[that's a stretch]]. | Unless the second expert has replied, [[that's a stretch]]. | interviews and expert conversations |
| w539 | stark | A | The contrast between the two offices is [[stark]]. | The contrast between the two founders is [[stark]]. | hiring and organization |
| w539 | stark | B3 | The [[stark]] reality is that support has no coverage on Thursday. | The [[stark]] reality is that counsel has no time for the term sheet this week. | negotiation |
| w540 | gulf | B4 | There is a [[gulf]] between what we promised and what Thursday looked like. | There is a [[gulf]] between what we promised and what the IC meeting looked like. | investment discussion |
| w540 | gulf | B5 | The [[gulf]] will not close until support is in the planning room. | The [[gulf]] will not close until legal is in the planning room. | negotiation |
| w541 | disjunction | B2 | A [[disjunction]] in ownership is why Thursday had no name on it. | A [[disjunction]] in ownership is why the IC meeting had no name on it. | hiring and organization |
| w541 | disjunction | B4 | The review exposed a [[disjunction]] between training plans and actual coverage. | The review exposed a [[disjunction]] between onboarding plans and actual coverage. | hiring and organization |
| w541 | disjunction | B5 | If that [[disjunction]] stays, June is only a slide. | If that [[disjunction]] stays, a term sheet is only a slide. | investment discussion |
| w542 | antithetical | B2 | A surprise date change is [[antithetical]] to the trust we asked operators for. | A surprise date change is [[antithetical]] to the trust we asked buyers for. | customer renewal |
| w543 | backdrop | B1 | The review happened against a [[backdrop]] of two missed Thursdays. | The review happened against a [[backdrop]] of two missed IC meetings. | investment discussion |
| w543 | backdrop | B4 | Against that [[backdrop]], a quieter launch is the honest move. | Against that [[backdrop]], a smaller first order is the honest move. | negotiation |
| w544 | at odds with | A | The June date is [[at odds with]] the training plan. | The term-sheet date is [[at odds with]] the permission-review plan. | product and technical reviews |
| w544 | at odds with | B1 | The client note is [[at odds with]] what support told us on Monday. | The client note is [[at odds with]] what the account team told us on Monday. | customer renewal |
| w544 | at odds with | B3 | Her account is [[at odds with]] the logs from Thursday. | Her account is [[at odds with]] the notes from the IC meeting. | investment discussion |
| w544 | at odds with | B4 | The deck is [[at odds with]] the night shift's actual coverage. | The deck is [[at odds with]] the permission review's actual status. | product and technical reviews |
| w545 | diverge | A | The two offices began to [[diverge]] after the first miss. | The two founders began to [[diverge]] after the first miss. | hiring and organization |
| w545 | diverge | B1 | Support and sales [[diverged]] on whether June was real. | Legal and sales [[diverged]] on whether a close was real. | negotiation |
| w545 | diverge | B2 | If the checklists [[diverge]], operators will invent a third way. | If the approval paths [[diverge]], hiring managers will invent a third way. | hiring and organization |
| w545 | diverge | B3 | The stories [[diverged]] as soon as we asked about the night shift. | The stories [[diverged]] as soon as we asked about the renewal. | customer renewal |
| w545 | diverge | B5 | Their paths [[diverge]] here: one office is trained, the other is not. | Their paths [[diverge]] here: one hire is onboarded, the other is not. | hiring and organization |
| w546 | fly in the face of | A | A June promise would [[fly in the face of]] the logs. | A term-sheet promise would [[fly in the face of]] the notes. | investment discussion |
| w546 | fly in the face of | B1 | Calling the night shift covered would [[fly in the face of]] Thursday. | Calling the permission review finished would [[fly in the face of]] the IC meeting. | product and technical reviews |
| w546 | fly in the face of | B4 | Skipping training and still expanding would [[fly in the face of]] common sense. | Skipping onboarding and still hiring would [[fly in the face of]] common sense. | hiring and organization |
| w546 | fly in the face of | B5 | The deck [[flew in the face of]] the operators' account of the handoff. | The deck [[flew in the face of]] the buyers' account of the renewal. | customer renewal |
| w547 | talk past each other | B1 | Support and sales are [[talking past each other]] on the June date. | Counsel and sales are [[talking past each other]] on the term-sheet date. | negotiation |
| w547 | talk past each other | B3 | The review failed because the two offices [[talked past each other]]. | The review failed because the two founders [[talked past each other]]. | hiring and organization |
| w548 | bridge the gap | A | We need a named owner to [[bridge the gap]] between the offices. | We need a named owner to [[bridge the gap]] between the founders. | hiring and organization |
| w548 | bridge the gap | B1 | Training is how we [[bridge the gap]] before the second site opens. | Onboarding is how we [[bridge the gap]] before the second hire starts. | hiring and organization |
| w548 | bridge the gap | B2 | A shared checklist can [[bridge the gap]] between the deck and Thursday. | A shared approval path can [[bridge the gap]] between the deck and the IC meeting. | investment discussion |
| w548 | bridge the gap | B3 | Do not expect a slogan to [[bridge the gap]] with support. | Do not expect a slogan to [[bridge the gap]] with the account team. | customer renewal |
| w548 | bridge the gap | B4 | The review should [[bridge the gap]] between what sales promised and what nights can cover. | The review should [[bridge the gap]] between what sales promised and what the account team can cover. | customer renewal |
| w548 | bridge the gap | B5 | If we cannot [[bridge the gap]] this month, do not announce June. | If we cannot [[bridge the gap]] this month, do not send the term sheet. | negotiation |
| w549 | fired up | A | The team is really [[fired up]] about the launch. | The team is really [[fired up]] about the renewal. | customer renewal |
| w549 | fired up | B1 | Operators were [[fired up]] after the first office actually went live. | Buyers were [[fired up]] after the first hospital actually renewed. | customer renewal |
| w549 | fired up | B2 | Do not confuse [[fired up]] with ready. Training still has to finish. | Do not confuse [[fired up]] with ready. The bags still have to be packed. | everyday life |
| w549 | fired up | B4 | The room was [[fired up]] until someone asked who owned Thursday. | The room was [[fired up]] until someone asked who owned the IC meeting. | investment discussion |
| w550 | stalwart | A | She is a [[stalwart]] supporter of the quieter launch. | She is a [[stalwart]] supporter of the smaller first order. | negotiation |
| w550 | stalwart | B2 | A [[stalwart]] operator kept the old checklist alive when the new screen failed. | A [[stalwart]] buyer kept the old spreadsheet alive when the new screen failed. | product and technical reviews |
| w550 | stalwart | B4 | The [[stalwart]] few who stayed through the outage should be in Friday's review. | The [[stalwart]] few who stayed through the outage should be in the IC meeting. | investment discussion |
| w551 | politicize | B1 | A staffing gap is a delivery problem. Do not [[politicize]] it. | A hiring gap is a delivery problem. Do not [[politicize]] it. | hiring and organization |
| w551 | politicize | B2 | The review got [[politicized]] as soon as people started picking offices. | The review got [[politicized]] as soon as people started picking founders. | hiring and organization |
| w552 | double down | A | I would not [[double down]] on a June date support has not accepted. | I would not [[double down]] on a term-sheet date counsel has not accepted. | negotiation |
| w552 | double down | B1 | They [[doubled down]] on the old screen after operators asked for the previous one. | They [[doubled down]] on the old report after buyers asked for the previous one. | product and technical reviews |
| w552 | double down | B3 | The team [[doubled down]] on training instead of adding another office. | The team [[doubled down]] on onboarding instead of adding another hire. | hiring and organization |
| w552 | double down | B4 | [[Double down]] on the handoff fix, not on a louder announcement. | [[Double down]] on the renewal fix, not on a louder announcement. | customer renewal |
| w552 | double down | B5 | He [[doubled down]] on Thursday even after the night shift said no. | He [[doubled down]] on the term sheet even after the second expert said no. | investment discussion |
| w553 | dig in | A | Support [[dug in]] and refused to accept June. | The hiring manager [[dug in]] and refused to reopen the offer this month. | hiring and organization |
| w553 | dig in | B2 | The operators [[dug in]] until someone restored the old screen. | The buyers [[dug in]] until someone restored the old report. | product and technical reviews |
| w553 | dig in | B5 | Once both offices [[dig in]], the review will stall unless someone moves. | Once both founders [[dig in]], the review will stall unless someone moves. | investment discussion |
| w554 | hedge | A | Do not [[hedge]] if support has already said no to June. | Do not [[hedge]] if counsel has already said no to a term sheet this month. | negotiation |
| w554 | hedge | B4 | She refused to [[hedge]] on who owned the night shift. | She refused to [[hedge]] on who owned the renewal. | customer renewal |
| w555 | equivocate | A | Do not [[equivocate]] on whether Thursday is covered. | Do not [[equivocate]] on whether the permission review is finished. | product and technical reviews |
| w555 | equivocate | B3 | Stop [[equivocating]] and say whether June is still real. | Stop [[equivocating]] and say whether a term sheet is still real. | investment discussion |
| w555 | equivocate | B4 | She did not [[equivocate]]. She said the night shift was uncovered. | She did not [[equivocate]]. She said the renewal was at risk. | customer renewal |
| w556 | sidestep | A | Do not [[sidestep]] the night-shift question. | Do not [[sidestep]] the renewal question. | customer renewal |
| w556 | sidestep | B1 | The deck [[sidestepped]] Thursday and jumped to the roadmap. | The deck [[sidestepped]] the IC meeting and jumped to the roadmap. | investment discussion |
| w556 | sidestep | B5 | The review [[sidestepped]] support and then wondered why June slipped. | The review [[sidestepped]] counsel and then wondered why the term sheet slipped. | negotiation |
| w557 | categorical | A | Support gave a [[categorical]] no to June. | Counsel gave a [[categorical]] no to a term sheet this month. | negotiation |
| w557 | categorical | B1 | I want a [[categorical]] answer on who owns the night shift. | I want a [[categorical]] answer on who owns the renewal. | customer renewal |
| w557 | categorical | B4 | Her [[categorical]] refusal to skip training saved Thursday. | Her [[categorical]] refusal to skip the expert calls saved the IC meeting. | interviews and expert conversations |
| w558 | forthright | A | Be [[forthright]] about the uncovered night shift. | Be [[forthright]] about why we cannot host this weekend. | everyday life |
| w558 | forthright | B4 | The [[forthright]] account of Thursday is what the recommendation needed. | The [[forthright]] account of the IC meeting is what the recommendation needed. | investment discussion |
| w558 | forthright | B5 | If we are not [[forthright]] now, June will become a public correction. | If we are not [[forthright]] now, a term sheet will become a public correction. | negotiation |
| w559 | tacit | A | There was [[tacit]] agreement to pause June. | There was [[tacit]] agreement to pause the term sheet. | investment discussion |
| w559 | tacit | B1 | The night shift had [[tacit]] permission to skip the new checklist. | The new hire had [[tacit]] permission to skip the onboarding steps. | hiring and organization |
| w559 | tacit | B3 | A [[tacit]] split between the offices showed up in who attended. | A [[tacit]] split between the founders showed up in who attended. | hiring and organization |
| w559 | tacit | B4 | We had a [[tacit]] rule: no announcement without support. | We had a [[tacit]] rule: no announcement without legal. | negotiation |
| w560 | stave off | A | A quieter launch could [[stave off]] a public miss. | A smaller first order could [[stave off]] a public miss. | negotiation |
| w560 | stave off | B1 | Extra night coverage [[staved off]] a second Thursday failure. | An extra reviewer [[staved off]] a second IC failure. | investment discussion |
| w560 | stave off | B2 | Do not expect a slogan to [[stave off]] operator distrust. | Do not expect a slogan to [[stave off]] buyer distrust. | customer renewal |
| w560 | stave off | B4 | Training can [[stave off]] the errors, but only if it actually happens. | Onboarding can [[stave off]] the errors, but only if it actually happens. | hiring and organization |
| w560 | stave off | B5 | A short pause may [[stave off]] a worse correction in June. | A short pause may [[stave off]] a worse correction at the close. | negotiation |
| w561 | shore up | B1 | A second office would [[shore up]] the claim that the handoff works. | A second expert call would [[shore up]] the claim that the pricing works. | interviews and expert conversations |
| w561 | shore up | B2 | Name an owner to [[shore up]] operator trust before June. | Name an owner to [[shore up]] buyer trust before the close. | customer renewal |
| w561 | shore up | B5 | Support joining the room [[shored up]] the pause. | Legal joining the room [[shored up]] the pause. | negotiation |
| w562 | ride out | A | We can [[ride out]] this week if the night shift stays covered. | We can [[ride out]] this week if the car stays reliable. | everyday life |
| w562 | ride out | B1 | The first office [[rode out]] the outage because the old screen came back. | The first hospital [[rode out]] the outage because the old report came back. | product and technical reviews |
| w562 | ride out | B2 | Do not ask operators to [[ride out]] another uncovered Thursday. | Do not ask buyers to [[ride out]] another missed IC meeting. | investment discussion |
| w562 | ride out | B3 | A pause is how we [[ride out]] the training gap without a public miss. | A pause is how we [[ride out]] the onboarding gap without a public miss. | hiring and organization |
| w562 | ride out | B4 | Support cannot [[ride out]] two launches on the same day. | The account team cannot [[ride out]] two renewals on the same day. | customer renewal |
| w562 | ride out | B5 | If we [[ride out]] the noise and keep the checklist, trust can return. | If we [[ride out]] the noise and keep the approval path, trust can return. | hiring and organization |
| w563 | iron out | A | Let's [[iron out]] the night-shift coverage before Friday. | Let's [[iron out]] the renewal plan before Friday. | customer renewal |
| w563 | iron out | B2 | The two offices [[ironed out]] the checklist after Thursday's miss. | The two founders [[ironed out]] the approval path after the IC miss. | hiring and organization |
| w563 | iron out | B3 | Do not announce June while these handoff details are not [[ironed out]]. | Do not send the term sheet while these permission details are not [[ironed out]]. | product and technical reviews |
| w563 | iron out | B4 | A short working session can [[iron out]] the training dates. | A short working session can [[iron out]] the onboarding dates. | negotiation |
| w564 | hammer out | A | We need a working session to [[hammer out]] the June plan. | We need a working session to [[hammer out]] the term sheet. | negotiation |
| w564 | hammer out | B1 | Support and legal [[hammered out]] the exception overnight. | Legal and the account team [[hammered out]] the exception overnight. | customer renewal |
| w564 | hammer out | B3 | The two offices [[hammered out]] a shared night-shift rule. | The two founders [[hammered out]] a shared approval rule. | hiring and organization |
| w564 | hammer out | B5 | They [[hammered out]] a quieter launch after three hard reviews. | They [[hammered out]] a smaller first order after three hard reviews. | negotiation |
| w565 | flesh out | A | The outline is fine. Now [[flesh out]] the night-shift plan. | The outline is fine. Now [[flesh out]] the renewal plan. | customer renewal |
| w565 | flesh out | B1 | We should [[flesh out]] who covers Thursday before the client note. | We should [[flesh out]] who covers the IC meeting before the client note. | investment discussion |
| w565 | flesh out | B2 | The pause is agreed. Next we [[flesh out]] the training dates. | The pause is agreed. Next we [[flesh out]] the onboarding dates. | hiring and organization |
| w565 | flesh out | B3 | Do not [[flesh out]] a June story while the owner is still unnamed. | Do not [[flesh out]] a term-sheet story while the owner is still unnamed. | negotiation |
| w565 | flesh out | B5 | If we [[flesh out]] the handoff now, Friday's review can stay short. | If we [[flesh out]] the permission review now, Friday's meeting can stay short. | product and technical reviews |
| w566 | zero in on | A | Let's [[zero in on]] the night-shift gap. | Let's [[zero in on]] the renewal gap. | negotiation |
| w566 | zero in on | B1 | The review finally [[zeroed in on]] the unnamed owner. | The review finally [[zeroed in on]] the unnamed owner. | hiring and organization |
| w566 | zero in on | B2 | If we [[zero in on]] Thursday, the rest of the deck can wait. | If we [[zero in on]] the IC meeting, the rest of the deck can wait. | investment discussion |
| w566 | zero in on | B3 | Do not [[zero in on]] the screen and miss the handoff. | Do not [[zero in on]] the screen and miss the permission review. | product and technical reviews |
| w566 | zero in on | B4 | The interviews [[zeroed in on]] training, not on the tool. | The interviews [[zeroed in on]] the nurse workflow, not on the tool. | interviews and expert conversations |
| w567 | grapple with | A | We are still [[grappling with]] who owns the night shift. | We are still [[grappling with]] who owns the permission review. | product and technical reviews |
| w567 | grapple with | B1 | The team has been [[grappling with]] the same handoff for three weeks. | The team has been [[grappling with]] the same approval path for three weeks. | hiring and organization |
| w567 | grapple with | B2 | Do not pretend we have solved it. We are still [[grappling with]] coverage. | Do not pretend we have solved it. We are still [[grappling with]] the permission review. | product and technical reviews |
| w567 | grapple with | B3 | Support is [[grappling with]] two launches and one uncovered Thursday. | The account team is [[grappling with]] two renewals and one uncovered partner meeting. | customer renewal |
| w568 | contend with | A | Support has to [[contend with]] an uncovered night shift. | The account team has to [[contend with]] a renewal at risk. | negotiation |
| w568 | contend with | B1 | The second office must [[contend with]] the same training gap. | The second hire must [[contend with]] the same first-month gap. | hiring and organization |
| w568 | contend with | B2 | We are [[contending with]] a client who already heard June. | We are [[contending with]] a client who already heard a term-sheet date. | negotiation |
| w568 | contend with | B3 | Do not ignore what operators [[contend with]] after the screen changes. | Do not ignore what the nurses [[contend with]] after the screen changes. | interviews and expert conversations |
| w568 | contend with | B4 | The night lead is [[contending with]] tickets and a missing checklist. | The account lead is [[contending with]] tickets and a missing approval path. | customer renewal |
| w568 | contend with | B5 | If we expand now, both sites will [[contend with]] the same thin coverage. | If we expand now, both hospitals will [[contend with]] the same thin account coverage. | customer renewal |
| w569 | plugged in | A | She's very [[plugged in]] to the local operator community. | She's very [[plugged in]] to the local buyer community. | interviews and expert conversations |
| w569 | plugged in | B2 | He is [[plugged in]] enough to know which date support will actually accept. | He is [[plugged in]] enough to know which date counsel will actually accept. | negotiation |
| w569 | plugged in | B3 | If you are not [[plugged in]] to that office, do not speak for them. | If you are not [[plugged in]] to that neighborhood, do not speak for the parents. | everyday life |
| w569 | plugged in | B5 | Stay [[plugged in]] to the operators, not only to the steering group. | Stay [[plugged in]] to the buyers, not only to the steering group. | customer renewal |
| w570 | comprehend | B1 | The client does not [[comprehend]] how thin Thursday's coverage is. | The client does not [[comprehend]] how thin the IC prep is. | investment discussion |
| w570 | comprehend | B2 | If sales cannot [[comprehend]] the training load, they will keep promising June. | If sales cannot [[comprehend]] the permission-review load, they will keep promising a term sheet. | product and technical reviews |
| w570 | comprehend | B5 | We need operators to [[comprehend]] the new checklist, not just receive it. | We need buyers to [[comprehend]] the new approval path, not just receive it. | customer renewal |
| w571 | surface area | B2 | Opening a second office doubles the [[surface area]] support has to watch. | Opening a second hospital doubles the [[surface area]] the account team has to watch. | customer renewal |
| w571 | surface area | B3 | Keep the pilot's [[surface area]] small until the handoff is real. | Keep the trial's [[surface area]] small until the permission review is real. | product and technical reviews |
| w572 | quest | A | This is a [[quest]] for a handoff operators will actually use. | This is a [[quest]] for a renewal path buyers will actually use. | negotiation |
| w572 | quest | B2 | Their [[quest]] to rebuild trust started with a quieter launch. | Their [[quest]] to rebuild trust started with a smaller first order. | negotiation |
| w572 | quest | B4 | The team's [[quest]] for one owner is what Friday's review is about. | The team's [[quest]] for one owner is what the IC meeting is about. | hiring and organization |
| w572 | quest | B5 | A [[quest]] for cleaner slides will not cover Thursday. | A [[quest]] for cleaner slides will not cover the IC meeting. | investment discussion |
| w573 | be slated to | B2 | The second office [[is slated to]] open after training, not before. | The second hire [[is slated to]] start after onboarding, not before. | hiring and organization |
| w573 | be slated to | B5 | Support [[is slated to]] join, so do not lock June without them. | Counsel [[is slated to]] join, so do not lock a term sheet without them. | negotiation |
| w574 | rhetoric | B2 | Listen to the [[rhetoric]] in the client note, then check Thursday. | Listen to the [[rhetoric]] in the client note, then check the IC meeting. | investment discussion |
| w574 | rhetoric | B3 | The launch [[rhetoric]] sounded certain. The logs did not. | The term-sheet [[rhetoric]] sounded certain. The notes did not. | negotiation |
| w574 | rhetoric | B4 | I care less about the [[rhetoric]] and more about who owns the handoff. | I care less about the [[rhetoric]] and more about who owns the renewal. | customer renewal |
| w574 | rhetoric | B5 | Public [[rhetoric]] about a quieter rollout still has to match the calendar. | Public [[rhetoric]] about a smaller first order still has to match the calendar. | negotiation |
| w575 | societal cohesion | B4 | Leaders asked whether the rollout would help or hurt [[societal cohesion]]. | Leaders asked whether the new hiring plan would help or hurt [[societal cohesion]]. | hiring and organization |

## Operations-story candidates left unchanged

| Card | Slot | Term | Sentence | Reason |
| --- | --- | --- | --- | --- |
| w008 | B5 | burn rate | The board asked whether the [[burn rate]] still falls if we open a second office. | One-off investing question about opening another office, not the looping night-shift / handoff / June story. |
| w243 | B4 | deteriorate | Night-shift response times [[deteriorated]] after they outsourced the desk. | One-off outsourcing example. Night shift is a real operations detail here, not the repeated office-launch story. |
| w283 | B3 | path to profitability | Cutting the second office is part of their [[path to profitability]], and it is specific. | One-off cost-cutting example in an investing card. |
| w288 | B3 | incremental | Hiring one seller is [[incremental]]; opening a second office is a different decision. | One-off contrast between a hire and an office opening. |
| w291 | B1 | sticky | A [[sticky]] workflow is one the night shift complains about when it goes down. | One-off product scene about a workflow people rely on overnight. |
| w322 | B2 | concentration risk | I will not add while [[concentration risk]] is this high and the plant has no second site. | One-off plant concentration-risk example. |
| w369 | B1 | qualified | Support is [[qualified]]. We proceed only if the open questions are listed. | 'Support' here means backing for a decision, not the customer-support desk in the operations story. |
| w374 | B2 | far-fetched | One angry email is a [[far-fetched]] account of why the launch slipped. | Generic launch slip, not the June / office story. |
| w377 | B5 | irreversible | Tell me which choices are [[irreversible]] before Thursday. | Thursday is only a weekday deadline. |
| w382 | B2 | granular | A [[granular]] split by site showed the delay sitting in one city. | Ordinary multi-site split, not the second-site launch story. |
| w383 | A | qualify | Let me [[qualify]] that. Only the first site. | Short qualifier about scope, not the looping site story. |
| w385 | B3 | reframe | She [[reframed]] the delay as protecting the launch, not as drift. | Generic launch delay. |
| w393 | B3 | surface | She [[surfaced]] the staffing gap without making it personal. | Generic staffing gap. |
| w398 | A | crux | The [[crux]] is whether we can support it after launch. | 'Support' is the verb, not the support desk. |
| w412 | B5 | corollary | The [[corollary]] of waiting for a second source is that Thursday may move. | Thursday is a calendar date. |
| w413 | B3 | this brings us to | [[This brings us to]] the changes you wanted after the site visit. | Ordinary customer site visit. |
| w414 | B1 | before we move on | [[Before we move on]], these three cities are the whole pilot. | Customer pilot scope, not the office / night-shift story. |
| w414 | B3 | before we move on | [[Before we move on]], does Thursday still work for your team? | Thursday is a meeting day. |
| w414 | B5 | before we move on | [[Before we move on]], Maya still needs a yes on the office move. | One-off office move. |
| w415 | B3 | the short answer is | [[The short answer is]] your staff will see the new screens next week. | Customer onboarding one-off. |
| w418 | B1 | I'll come back to that | [[I'll come back to that]] when we get to the rollout. | Presentation transition, not the looping launch story. |
| w419 | B1 | what I'm trying to get at is | [[What I'm trying to get at is]] every office should share one inbox. | One-off inbox process. |
| w421 | B1 | the upshot is | [[The upshot is]] the launch can stay on the date we already showed you. | Generic launch date. |
| w422 | B3 | that said | We can meet Thursday. [[That said]], the workshop should stay at your office. | One-off meeting logistics. |
| w423 | B1 | unless I'm missing something | [[Unless I'm missing something]], those three cities are the whole pilot. | Customer pilot scope. |
| w424 | B3 | happy to go deeper if useful | I can leave the training there. [[Happy to go deeper if useful]]. | Presentation section on training, not the operator-training loop. |
| w426 | B2 | does that answer your question? | [[Does that answer your question]] about training, or should I open the schedule? | Q&A about a training schedule. |
| w426 | B4 | does that answer your question? | [[Does that answer your question]] on the rollout, or is the date the real worry? | Q&A about a rollout date. |
| w473 | B5 | that cuts both ways | [[That cuts both ways]]. Waiting for more interviews improves the judgment and moves Thursday. | Thursday is a calendar date after more interviews. |
| w573 | A | be slated to | The product [[is slated to]] launch in March. | Generic product launch month. |
| w573 | B3 | be slated to | If legal [[is slated to]] read the exception Friday, do not send the note Thursday. | Thursday is a calendar date. |
| w576 | B5 | manufacturing powerhouse | The visit made sense because the site is a [[manufacturing powerhouse]] for that component. | Factory site, not the second-office launch story. |
| w001 | B5 | circle back | The recruiter promised to [[circle back]] after the hiring panel votes on Thursday. | Hiring panel on Thursday, a natural one-off. |
| w273 | A | sync up | Can we [[sync up]] before IC on Thursday? | IC meeting on Thursday, a natural one-off. |
| w051 | B4 | contingent on | The offer is [[contingent on]] a background check and a June start. | June start date on a job offer. |
| w307 | B1 | preclude | Exclusivity through June [[preclude]]s a conversation with the other bidder. | June as a contract end month. |
| w328 | B4 | working assumption | The [[working assumption]] on close is June; slip it and the cash math changes. | June close assumption in an investing card. |

