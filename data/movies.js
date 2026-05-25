// DIMENSIONS (in order):
// [Pacing, BGM, Emotional Payoff, Story Logic, Hero vs Content, Character Depth, Relationship Focus, Climax Satisfaction, Director Trust, Emotional Authenticity]
//
// SCORING LOGIC:
// Pacing:         1 = breakneck/commercial  →  5 = slow burn, patient
// BGM:            1 = music is incidental   →  5 = music IS the film
// Emotional:      1 = pure fun/masala       →  5 = life-shifting, stays with you
// Logic:          1 = full of holes/doesn't matter  →  5 = airtight, logic is foundation
// Hero vs Content:1 = pure star vehicle     →  5 = story > star, unknown faces ok
// Character:      1 = cool/stylish surface  →  5 = deeply human, specific pain
// Relationship:   1 = romance               →  5 = any relationship written with truth (breadth + depth)
// Climax:         1 = fine with open ending →  5 = needs full resolution/closure
// Director Trust: 1 = hero-driven pick      →  5 = director's vision books the ticket
// Authenticity:   1 = grand/escapist/stylized → 5 = hyper-real, feels like someone lived it

const movies = [

  // ── ORIGINAL 20 ───────────────────────────────────────────────────────────────

  // LEO
  // Pacing: Relentless Lokesh action. No slow moments. → 1
  // BGM: Anirudh has moments (airport scene) but BGM is hype-tool, not soul → 3
  // Emotional: Spectacle over substance. Emotion is surface. → 1
  // Logic: Plot holes are load-bearing walls → 1
  // Hero: 100% Vijay star machine → 1
  // Character: Style over depth. No one lingers. → 1
  // Relationship: Father-son hinted but underdeveloped → 2
  // Climax: Has a resolution but it means nothing emotionally → 3
  // Director: Lokesh's name carries weight → 3
  // Authenticity: Completely stylized, Miami sequence etc → 1
  { title: "Leo",                           tmdbId: 949229,  scores: [1, 3, 1, 1, 1, 1, 2, 3, 3, 1] },

  // RATSASAN
  // Pacing: Builds well — tense, not rushed → 4
  // BGM: Ghibran serves the thriller but doesn't transcend it → 3
  // Emotional: Strong thriller payoff — Arun's obsession, the grief of victims → 4
  // Logic: One of the tightest screenplays in Tamil thriller space → 5
  // Hero: Vishnu Vishal not a huge draw — story pulls you in → 5
  // Character: Arun + the antagonist — both live in your head → 4
  // Relationship: Minimal romance, mostly solo hero chase → 2
  // Climax: Fully, deeply resolved. One of the best endings → 5
  // Director: Ramkumar became a name because of this film → 5
  // Authenticity: Grounded, realistic police procedural → 5
  { title: "Ratsasan",                      tmdbId: 412862,  scores: [4, 3, 4, 5, 5, 4, 2, 5, 5, 5] },

  // SOORARAI POTTRU
  // Pacing: Brisk but unhurried — some slower stretches → 3
  // BGM: GV Prakash's "Veyyon Silli" etc carry emotional weight → 4
  // Emotional: Deeply inspiring — stays with you long after → 5
  // Logic: Based on real events — grounded and mostly airtight → 4
  // Hero: Suriya is a star but the story earns its place → 4
  // Character: Nedumaaran AND Sumathi — both deeply human → 5
  // Relationship: Wife-husband partnership is very central and beautifully written → 4
  // Climax: Cathartic, fully earned resolution → 5
  // Director: Sudha Kongara's craft is clearly the vision → 5
  // Authenticity: Real person's story — specific and grounded → 5
  { title: "Soorarai Pottru",               tmdbId: 595228,  scores: [3, 4, 5, 4, 4, 5, 4, 5, 5, 5] },

  // THIRUCHITRAMBALAM
  // Pacing: Leisurely slice-of-life — breathes without dragging → 4
  // BGM: Anirudh is deeply woven into the fabric of this film → 5
  // Emotional: Quietly devastating in moments — deeply felt → 5
  // Logic: Some convenience in plotting (flashback revelations) → 2
  // Hero: Dhanush is a star but Thiru is story-first → 4
  // Character: Thiru, Shanthi, Anand — all richly drawn → 5
  // Relationship: Friendship, romance, family — all written with care → 5
  // Climax: Warm, earned resolution — satisfying → 4
  // Director: Mithran R Jawahar has a distinctive sensibility here → 4
  // Authenticity: Very real, Chennai slice of life — specific and true → 5
  { title: "Thiruchitrambalam",             tmdbId: 858067,  scores: [4, 5, 5, 2, 4, 5, 5, 4, 4, 5] },

  // 96
  // Pacing: Achingly slow — pauses, silences, memory → 5
  // BGM: Govind Vasantha's score IS this film. Without it, 96 doesn't exist → 5
  // Emotional: One of the few Tamil films that actually shifts something → 5
  // Logic: Simple story, nothing illogical — just internally consistent → 2
  //         (not 1 — the film isn't illogical, it just doesn't need complex logic)
  // Hero: Vijay Sethupathi completely disappears into Ram → 5
  // Character: Both leads are fully realized, specific, aching → 5
  // Relationship: Fundamentally a romance — one singular love → 1
  // Climax: Open, unresolved. They part. Nothing is fixed. → 2
  //         (suits viewers who are fine with open endings — score 2)
  // Director: C. Prem Kumar made this film exist — it's entirely his vision → 5
  // Authenticity: So specific it feels like someone's actual memory → 5
  { title: "96",                            tmdbId: 441717,  scores: [5, 5, 5, 2, 5, 5, 1, 2, 5, 5] },

  // VIKRAM VEDHA
  // Pacing: Methodical thriller structure — measured, not slow → 3
  // BGM: Sam CS does good work but it's functional, not foregrounded → 3
  // Emotional: Engaging morally but not emotionally devastating → 3
  // Logic: Very tight screenplay — the non-linear structure holds → 5
  // Hero: Both Madhavan and Vijay Sethupathi are draws — story and star → 4
  // Character: Vedha is one of Tamil cinema's great villain-heroes → 5
  // Relationship: Male adversary-respect dynamic — not romance → 2
  // Climax: Fully resolved — the question IS answered → 5
  // Director: Pushkar-Gayathri are a known craft commodity → 5
  // Authenticity: Gritty crime world — grounded but stylized → 4
  { title: "Vikram Vedha",                  tmdbId: 432139,  scores: [3, 3, 3, 5, 4, 5, 2, 5, 5, 4] },

  // PARIYERUM PERUMAL
  // Pacing: Measured, unhurried — weight in every scene → 5
  // BGM: Santhosh Narayanan adds layers without overpowering → 4
  // Emotional: One of the most quietly devastating Tamil films made → 5
  // Logic: Caste violence portrayed with unflinching accuracy → 4
  // Hero: Kathir is unknown — the story is the whole point → 5
  // Character: Jo, PP, Anand — all people you feel you know → 5
  // Relationship: Friendship/love that cuts through caste barriers — specific → 3
  // Climax: Cathartic but the wound doesn't fully heal — 4 (not 5)
  //         Caste isn't solved; there's bittersweet resolution → 4
  // Director: Mari Selvaraj's debut announced a major filmmaker → 5
  // Authenticity: Feels lived-in — specific geography, specific pain → 5
  { title: "Pariyerum Perumal",             tmdbId: 462718,  scores: [5, 4, 5, 4, 5, 5, 3, 4, 5, 5] },

  // JAILER
  // Pacing: Commercial but somewhat sluggish — not quite breakneck → 2
  // BGM: Anirudh provides hype BGM — functional commercial → 3
  // Emotional: Some family emotion but mostly entertainment → 2
  // Logic: Full of convenient plot devices → 1
  // Hero: 100% Rajinikanth vehicle → 1
  // Character: Very surface — Rajini charm carries all → 1
  // Relationship: Father-son thread present → 3
  // Climax: Has commercial resolution → 3
  // Director: Nelson is a style director, not a vision director → 2
  // Authenticity: Very stylized, not meant to feel real → 1
  { title: "Jailer",                        tmdbId: 937020,  scores: [2, 3, 2, 1, 1, 1, 3, 3, 2, 1] },

  // AMARAN
  // Pacing: Steady — emotional rhythm, not dragging → 3
  // BGM: GV Prakash's score is central and deeply emotional → 5
  // Emotional: War + love + sacrifice — deeply moving → 5
  // Logic: Based on Mukund Varadarajan's real life — grounded → 4
  // Hero: Sivakarthikeyan transforms — but story-driven → 4
  // Character: Mukund and Indhu are beautifully human → 5
  // Relationship: Wife-husband + military brotherhood — both central → 4
  // Climax: Earned, cathartic, complete → 5
  // Director: Rajkumar Periasamy — distinct restrained vision → 4
  // Authenticity: Real events — specific, true, grounded → 5
  { title: "Amaran",                        tmdbId: 1184918, scores: [3, 5, 5, 4, 4, 5, 4, 5, 4, 5] },

  // KAITHI
  // Pacing: Relentless real-time — barely breathes → 1
  // BGM: Govind Vasantha's electronic score is excellent and tense → 4
  // Emotional: Genre satisfaction — the father-daughter thread adds warmth → 3
  // Logic: Contained single-night premise, airtight structure → 5
  // Hero: Story-first — Dilli's backstory matters → 5
  // Character: Dilli is a quietly layered protagonist → 4
  // Relationship: Daughter thread is present but thin — score 2 → 2
  // Climax: Fully resolved — Dilli reaches his daughter → 4
  // Director: Lokesh Kanagaraj's clean controlled direction → 5
  // Authenticity: Grounded — one real night, real stakes → 4
  { title: "Kaithi",                        tmdbId: 587030,  scores: [1, 4, 3, 5, 5, 4, 2, 4, 5, 4] },

  // SUPER DELUXE
  // Pacing: Sprawling — four tracks, not slow burn — electric and varied → 4
  // BGM: Yuvan's score is distinctive and adds mood → 4
  // Emotional: Shifts something deep — Shilpa's arc, Leela's arc → 5
  // Logic: Layered interlocking narratives — quite logical → 4
  // Hero: Completely content-driven — no star is "the hero" → 5
  // Character: Among the most complex characters in Tamil cinema → 5
  // Relationship: Every type — father-child, married couple, teenage love → 5
  // Climax: Multiple satisfying resolutions → 4
  // Director: Thiagarajan Kumararaja — every frame is authored → 5
  // Authenticity: Surreal at times but emotionally very real → 4
  { title: "Super Deluxe",                  tmdbId: 432011,  scores: [4, 4, 5, 4, 5, 5, 5, 4, 5, 4] },

  // KADAISI VIVASAYI
  // Pacing: Documentary-like patience — breathes like actual life → 5
  // BGM: Minimal — ambient and sparse, intentionally so → 2
  // Emotional: Quietly profound — takes time but lands deep → 4
  // Logic: Observational realism — internally consistent → 3
  // Hero: Non-professional actor, unknown faces — pure content → 5
  // Character: Mayandi is one of Tamil cinema's great unsung portraits → 5
  // Relationship: Old man + young man — parental/mentorial connection → 3
  // Climax: Contemplative, open — not fully resolved → 3
  // Director: M. Manikandan's patient vision is the whole film → 5
  // Authenticity: Feels like documentary truth — hyper-specific → 5
  { title: "Kadaisi Vivasayi",              tmdbId: 613703,  scores: [5, 2, 4, 3, 5, 5, 3, 3, 5, 5] },

  // VADA CHENNAI
  // Pacing: Epic gangster rhythm — slow and deliberate → 5
  // BGM: Santhosh Narayanan — atmospheric, adds layers of dread → 5
  // Emotional: Political + personal — complex and deep → 4
  // Logic: Dense but coherent — non-linear done right → 4
  // Hero: Dhanush as character actor — story-first → 5
  // Character: Every character has a life beyond the screen → 5
  // Relationship: Brotherhood, loyalty, political ties — complex → 4
  // Climax: It's Part 1 — deliberately unresolved → 2
  // Director: Vetrimaaran — Tamil cinema's most consistent auteur → 5
  // Authenticity: North Chennai — specific geography, culture, pain → 5
  { title: "Vada Chennai",                  tmdbId: 410331,  scores: [5, 5, 4, 4, 5, 5, 4, 2, 5, 5] },

  // MASTER
  // Pacing: Commercial energy — some sluggish stretches → 2
  // BGM: Anirudh at his commercial peak — "Vaathi Coming" etc → 4
  // Emotional: Some emotion (children, JD's arc) but mostly entertainment → 3
  // Logic: Several logic leaps in the plot → 2
  // Hero: Thalapathy Vijay is clearly the draw → 2
  // Character: JD has layers; Bhavani is memorable → 3
  // Relationship: Teacher-student connection — somewhat central → 3
  // Climax: Commercial resolution — satisfying enough → 4
  // Director: Lokesh Kanagaraj adds craft to the commercial shell → 4
  // Authenticity: Stylized commercial world → 2
  { title: "Master",                        tmdbId: 626392,  scores: [2, 4, 3, 2, 2, 3, 3, 4, 4, 2] },

  // IRAIVI
  // Pacing: Slow, layered — marinated in mood → 5
  // BGM: Santhosh Narayanan — distinctive and atmospheric → 4
  // Emotional: Women's pain rendered with rare honesty → 4
  // Logic: Character-driven — internally logical → 3
  // Hero: No conventional hero — entirely ensemble-driven → 5
  // Character: The women of Iraivi are some of Tamil cinema's best → 5
  // Relationship: Marriage, infidelity, jealousy — deeply complex → 5
  // Climax: Melancholic, unresolved — women walk away → 2
  // Director: Karthik Subbaraj — auteur's fingerprints everywhere → 5
  // Authenticity: Raw, specific, painful truth → 5
  { title: "Iraivi",                        tmdbId: 369094,  scores: [5, 4, 4, 3, 5, 5, 5, 2, 5, 5] },

  // ENTHIRAN
  // Pacing: Commercial — big setpieces but paced for mass → 2
  // BGM: AR Rahman — iconic, especially "Kilimanjaro" etc → 5
  // Emotional: Some emotion (Chitti's love) but mostly spectacle → 3
  // Logic: Sci-fi logic bends — doesn't hold up to scrutiny → 2
  // Hero: 100% Rajinikanth vehicle — dual role showcase → 1
  // Character: Chitti is memorable for charisma, not depth → 3
  // Relationship: Romance between Chitti and Sana → 1
  // Climax: Commercial resolution — Shankar delivers → 4
  // Director: Shankar known for spectacle — it IS his vision → 3
  // Authenticity: Fantasy/sci-fi world — not meant to be real → 1
  { title: "Enthiran",                      tmdbId: 148284,  scores: [2, 5, 3, 2, 1, 3, 1, 4, 3, 1] },

  // KAAKA MUTTAI
  // Pacing: Real-time childhood rhythm — never rushed → 5
  // BGM: Minimal — natural sound design is the music → 2
  // Emotional: Tender and devastating — children's longing is universal → 4
  // Logic: Observational realism — airtight → 4
  // Hero: Real children, unknown faces — pure content → 5
  // Character: The two boys are deeply specific and true → 5
  // Relationship: Brotherhood — specific sibling bond → 4
  // Climax: Open, bittersweet — not fully resolved → 3
  // Director: M Manikandan's careful humanism is the entire film → 5
  // Authenticity: Slum life captured with documentary precision → 5
  { title: "Kaaka Muttai",                  tmdbId: 264038,  scores: [5, 2, 4, 4, 5, 5, 4, 3, 5, 5] },

  // MERSAL
  // Pacing: Commercial — moderate speed → 2
  // BGM: Anirudh — good commercial score → 4
  // Emotional: Surface emotional moments in three tracks → 2
  // Logic: Three-hero concept requires you to not ask questions → 1
  // Hero: 100% Vijay triple-role showcase → 1
  // Character: Very surface-level in all three avatars → 2
  // Relationship: Some family thread → 2
  // Climax: Commercial resolution → 3
  // Director: Atlee — commercial craft, no deeper vision → 2
  // Authenticity: Fantasy/stylized — not real → 1
  { title: "Mersal",                        tmdbId: 456287,  scores: [2, 4, 2, 1, 1, 2, 2, 3, 2, 1] },

  // KARNAN
  // Pacing: Epic, rhythmic — like a folk ballad → 4
  // BGM: Santhosh Narayanan — one of his masterworks → 5
  // Emotional: Profound political rage AND tenderness → 5
  // Logic: Grounded in real caste oppression logic → 4
  // Hero: Dhanush disappears into Karnan — story owns it → 5
  // Character: Karnan is mythic and human simultaneously → 5
  // Relationship: Community solidarity — collective love → 4
  // Climax: Cathartic, complete — the fight is fought → 5
  // Director: Mari Selvaraj — among Tamil cinema's most essential voices → 5
  // Authenticity: Specific village, specific oppression, specific bodies → 5
  { title: "Karnan",                        tmdbId: 680652,  scores: [4, 5, 5, 4, 5, 5, 4, 5, 5, 5] },

  // OH MANAPENNE
  // No significant changes — average across the board
  { title: "Oh Manapenne",                  tmdbId: 884000,  scores: [3, 3, 3, 2, 3, 3, 1, 4, 2, 4] },

  // ── NEW 30 ────────────────────────────────────────────────────────────────────

  // BIGIL
  // Pacing: Commercial sports energy — not leisurely → 2
  // BGM: Anirudh's signature hype score → 4
  // Emotional: Sports emotion + some family thread → 3
  // Logic: Convenient villain setup → 2
  // Hero: 100% Thalapathy Vijay — dual role showcase → 1
  // Character: Some warmth in women's team — decent → 3
  // Relationship: Team solidarity + father-son → 4
  // Climax: Commercial sports resolution — satisfying enough → 4
  // Director: Atlee commercial craft → 3
  // Authenticity: Stylized sports world → 2
  { title: "Bigil",                         tmdbId: 563309,  scores: [2, 4, 3, 2, 1, 3, 4, 4, 3, 2] },

  // GHILLI
  // Pacing: Breakneck masala — never sits still → 1
  // BGM: Vidyasagar — functional commercial score → 2
  // Emotional: Pure fun and mass entertainment → 1
  // Logic: Logic is the enemy of Ghilli → 1
  // Hero: 100% Vijay — that's all this is → 1
  // Character: Absolutely surface level → 1
  // Relationship: Romance — simple, functional → 1
  // Climax: Mass commercial resolution → 3
  // Director: Dharani — commercial mass director → 2
  // Authenticity: Fantasy action world → 1
  { title: "Ghilli",                        tmdbId: 63647,   scores: [1, 2, 1, 1, 1, 1, 1, 3, 2, 1] },

  // THUPPAKKI
  // No change — accurately calibrated
  { title: "Thuppakki",                     tmdbId: 143010,  scores: [2, 3, 3, 3, 2, 3, 2, 4, 3, 3] },

  // MANKATHA
  // Pacing: Stylish heist rhythm — watchable, not slow → 3
  // BGM: Yuvan's style is strong here — adds considerable mood → 4
  // Emotional: Style over depth — entertaining more than moving → 2
  // Logic: Heist logic — quite tight for Tamil commercial film → 4
  // Hero: Ajith + ensemble — star but also story → 2
  // Character: Vinayak Mahadevan is an interesting antihero → 3
  // Relationship: Betrayal and greed — friendship under strain → 2
  // Climax: Resolved — heist plays out → 3
  // Director: Venkat Prabhu — stylish commercial director → 3
  // Authenticity: Stylized crime world → 3
  { title: "Mankatha",                      tmdbId: 76788,   scores: [3, 4, 2, 4, 2, 3, 2, 3, 3, 3] },

  // VARISU
  // No significant changes
  { title: "Varisu",                        tmdbId: 835017,  scores: [3, 4, 3, 2, 1, 3, 3, 4, 2, 3] },

  // BEAST
  // Pacing: Chaotic and fast — barely coherent → 1
  // BGM: Anirudh — commercial, nothing special → 3
  // Emotional: Close to zero emotional depth → 1
  // Logic: Complete absence of logic → 1
  // Hero: 100% Thalapathy Vijay → 1
  // Character: Absolutely surface → 1
  // Relationship: Essentially none → 1
  // Climax: Barely resolves → 2
  // Director: Nelson — style director → 2
  // Authenticity: Completely fantasy → 1
  { title: "Beast",                         tmdbId: 800383,  scores: [1, 3, 1, 1, 1, 1, 1, 2, 2, 1] },

  // PERANBU
  // No change — accurately calibrated
  { title: "Peranbu",                       tmdbId: 412865,  scores: [5, 3, 5, 4, 5, 5, 3, 4, 5, 5] },

  // VISARANAI
  // Pacing: Intense — not fast, but relentless pressure → 4
  // BGM: Minimal, raw — sparse sound design, not a scored film → 2
  // Emotional: Gut-wrenching, deeply disturbing — transformative → 5
  // Logic: System violence portrayed with terrifying accuracy → 5
  // Hero: Non-stars — completely content-driven → 5
  // Character: Four men whose fear becomes your fear → 5
  // Relationship: Male solidarity under extreme duress → 2
  // Climax: Bleak, gut-punch — not resolved, system wins → 3
  // Director: Vetrimaaran — complete auteur control → 5
  // Authenticity: Documentary-level truth — specific and raw → 5
  { title: "Visaranai",                     tmdbId: 372226,  scores: [4, 2, 5, 5, 5, 5, 2, 3, 5, 5] },

  // JAI BHIM
  // No change — accurately calibrated
  { title: "Jai Bhim",                      tmdbId: 855400,  scores: [4, 4, 5, 5, 5, 5, 3, 5, 5, 5] },

  // MANDELA
  // No change — accurately calibrated
  { title: "Mandela",                       tmdbId: 806067,  scores: [4, 3, 4, 3, 5, 4, 4, 4, 5, 5] },

  // SARPATTA PARAMBARAI
  // No change — accurately calibrated (BGM is excellent, 4 is acceptable)
  { title: "Sarpatta Parambarai",           tmdbId: 796011,  scores: [4, 4, 4, 4, 5, 5, 4, 4, 5, 5] },

  // KOOZHANGAL (PEBBLES)
  // Pacing: Extremely patient — walks at the child's pace → 5
  // BGM: Minimal — real sound design, no score → 2
  // Emotional: Quietly devastating — child's silent endurance → 5
  // Logic: Observational realism — internally consistent → 4
  // Hero: Unknown children — pure content → 5
  // Character: The boy's endurance is unforgettable → 5
  // Relationship: Father-child — distant, painful → 3
  // Climax: Open/ambiguous — the boy keeps walking → 3
  // Director: PS Vinothraj — unmistakable vision → 5
  // Authenticity: Feels lived — dust, heat, real bodies → 5
  { title: "Koozhangal",                    tmdbId: 778660,  scores: [5, 2, 5, 4, 5, 5, 3, 3, 5, 5] },

  // MAANAGARAM
  // Pacing: Urban intersecting stories — steady → 4
  // BGM: Decent functional score → 3
  // Emotional: City loneliness and connection — resonant → 4
  // Logic: Multiple tracks that interlock well → 4
  // Hero: Ensemble, no star — pure content → 5
  // Character: Characters feel like real Chennai people → 4
  // Relationship: Varied urban connections — broad → 4
  // Climax: Some threads resolve, some don't — moderate → 3
  // Director: Sri is a new voice — distinct but establishing → 4
  // Authenticity: Chennai streets captured honestly → 5
  { title: "Maanagaram",                    tmdbId: 796011,  scores: [4, 3, 4, 4, 5, 4, 4, 3, 4, 5] },

  // NADUVULA KONJAM PAKKATHA KAANOM
  // Pacing: Breezy comedy rhythm → 3
  // BGM: Light, minimal → 2
  // Emotional: Warmly emotional — memory loss + friendship → 4
  // Logic: Grounded premise — real medical situation → 3
  // Hero: Ensemble cast, semi-known — story driven → 4
  // Character: Group dynamics feel genuinely real → 4
  // Relationship: FRIENDSHIP at center — group of friends → 2 (NOT 4/siblings)
  // Climax: Warm resolution → 3
  // Director: Maruthu Pandian — grounded debut → 4
  // Authenticity: Very realistic — feels like real people → 5
  { title: "Naduvula Konjam Pakkatha Kaanom", tmdbId: 146582, scores: [3, 2, 4, 3, 4, 4, 2, 3, 4, 5] },

  // KAADHAL
  // Pacing: Measured — real-time romance → 4
  // BGM: Joshua Sridhar — emotionally strong score → 4
  // Emotional: Raw, gutting — real incident → 5
  // Logic: Based on true story — very grounded → 4
  // Hero: Unknown faces — pure content (Bharath was new) → 5
  // Character: Murugan and Kalaiselvi — painfully real → 5
  // Relationship: Pure romance — dangerous love → 1
  // Climax: Tragic, dark — not "satisfying" in conventional sense → 3
  // Director: Balaji Sakthivel — clear humanist voice → 5
  // Authenticity: Real incident — specific caste violence → 5
  { title: "Kaadhal",                       tmdbId: 79789,   scores: [4, 4, 5, 4, 5, 5, 1, 3, 5, 5] },

  // VINNAITHAANDI VARUVAAYAA
  // Pacing: Romantic rhythm — some slow sections → 4
  // BGM: AR Rahman — absolutely central, "Aaromale" etc → 5
  // Emotional: Deeply felt — longing and loss → 5
  // Logic: Some questionable persistence in pursuit — bends credibility → 2
  // Hero: Simbu + story together → 4
  // Character: Karthik and Jessie feel human, specifically drawn → 4
  // Relationship: Pure romance — singular love → 1
  // Climax: Airport scene — she doesn't come. Open and melancholic → 2
  // Director: Gautham Menon — completely his vision → 5
  // Authenticity: Urban Chennai/upper-middle-class — grounded → 4
  { title: "Vinnaithaandi Varuvaayaa",      tmdbId: 37941,   scores: [4, 5, 5, 2, 4, 4, 1, 2, 5, 4] },

  // MARYAN
  // Pacing: Adventure + romance rhythm → 3
  // BGM: AR Rahman — exceptional, "Nenje Ezhu" etc → 5
  // Emotional: Strongly emotional — survival and love → 4
  // Logic: Rescue arc has several stretches → 2
  // Hero: Dhanush is a draw but Maryan is also story-driven → 3
  // Character: Maryan and Panimalar are well-drawn → 4
  // Relationship: Romance — central love story → 1
  // Climax: Resolved — he comes back → 4
  // Director: Bharat Bala — artistic vision, not regular commercial → 4
  // Authenticity: Real-feeling romance, stylized action → 4
  { title: "Maryan",                        tmdbId: 191805,  scores: [3, 5, 4, 2, 3, 4, 1, 4, 4, 4] },

  // MOUNA RAGAM
  // No change — accurately calibrated
  { title: "Mouna Ragam",                   tmdbId: 82124,   scores: [4, 5, 5, 3, 4, 5, 1, 4, 5, 5] },

  // ROJA
  // No change — accurately calibrated
  { title: "Roja",                          tmdbId: 21463,   scores: [3, 5, 4, 3, 4, 4, 1, 4, 5, 4] },

  // ALAIPAYUTHEY
  // No change — accurately calibrated
  { title: "Alaipayuthey",                  tmdbId: 49035,   scores: [3, 5, 4, 3, 4, 4, 1, 3, 5, 4] },

  // IRUVAR
  // Pacing: Epic, slow — political biography scale → 5
  // BGM: AR Rahman + Ilayaraja — both contribute, layered and rich → 5
  // Emotional: Complex, deep political emotion → 4
  // Logic: Based on MGR/Karunanidhi — grounded historical logic → 4
  // Hero: Mohanlal+Prakash Raj as character actors — complete story focus → 5
  // Character: Both political leaders drawn with extraordinary complexity → 5
  // Relationship: Friendship/rivalry between two political giants → 3
  // Climax: Melancholic — one falls, one doesn't grieve enough → 3
  // Director: Mani Ratnam — one of his most ambitious films → 5
  // Authenticity: Political history — grounded in real Tamil Nadu → 4
  { title: "Iruvar",                        tmdbId: 49032,   scores: [5, 5, 4, 4, 5, 5, 3, 3, 5, 4] },

  // THANI ORUVAN
  // No change — accurately calibrated
  { title: "Thani Oruvan",                  tmdbId: 280165,  scores: [3, 3, 3, 4, 2, 4, 2, 4, 3, 3] },

  // MAANADU
  // Pacing: Time-loop action — engaging if not slow → 3
  // BGM: Yuvan is decent here but not standout → 3
  // Emotional: Engaging concept, moderate emotional pull → 3
  // Logic: Time-loop logic is tight and clever → 4
  // Hero: STR + story — concept-driven → 3
  // Character: Abdul is somewhat layered → 3
  // Relationship: Limited — political thriller → 2
  // Climax: Resolved — loop breaks → 4
  // Director: Venkat Prabhu — concept execution more than vision → 4
  // Authenticity: Stylized political world → 3
  { title: "Maanadu",                       tmdbId: 535156,  scores: [3, 3, 3, 4, 3, 3, 2, 4, 4, 3] },

  // IRUDHI SUTTRU
  // No change — accurately calibrated
  { title: "Irudhi Suttru",                 tmdbId: 357706,  scores: [4, 3, 4, 4, 4, 5, 3, 4, 5, 5] },

  // KO
  // No change — average in everything
  { title: "Ko",                            tmdbId: 63654,   scores: [3, 3, 3, 3, 3, 3, 2, 3, 3, 3] },

  // NAYAKAN
  // No change — accurately calibrated
  { title: "Nayakan",                       tmdbId: 29971,   scores: [5, 5, 5, 4, 4, 5, 3, 5, 5, 5] },

  // DOCTOR
  // No change — accurately calibrated
  { title: "Doctor",                        tmdbId: 673692,  scores: [2, 3, 2, 2, 2, 2, 1, 3, 3, 2] },

  // KABALI
  // No change — accurately calibrated
  { title: "Kabali",                        tmdbId: 366080,  scores: [3, 4, 3, 3, 2, 4, 3, 3, 4, 3] },

  // ANNAATTHE
  // Pacing: Sluggish commercial family drama → 2
  // BGM: D Imman — warm but commercial → 4
  // Emotional: Superficial family emotion → 2
  // Logic: Full of convenient plot devices → 1
  // Hero: 100% Rajini vehicle → 1
  // Character: Absolutely surface level → 1
  // Relationship: Sister-brother — centrally featured → 4
  // Climax: Commercial family resolution → 3
  // Director: Siva — pure mass commercial director → 1
  // Authenticity: Stylized rural world → 2
  { title: "Annaatthe",                     tmdbId: 752961,  scores: [2, 4, 2, 1, 1, 1, 4, 3, 1, 2] },

  // JOKER (Tamil 2016 - Raju Murugan)
  // No change — accurately calibrated
  { title: "Joker",                         tmdbId: 1519693, scores: [4, 3, 4, 3, 5, 4, 3, 4, 5, 5] },
];