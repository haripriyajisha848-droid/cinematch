# 🎬 CineMatch — Tamil Cinema Taste Fingerprint Engine

> *Tamil films matched to your taste — not the crowd's*

**Live Demo → [gentle-elf-4d3d8d.netlify.app](https://gentle-elf-4d3d8d.netlify.app)**

---

## What is CineMatch?

CineMatch is a psychographic recommendation engine built specifically for Tamil cinema.

Most recommendation systems — Netflix, Hotstar, JioCinema — recommend based on what's popular, what similar users watched, or your viewing history. They don't know *how* you experience a film. They don't know if you care more about BGM than story logic, or whether you need a satisfying ending to feel complete, or whether you follow directors more than heroes.

CineMatch asks a different question:

> *"What kind of viewer are you — and what kind of film do you need tonight?"*

It builds a personal **taste fingerprint** across 10 emotional dimensions, asks about your mood tonight, and matches you to Tamil films that suit **your specific preferences** — not the crowd's.

---

## Why I Built This

Tamil cinema has a massive, passionate audience — but no recommendation tool built specifically for it. Netflix lumps Tamil films into generic regional categories. IMDb ratings reflect global audiences who don't understand the cultural context. Your friends recommend based on their taste, not yours.

I wanted to build something that understood Tamil cinema deeply — the difference between a mass entertainer and a content-driven film, the role of BGM in emotional storytelling, the director vs hero debate that every Tamil film fan has argued about.

More importantly, I wanted to build something where **the intelligence layer was mine** — not a wrapper around someone else's API, but an engine I designed from the ground up based on real user research.

---

## How It Works

### Step 1 — Mood Filter
Before the quiz, the user picks their mood for tonight:
- 🍿 Switch off completely — pure entertainment
- 🥹 Feel something — emotionally ready
- 🧠 Think — give me something complex
- ⚡ Energy — something that fires me up
- 🫂 Comfort — something warm and familiar

Each mood applies a **bias vector** to the final matching scores. The same person with a different mood gets different recommendations — because that's how real humans work.

### Step 2 — 10-Question Taste Quiz
10 scenario-based questions that reveal the user's taste across 10 psychographic dimensions. Questions are deliberately indirect — instead of asking "do you like slow films?", they put the user in a real situation and ask how they'd react.

### Step 3 — Matching Algorithm
For every movie in the database, the engine calculates:

```
totalDiff = Σ |userScore[i] - movieScore[i]|  for i = 0 to 9

matchPercent = 100 - (totalDiff × 2.5)
```

Maximum possible difference across 10 dimensions (scores 1-5) is `10 × 4 = 40`.
So `40 × 2.5 = 100` — meaning the scale is always 0–100%. This was an intentional design decision to make match percentages intuitive.

Mood-adjusted scores are used for matching — so tonight's mood shifts which films bubble up without changing the underlying taste profile.

### Step 4 — Taste Profile
After the quiz, the engine generates a personal cinematic identity:
- A 4-6 word title (*"The Quiet Emotional Observer"*)
- A 2-sentence profile describing exactly who they are as a viewer
- 4 taste tags

Powered by Gemini API when available, with a local rule-based generator as fallback — so the app always works regardless of API availability.

### Step 5 — Results
Top 5 matched films with:
- Movie poster (TMDB API)
- IMDB rating
- Match percentage
- AI-generated explanation of why the top match suits their taste and mood

---

## The 10 Taste Dimensions

These dimensions were designed from scratch based on conversations with real Tamil movie watchers. I interviewed 5 people, asked them to describe films they loved and hated, and found the patterns.

| # | Dimension | What it measures |
|---|-----------|-----------------|
| 1 | **Pacing Tolerance** | How much slow build-up you can handle before needing action |
| 2 | **BGM Sensitivity** | Whether music defines the emotional experience for you |
| 3 | **Emotional Payoff** | What feeling you want walking out of the theatre |
| 4 | **Story Logic** | How much plot holes affect your enjoyment |
| 5 | **Hero vs Content** | Whether you watch for the star or the story |
| 6 | **Character Depth** | What makes a film character stay in your memory |
| 7 | **Relationship Focus** | Which kind of human bond moves you most in cinema |
| 8 | **Climax Satisfaction** | How important a satisfying ending is to you |
| 9 | **Director vs Hero Trust** | Whether you follow directors or heroes |
| 10 | **Emotional Authenticity** | Whether you prefer grounded realism or cinematic spectacle |

---

## Movie Database

50 Tamil films spanning 3 decades — each manually scored across all 10 dimensions.

Films range from mass commercial entertainers (Leo, Jailer, Mersal) to art cinema (Kadaisi Vivasayi, Koozhangal, Kaaka Muttai) to prestige drama (Jai Bhim, Soorarai Pottru, Pariyerum Perumal) to cult thrillers (Ratsasan, Vikram Vedha, Kaithi).

Every score has a reasoning behind it — for example, 96 scores `[5, 5, 5, 1, 5, 5, 1, 3, 5, 5]` because it's extremely slow-paced, BGM is the backbone of the film, deeply emotional, requires no logic, completely story-driven, and hyper-realistic — but the relationship focus is purely romantic (score 1) and the ending is bittersweet rather than resolved (score 3).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Movie Data | TMDB API (posters + ratings) |
| AI Layer | Google Gemini API (taste profile + explanation) |
| Fallback | Local rule-based profile generator |
| Deployment | Netlify |

No frameworks. No build tools. Pure JavaScript — so every line of logic is visible, readable, and explainable.

---

## Project Structure

```
cinematch/
├── index.html          # App shell + all sections
├── style.css           # Dark theme UI
├── app.js              # Core engine — quiz, matching, profiles
├── api/
│   └── tmdb.js         # TMDB API integration
└── data/
    ├── movies.js       # 50 Tamil films with dimension scores
    └── questions.js    # 10 taste quiz questions
```

---

## What I Learned

**On product thinking:**
Every feature came from a real user insight. The mood filter came from realizing that the same person who loves slow-burn art cinema might want a Rajini mass film on a Friday night — and that's not a contradiction, that's human nature. The indirect question design came from noticing that direct questions ("do you like slow films?") made people answer what sounded good rather than what was true.

**On algorithm design:**
The `Math.abs()` matching approach is simple but the design decisions around it are non-trivial. The 2.5 multiplier was chosen so the scale maps cleanly to 0–100%. The mood bias system required thinking about which dimensions are most affected by emotional state vs. stable taste preferences.

**On engineering without a framework:**
Building in vanilla JavaScript forced me to understand exactly what was happening at every step — DOM manipulation, async/await, Promise.all for parallel API calls, error handling and fallbacks. There's no magic.

**On real users:**
I tested this with real people before writing a single algorithm. The 10 dimensions came from listening to how people actually talk about films — not from what seemed technically interesting.

---

## Limitations & What's Next

**Current limitations:**
- 50 movies is a small dataset — the engine works better with more films
- Movie scores were assigned manually — a larger dataset would benefit from a more systematic scoring approach
- Gemini API has rate limits on the free tier

**What I'd build next:**
- User accounts to save and evolve taste profiles over time
- A "why not this film" explanation for low-match results
- Expand to Malayalam and Telugu cinema with language-specific dimensions
- A data collection layer so real user ratings improve the movie scores over time

---

## Live Demo

**[gentle-elf-4d3d8d.netlify.app](https://gentle-elf-4d3d8d.netlify.app)**

Built by **Haripriya M** — B.E. Computer Science, SSN College of Engineering