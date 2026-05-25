const GEMINI_KEY = "YOUR_GEMINI_KEY_HERE";


const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`;

let currentQuestion = 0;
let userScores = [];
let scoredMovies = [];
let userMood = null;

const moods = [
  { text: "Switch off completely — pure entertainment", emoji: "🍿", bias: { 0: -1, 2: -1, 4: -1 } },
  { text: "Feel something — emotionally ready",         emoji: "🥹", bias: { 2: +1, 5: +1, 9: +1 } },
  { text: "Think — give me something complex",          emoji: "🧠", bias: { 0: +1, 3: +1, 4: +1 } },
  { text: "Energy — something that fires me up",        emoji: "⚡", bias: { 0: -2, 4: -1, 7: +1 } },
  { text: "Comfort — something warm and familiar",      emoji: "🫂", bias: { 2: +1, 6: +1, 9: +1 } }
];

// ── LOCAL PROFILE GENERATOR (no API needed) ───────────────────
function generateLocalProfile(scores, mood, topMovie) {
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const [pacing, bgm, emotion, logic, heroStory, character, relationship, ending, director, realism] = scores;

  let title, profile, tags;

  // Determine viewer type from dominant scores
  if (heroStory <= 2 && pacing <= 2) {
    title = "The Mass Energy Seeker";
    profile = "You come alive in a packed theatre — hero entries, roaring crowds, and Anirudh BGM pumping through the speakers. Slow-burn art films and logic-heavy narratives leave you cold and disconnected.";
    tags = ["Mass energy", "Hero-driven", "Fast paced", "Theatre experience"];
  } else if (emotion >= 4 && realism >= 4 && heroStory >= 4) {
    title = "The Quiet Emotional Observer";
    profile = "Films like Pariyerum Perumal and 96 speak directly to your soul — raw, real, and emotionally devastating. You have zero patience for hollow spectacle or heroes who exist only to look cool.";
    tags = ["Emotionally driven", "Story-first", "Realism lover", "Character depth"];
  } else if (logic >= 4 && heroStory >= 4) {
    title = "The Logic-First Story Purist";
    profile = "A tight screenplay with no plot holes is your love language — Vikram Vedha and Ratsasan are the kind of films you watch twice just to appreciate the craft. Mass entertainers with zero story logic bore you within the first act.";
    tags = ["Logic purist", "Story-first", "Thriller fan", "Director-led"];
  } else if (bgm >= 4 && emotion >= 4) {
    title = "The BGM-Led Emotional Viewer";
    profile = "The right score can make you feel everything before a single word is spoken — Ilaiyaraaja, ARR, Anirudh are not just composers, they're emotional architects for you. Films that treat music as background noise feel empty and hollow.";
    tags = ["BGM-driven", "Emotional core", "Slow burns", "Atmosphere first"];
  } else if (director >= 4 && heroStory >= 4) {
    title = "The Director-Trusting Cinephile";
    profile = "You follow directors, not heroes — a new Vetrimaaran or Pa Ranjith film is an event regardless of who stars in it. Star-driven commercial cinema without a distinctive directorial vision leaves you completely unmoved.";
    tags = ["Director-led", "Content first", "Indie friendly", "Art house"];
  } else if (pacing >= 4 && realism >= 4) {
    title = "The Slow Burn Realist";
    profile = "You have the patience for films that breathe — Kadaisi Vivasayi, Kaaka Muttai, Super Deluxe are the kind of cinema that stays with you for weeks. Fast-cut commercial entertainers feel like noise to you.";
    tags = ["Slow burns", "Realism lover", "Art cinema", "Story depth"];
  } else {
    title = "The Balanced Tamil Cinema Lover";
    profile = "You move fluidly between mass entertainment and content-driven cinema — Amaran and Thiruchitrambalam speak to you equally. You just need a film that feels honest in whatever genre it chooses to be.";
    tags = ["Balanced taste", "Open minded", "Emotion + story", "Authenticity"];
  }

  const explanation = `${topMovie.title} matches your taste because it aligns with what you value most in Tamil cinema — the kind of film that ${emotion >= 4 ? "moves you emotionally" : heroStory <= 2 ? "delivers pure cinematic energy" : "tells its story with conviction"}. Tonight's mood of "${mood ? mood.text : "general viewing"}" makes it an even stronger pick right now.`;

  return { title, profile, tags, explanation };
}

// ── GEMINI CALL with retry ────────────────────────────────────
async function geminiCall(prompt, maxTokens = 400, retries = 2) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(GEMINI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: maxTokens }
        })
      });

      if (response.status === 429) {
        if (attempt < retries) {
          await new Promise(r => setTimeout(r, attempt * 5000));
          continue;
        }
        return null; // signal to use local fallback
      }

      const data = await response.json();
      return data.candidates[0].content.parts[0].text.trim();

    } catch (e) {
      if (attempt === retries) return null;
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  return null;
}

// ── INIT ─────────────────────────────────────────────────────
function init() {
  currentQuestion = 0;
  userScores = [];
  userMood = null;
  scoredMovies = movies;

  document.getElementById("mood-section").style.display    = "block";
  document.getElementById("quiz-section").style.display    = "none";
  document.getElementById("profile-section").style.display = "none";
  document.getElementById("results-section").style.display = "none";

  showMood();
}

// ── MOOD SCREEN ───────────────────────────────────────────────
function showMood() {
  const container = document.getElementById("mood-options");
  container.innerHTML = "";
  moods.forEach((mood, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn mood-btn";
    btn.innerHTML = `<span class="mood-emoji">${mood.emoji}</span> ${mood.text}`;
    btn.onclick = () => handleMood(index);
    container.appendChild(btn);
  });
}

function handleMood(index) {
  userMood = moods[index];
  document.getElementById("mood-section").style.display = "none";
  document.getElementById("quiz-section").style.display = "block";
  showQuestion();
}

// ── QUIZ ─────────────────────────────────────────────────────
function showQuestion() {
  const q = questions[currentQuestion];

  const pct = ((currentQuestion + 1) / questions.length) * 100;
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-label").innerText =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  document.getElementById("dimension-tag").innerText = q.dimension;
  document.getElementById("question-text").innerText = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = option.text;
    btn.onclick = () => handleAnswer(option.score);
    optionsDiv.appendChild(btn);
  });
}

function handleAnswer(score) {
  userScores.push(score);
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showProfile();
  }
}

// ── MOOD-ADJUSTED SCORES ──────────────────────────────────────
function getMoodAdjustedScores() {
  const adjusted = [...userScores];
  if (userMood && userMood.bias) {
    Object.entries(userMood.bias).forEach(([dim, delta]) => {
      const i = parseInt(dim);
      adjusted[i] = Math.max(1, Math.min(5, adjusted[i] + delta));
    });
  }
  return adjusted;
}

// ── TASTE PROFILE ─────────────────────────────────────────────
async function showProfile() {
  document.getElementById("quiz-section").style.display    = "none";
  document.getElementById("profile-section").style.display = "block";

  document.getElementById("profile-title").innerText = "Reading your taste...";
  document.getElementById("profile-body").innerText  = "";
  document.getElementById("profile-tags").innerHTML  = "";
  document.getElementById("see-results-btn").style.display = "none";

  const dimensionNames = [
    "Pacing", "BGM Sensitivity", "Emotional Payoff", "Story Logic",
    "Hero vs Content", "Character Depth", "Relationship Focus",
    "Climax Satisfaction", "Director vs Hero", "Emotional Authenticity"
  ];

  const scoreLines  = userScores.map((s, i) => `${dimensionNames[i]}: ${s}/5`).join("\n");
  const moodLabel   = userMood ? userMood.text : "No specific mood";
  const topMovie    = matchMovies()[0];

  let title, profile, tags, explanation;

  // Try Gemini first — fall back to local if rate limited
  const text = await geminiCall(`You are a Tamil cinema expert.

Viewer taste scores (1=low, 5=high):
${scoreLines}

Tonight's mood: "${moodLabel}"
Their #1 film match: "${topMovie.title}" (${topMovie.match}% match)

Reply in EXACTLY this format, nothing else:

TITLE: [4-6 word cinematic identity. Example: "The Quiet Emotional Observer"]

PROFILE: [2 sentences. Sentence 1: what films speak to them. Sentence 2: what they hate. Tamil cinema specific.]

TAGS: [4 comma-separated tags. Example: BGM-driven, Story-first, Slow burns, Character depth]

EXPLANATION: [2 sentences on why "${topMovie.title}" fits their taste and mood. Tamil cinema specific.]`);

  if (text) {
    // Gemini succeeded — parse response
    const titleMatch   = text.match(/TITLE:\s*(.+)/);
    const profileMatch = text.match(/PROFILE:\s*([\s\S]+?)(?=TAGS:|$)/);
    const tagsMatch    = text.match(/TAGS:\s*(.+)/);
    const explMatch    = text.match(/EXPLANATION:\s*([\s\S]+?)$/);

    title       = titleMatch   ? titleMatch[1].trim()   : "Your Cinematic Identity";
    profile     = profileMatch ? profileMatch[1].trim() : "";
    tags        = tagsMatch    ? tagsMatch[1].split(",").map(t => t.trim()).filter(Boolean) : [];
    explanation = explMatch    ? explMatch[1].trim()    : "";
  } else {
    // Gemini rate limited — use local generator
    const local = generateLocalProfile(userScores, userMood, topMovie);
    title       = local.title;
    profile     = local.profile;
    tags        = local.tags;
    explanation = local.explanation;
  }

  // Store explanation for results screen
  window._topMatchExplanation = explanation;

  // Render profile
  document.getElementById("profile-title").innerText = title;
  document.getElementById("profile-body").innerText  = profile;

  const tagsDiv = document.getElementById("profile-tags");
  tagsDiv.innerHTML = "";
  tags.forEach(tag => {
    const span = document.createElement("span");
    span.className = "profile-tag";
    span.innerText = tag;
    tagsDiv.appendChild(span);
  });

  document.getElementById("see-results-btn").style.display = "block";
}

// ── MATCHING ENGINE ───────────────────────────────────────────
function matchMovies() {
  const adjusted = getMoodAdjustedScores();
  return scoredMovies
    .map(movie => {
      let totalDiff = 0;
      for (let i = 0; i < 10; i++) {
        totalDiff += Math.abs(adjusted[i] - movie.scores[i]);
      }
      const matchPercent = Math.round(100 - totalDiff * 2.5);
      return { title: movie.title, tmdbId: movie.tmdbId, match: matchPercent };
    })
    .sort((a, b) => b.match - a.match)
    .slice(0, 5);
}

// ── FETCH MOVIE DETAILS ───────────────────────────────────────
async function fetchMovieDetails(tmdbId) {
  try {
    const url  = `https://api.themoviedb.org/3/movie/${tmdbId}?api_key=${TMDB_KEY}`;
    const res  = await fetch(url);
    const data = await res.json();
    return {
      poster: data.poster_path ? `https://image.tmdb.org/t/p/w200${data.poster_path}` : null,
      rating: data.vote_average ? data.vote_average.toFixed(1) : null
    };
  } catch {
    return { poster: null, rating: null };
  }
}

// ── RESULTS ───────────────────────────────────────────────────
async function showResults() {
  const results = matchMovies();

  document.getElementById("profile-section").style.display = "none";
  document.getElementById("results-section").style.display = "block";

  const resultsDiv = document.getElementById("results-list");
  resultsDiv.innerHTML = `<p style="color:#888; text-align:center;
    font-size:0.9rem; padding:1rem;">Finding your matches...</p>`;

  const details = await Promise.all(results.map(r => fetchMovieDetails(r.tmdbId)));
  resultsDiv.innerHTML = "";

  results.forEach((movie, index) => {
    const { poster, rating } = details[index];
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      ${poster
        ? `<img src="${poster}" alt="${movie.title}" class="movie-poster" />`
        : `<div class="movie-poster-placeholder">#${index + 1}</div>`
      }
      <div class="movie-info">
        <div class="movie-rank">#${index + 1}</div>
        <div class="movie-title">${movie.title}</div>
        ${rating ? `<div class="movie-rating">⭐ ${rating} / 10</div>` : ""}
      </div>
      <div class="match-pill">${movie.match}% match</div>
    `;
    resultsDiv.appendChild(card);
  });

  if (window._topMatchExplanation) {
    const explanationDiv = document.createElement("p");
    explanationDiv.style.cssText = `
      color:#888; font-size:0.9rem; margin:1.25rem 0 0 0;
      line-height:1.6; text-align:center; font-style:italic;
    `;
    explanationDiv.innerText = window._topMatchExplanation;
    resultsDiv.appendChild(explanationDiv);
  }
}

// ── RESTART ───────────────────────────────────────────────────
function restartQuiz() {
  currentQuestion = 0;
  userScores = [];
  userMood   = null;
  window._topMatchExplanation = "";

  document.getElementById("mood-section").style.display    = "block";
  document.getElementById("quiz-section").style.display    = "none";
  document.getElementById("profile-section").style.display = "none";
  document.getElementById("results-section").style.display = "none";

  showMood();
}

// ── START ─────────────────────────────────────────────────────
init();