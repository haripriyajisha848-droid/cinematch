const ANTHROPIC_KEY = "claude key here";

async function scoreMovie(movie) {
  const prompt = `You are a Tamil cinema expert. Score this movie on these 10 dimensions, each from 1 to 5.

Movie: ${movie.title}
Overview: ${movie.overview}

Dimensions to score:
1. Pacing Tolerance (1=fast paced, 5=slow build)
2. BGM Sensitivity (1=bgm doesnt matter, 5=bgm defines the film)
3. Emotional Payoff (1=entertained, 5=deeply moved)
4. Story Logic (1=forgiving, 5=needs tight logic)
5. Hero Energy vs Content (1=hero-driven, 5=story-driven)
6. Character Depth (1=style matters, 5=emotional journey matters)
7. Relationship Focus (1=romance, 5=any relationship if done well)
8. Climax Satisfaction (1=ending doesnt matter, 5=ending defines the film)
9. Director vs Hero Trust (1=follows hero, 5=follows director)
10. Emotional Authenticity (1=spectacle is fine, 5=needs to feel real)

Reply ONLY with a JSON array of 10 numbers. Example: [3,5,4,2,5,3,4,5,3,4]
No explanation. Just the array.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 100,
      messages: [{ role: "user", content: prompt }]
    })
  });

  const data = await response.json();
  const text = data.content[0].text.trim();
  return JSON.parse(text); // returns [3,5,4,2,5,3,4,5,3,4]
}