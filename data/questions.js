const questions = [
  {
    id: 1,
    dimension: "Pacing",
    question: "You're 40 minutes into a film. Nothing big has happened yet — just characters being established, world being built. What's going on inside you?",
    options: [
      { text: "Already checked how long the film is", score: 1 },
      { text: "Mildly restless but trying to stay in", score: 2 },
      { text: "I'm patient if I can feel it going somewhere", score: 3 },
      { text: "I'm actually enjoying the quiet — good films breathe", score: 4 },
      { text: "This is my favourite part — the calm before everything breaks", score: 5 }
    ]
  },

  {
    id: 2,
    dimension: "BGM Sensitivity",
    question: "You're rewatching a scene that made you emotional the first time. The music is playing. What hits you first?",
    options: [
      { text: "The dialogue — I'm listening to what they're saying", score: 1 },
      { text: "The acting — I'm watching their faces", score: 2 },
      { text: "Both equally — I can't separate them", score: 3 },
      { text: "The music underneath — it's carrying the whole emotion", score: 4 },
      { text: "The music IS the scene for me — without it, the scene dies", score: 5 }
    ]
  },

  {
    id: 3,
    dimension: "Emotional Payoff",
    question: "You just finished a film that really got to you. Your friend calls and asks how it was. What do you say?",
    options: [
      { text: "It was a blast — fully entertained, felt amazing", score: 1 },
      { text: "Really fun — good energy, had a great time", score: 2 },
      { text: "Really good — felt warm and satisfied by the end", score: 3 },
      { text: "Man, I kept thinking about it after — stayed with me", score: 4 },
      { text: "I actually can't explain it. Something shifted inside me", score: 5 }
    ]
  },

  {
    id: 4,
    dimension: "Story Logic",
    question: "Mid-film, you notice something doesn't add up — a character does something that makes no sense given what happened earlier. You:",
    options: [
      { text: "Didn't notice — I was too busy enjoying myself", score: 1 },
      { text: "Noticed but moved on immediately — not worth thinking about", score: 2 },
      { text: "Made a mental note but let the film carry me forward", score: 3 },
      { text: "Felt a small crack — brought it up after the film with someone", score: 4 },
      { text: "Felt pulled out of the film — logic is the foundation for me", score: 5 }
    ]
  },

  {
    id: 5,
    dimension: "Hero Energy vs Content",
    question: "You're picking a film for Friday night. Two options — both look good. Which description pulls you more?",
    options: [
      { text: "Your favourite star, looking incredible, full energy and presence", score: 1 },
      { text: "Big star but the trailer hints at a real story too", score: 2 },
      { text: "Good cast, interesting concept — could go either way", score: 3 },
      { text: "Intriguing story, cast is secondary to me", score: 4 },
      { text: "Unknown faces, but the story sounds like nothing I've seen before", score: 5 }
    ]
  },

  {
    id: 6,
    dimension: "Character Depth",
    question: "A week after watching a film, one character still lives in your head. What kind of character is it?",
    options: [
      { text: "The one who owned every scene they walked into", score: 1 },
      { text: "The one who was effortlessly cool and fun to watch", score: 2 },
      { text: "The one who felt real — flaws and all", score: 3 },
      { text: "The one whose choices I kept questioning and understanding", score: 4 },
      { text: "The one whose pain felt so specific it felt like someone I know", score: 5 }
    ]
  },

  {
    id: 7,
    dimension: "Relationship Focus",
    question: "Think of the last time a film genuinely made you feel something deep. What was at the centre of that moment?",
    options: [
      { text: "Two people falling in love — that pull between them", score: 1 },
      { text: "Two friends who'd do anything for each other", score: 2 },
      { text: "A parent and child — that quiet, heavy love", score: 3 },
      { text: "Siblings — the bond that doesn't need words", score: 4 },
      { text: "Honestly, any relationship — if it's written with truth, I feel it", score: 5 }
    ]
  },

  {
    id: 8,
    dimension: "Climax Satisfaction",
    question: "A film you were completely invested in ends without full resolution — things are left open, some questions unanswered. You feel:",
    options: [
      { text: "Fine — the journey was so good, the ending doesn't define it", score: 1 },
      { text: "Slightly unsatisfied but I respect the choice", score: 2 },
      { text: "Mixed — I want closure but I can accept ambiguity", score: 3 },
      { text: "Bothered — a film owes you something at the end", score: 4 },
      { text: "Genuinely frustrated — the ending is where everything either earns itself or doesn't", score: 5 }
    ]
  },

  {
    id: 9,
    dimension: "Director vs Hero Trust",
    question: "You hear about a new Tamil film releasing this week. What makes you actually book a ticket?",
    options: [
      { text: "My favourite hero is in it — that's enough", score: 1 },
      { text: "Hero + the vibe of the trailer both feel right", score: 2 },
      { text: "The trailer itself — something about the tone or concept hooked me", score: 3 },
      { text: "Someone whose taste I trust said the story sounds different", score: 4 },
      { text: "The director — their last film is still living in my head", score: 5 }
    ]
  },

  {
    id: 10,
    dimension: "Emotional Authenticity",
    question: "Two films. Same runtime. Which experience do you actually want tonight?",
    options: [
      { text: "Something that takes me completely out of my world — grand, big, spectacular", score: 1 },
      { text: "Larger than life but with some emotional grounding", score: 2 },
      { text: "Somewhere between — cinematic but believable", score: 3 },
      { text: "A story that feels like it could actually happen to real people", score: 4 },
      { text: "Something so specific and real it feels like someone lived it", score: 5 }
    ]
  }
];