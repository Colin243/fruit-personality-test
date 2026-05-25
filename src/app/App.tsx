import { useState } from "react";
import { StartScreen } from "./components/StartScreen";
import { QuestionCard } from "./components/QuestionCard";
import { ResultScreen } from "./components/ResultScreen";

interface Question {
  question: string;
  options: string[];
  scores: FruitScore[];
}

type FruitScore = [number, number, number, number];

interface FruitPersonality {
  name: string;
  emoji: string;
  color: string;
  title: string;
  description: string;
  traits: string[];
  image: string;
  relationshipStyle: string;
  loveLanguage: string;
  strengths: string[];
  growthAreas: string[];
  matchesWith?: string[];
}

const questions: Question[] = [
  {
    question: "As you step through the shimmering entrance, the market keeper greets you warmly. How do you respond?",
    options: [
      "Give them a bright smile and enthusiastically ask about their day",
      "Nod politely and take a moment to observe the atmosphere",
      "Return their warmth with a gentle smile and soft greeting",
      "Flash a grin and ask what adventures await in this magical place"
    ],
    scores: [[3, 1, 1, 0], [0, 3, 1, 0], [1, 0, 3, 0], [1, 0, 0, 3]]
  },
  {
    question: "You notice a small fruit has rolled into the corner, looking forgotten. What do you do?",
    options: [
      "Pick it up cheerfully and find somewhere nice to display it",
      "Carefully examine it and consider why it might be there",
      "Gently cradle it and find it a safe, cozy spot",
      "Toss it playfully in the air and place it somewhere unexpected"
    ],
    scores: [[3, 1, 1, 0], [0, 3, 1, 0], [0, 1, 3, 0], [2, 0, 0, 3]]
  },
  {
    question: "The market suddenly fills with a sweet, mysterious mist. How do you react?",
    options: [
      "Laugh with delight and twirl around in it",
      "Stand still and breathe deeply, pondering its meaning",
      "Reach out to touch it gently, feeling its softness",
      "Dance through it, exploring where it's thickest"
    ],
    scores: [[3, 0, 1, 1], [0, 3, 1, 0], [0, 1, 3, 0], [2, 0, 0, 3]]
  },
  {
    question: "A basket appears before you, waiting to be filled. Which aisle calls to you first?",
    options: [
      "The bright, colorful display with fruits stacked like a celebration",
      "The quiet corner with rare, unique varieties you've never seen",
      "The warm, familiar section with fruits that smell like home",
      "The wild, exotic area with fruits from faraway lands"
    ],
    scores: [[3, 0, 1, 0], [0, 3, 0, 2], [1, 0, 3, 0], [1, 0, 0, 3]]
  },
  {
    question: "You hear soft music playing. What does it sound like to you?",
    options: [
      "An upbeat melody that makes you want to dance",
      "A complex symphony with layers to discover",
      "A gentle lullaby that wraps around you like a blanket",
      "An unexpected rhythm that keeps changing and surprising you"
    ],
    scores: [[3, 0, 1, 0], [0, 3, 1, 0], [1, 0, 3, 0], [1, 1, 0, 3]]
  },
  {
    question: "Two shoppers are debating which fruit is best. How do you handle it?",
    options: [
      "Jump in cheerfully saying they're both amazing in different ways",
      "Listen thoughtfully to both sides before offering wisdom",
      "Gently suggest they're both right and encourage harmony",
      "Suggest a completely different fruit no one thought of"
    ],
    scores: [[3, 1, 1, 0], [0, 3, 2, 0], [1, 1, 3, 0], [1, 1, 0, 3]]
  },
  {
    question: "You find a handwritten note among the fruit. What does it say?",
    options: [
      "'Life is sweetest when shared with joy!'",
      "'Stillness reveals the deepest flavors'",
      "'Let tenderness guide your choices'",
      "'Dare to taste the unknown'"
    ],
    scores: [[3, 0, 1, 0], [0, 3, 1, 0], [0, 1, 3, 0], [1, 0, 0, 3]]
  },
  {
    question: "The market keeper offers you a special fruit basket. How is it arranged?",
    options: [
      "Bursting with vibrant colors and playful abundance",
      "Carefully curated with meaningful placement",
      "Nestled in soft cloth with gentle, caring touches",
      "Artfully wild with unexpected combinations"
    ],
    scores: [[3, 1, 1, 0], [0, 3, 1, 1], [0, 1, 3, 0], [1, 0, 1, 3]]
  },
  {
    question: "A magical fruit glows softly on the top shelf. How do you reach for it?",
    options: [
      "Excitedly ask for help and make it a fun challenge",
      "Study the shelf carefully and find the wisest approach",
      "Carefully climb up, making sure everything stays safe",
      "Find a creative, unconventional way to reach it"
    ],
    scores: [[3, 1, 0, 1], [0, 3, 1, 0], [0, 1, 3, 0], [1, 0, 0, 3]]
  },
  {
    question: "The market's garden is visible through a window. What draws your eye?",
    options: [
      "The sunny patch where everything grows abundantly",
      "The shaded grove where ancient trees whisper secrets",
      "The protected greenhouse where delicate plants are nurtured",
      "The wild meadow where unexpected things bloom"
    ],
    scores: [[3, 0, 1, 0], [0, 3, 1, 0], [0, 1, 3, 0], [1, 0, 0, 3]]
  },
  {
    question: "Another shopper looks lost. What do you do?",
    options: [
      "Enthusiastically offer to show them around the whole market",
      "Pause and ask what they're searching for, then guide them wisely",
      "Approach gently and make sure they feel welcomed and safe",
      "Share a fun tip about a hidden corner they might love"
    ],
    scores: [[3, 1, 1, 0], [0, 3, 2, 0], [1, 1, 3, 0], [2, 1, 0, 3]]
  },
  {
    question: "As you prepare to leave, the market keeper asks what you'll do with your fruits. You say...",
    options: [
      "'Share them at a gathering - the more joy, the better!'",
      "'Savor them slowly and appreciate each unique flavor'",
      "'Make something comforting to enjoy with loved ones'",
      "'Combine them in ways no one's tried before'"
    ],
    scores: [[3, 0, 2, 0], [0, 3, 1, 0], [1, 0, 3, 0], [1, 1, 0, 3]]
  },
  {
    question: "A tiny fruit stand asks you to leave behind a little charm. What do you choose?",
    options: [
      "A bright ribbon tied into a cheerful bow",
      "A folded note with a thoughtful secret inside",
      "A soft cloth square that feels comforting to hold",
      "A sparkly trinket from a path no one else noticed"
    ],
    scores: [[3, 0, 1, 0], [0, 3, 1, 0], [0, 1, 3, 0], [1, 1, 0, 3]]
  },
  {
    question: "The last aisle changes shape depending on your mood. What does it become?",
    options: [
      "A sunny picnic table full of laughter",
      "A quiet library of labeled jars and old maps",
      "A cozy kitchen glowing with warm light",
      "A twisty greenhouse with strange blooms around every turn"
    ],
    scores: [[3, 1, 1, 0], [0, 3, 1, 0], [1, 0, 3, 0], [1, 0, 0, 3]]
  },
  {
    question: "Before you go, one fruit gives you a tiny gift. What do you hope it is?",
    options: [
      "A reminder to celebrate even tiny wins",
      "A clue that helps you understand yourself better",
      "A promise that you are safe and loved",
      "A nudge toward your next unexpected adventure"
    ],
    scores: [[3, 1, 0, 0], [0, 3, 1, 0], [0, 1, 3, 0], [1, 0, 0, 3]]
  }
];

const fruitProfiles: Record<string, FruitScore> = {
  Strawberry: [3, 1, 2, 1],
  Lemon: [2, 1, 0, 3],
  Peach: [1, 1, 3, 0],
  Grape: [0, 3, 2, 0],
  Mango: [3, 1, 2, 2],
  Blueberry: [0, 3, 1, 1],
  Kiwi: [1, 1, 0, 3],
  Dragonfruit: [2, 1, 0, 3],
  Cherry: [3, 0, 2, 1],
  Pineapple: [2, 2, 1, 3],
  Watermelon: [3, 1, 3, 0],
  Coconut: [0, 2, 3, 1]
};

const fruitMatches: Record<string, string[]> = {
  Strawberry: ["Watermelon", "Peach"],
  Lemon: ["Pineapple", "Kiwi"],
  Peach: ["Strawberry", "Coconut"],
  Grape: ["Blueberry", "Coconut"],
  Mango: ["Cherry", "Pineapple"],
  Blueberry: ["Grape", "Kiwi"],
  Kiwi: ["Lemon", "Blueberry"],
  Dragonfruit: ["Pineapple", "Mango"],
  Cherry: ["Mango", "Strawberry"],
  Pineapple: ["Dragonfruit", "Lemon"],
  Watermelon: ["Strawberry", "Peach"],
  Coconut: ["Peach", "Grape"]
};

const personalities: FruitPersonality[] = [
  {
    name: "Strawberry",
    emoji: "🍓",
    color: "#FFB3C6",
    title: "The Sweet Energizer",
    description: "You're the sunshine in every relationship! Like a fresh strawberry, you're sweet, vibrant, and impossible not to love. Your positive energy is contagious, and you have a special gift for making people feel happy and appreciated just by being around you.",
    traits: ["Optimistic", "Affectionate", "Playful", "Encouraging", "Joyful"],
    image: "",
    relationshipStyle: "You bring excitement and warmth to relationships, always looking for ways to brighten your partner's day.",
    loveLanguage: "Words of Affirmation & Quality Time",
    strengths: ["You make people feel special and loved with your natural warmth","Your optimism helps relationships stay positive","You're great at celebrating the little things"],
    growthAreas: ["Remember that quiet moments can be meaningful","Practice sitting with difficult emotions","Give your partner space to process things"],
    matchesWith: ["Peach", "Grape"]
  },
  {
    name: "Lemon",
    emoji: "🍋",
    color: "#FFF4B3",
    title: "The Zesty Adventurer",
    description: "You're bold, refreshing, and always keep things interesting! You bring excitement and a unique flavor to relationships.",
    traits: ["Bold", "Creative", "Adventurous", "Independent", "Spontaneous"],
    image: "",
    relationshipStyle: "You bring spontaneity and excitement to relationships and value independence and growth.",
    loveLanguage: "Quality Time & Acts of Service",
    strengths: ["You keep relationships fresh","Your independence inspires growth","You're brave about trying new things"],
    growthAreas: ["Practice staying present","Remember that routine can be comforting","Communicate needs clearly"],
    matchesWith: ["Strawberry", "Grape"]
  },
  {
    name: "Peach",
    emoji: "🍑",
    color: "#FFCBA4",
    title: "The Gentle Sweetheart",
    description: "You're warm, caring, and have the softest heart! You bring comfort and sweetness to everyone around you.",
    traits: ["Caring", "Gentle", "Nurturing", "Empathetic", "Supportive"],
    image: "",
    relationshipStyle: "You create a warm, safe space where love can grow naturally.",
    loveLanguage: "Physical Touch & Acts of Service",
    strengths: ["You create deep emotional intimacy","Your empathy helps you support your partner","You make people feel safe to be vulnerable"],
    growthAreas: ["Prioritize your own needs","Practice setting boundaries","Ask for support when needed"],
    matchesWith: ["Strawberry", "Lemon"]
  },
  {
    name: "Grape",
    emoji: "🍇",
    color: "#D4B5FF",
    title: "The Thoughtful Dreamer",
    description: "You're calm, introspective, and wonderfully wise — you bring depth and meaningful connection to relationships.",
    traits: ["Thoughtful", "Peaceful", "Wise", "Introspective", "Understanding"],
    image: "",
    relationshipStyle: "You build relationships on deep emotional and intellectual connection.",
    loveLanguage: "Quality Time & Words of Affirmation",
    strengths: ["You create profound emotional connections","Your calm presence brings peace","You're an excellent listener"],
    growthAreas: ["Stay present","Express emotions outwardly","Balance thought with action"],
    matchesWith: ["Peach", "Lemon"]
  },
  {
    name: "Mango",
    emoji: "🥭",
    color: "#FFD39B",
    title: "The Radiant Optimist",
    description: "Bright, warm, and generous — a natural light in any room. You bring bold energy and a sunny outlook to relationships.",
    traits: ["Warm", "Generous", "Outgoing", "Optimistic", "Supportive"],
    image: "",
    relationshipStyle: "You lead with warmth and generosity, delighting your partner with kind gestures.",
    loveLanguage: "Acts of Service & Physical Touch",
    strengths: ["You lift others' moods","You make bold, loving gestures","You're open-hearted"],
    growthAreas: ["Slow down and listen more","Let others lead sometimes"],
    matchesWith: ["Lemon", "Peach"]
  },
  {
    name: "Blueberry",
    emoji: "🫐",
    color: "#A3B0FF",
    title: "The Calm Thinker",
    description: "Quietly observant and steady, you bring depth and reflection to relationships.",
    traits: ["Calm", "Curious", "Thoughtful", "Reliable", "Grounded"],
    image: "",
    relationshipStyle: "You value thoughtfulness and steady companionship.",
    loveLanguage: "Quality Time & Words of Affirmation",
    strengths: ["You listen deeply","You provide calm perspective","You follow through on promises"],
    growthAreas: ["Open up more emotionally","Share your inner world more"],
    matchesWith: ["Grape", "Strawberry"]
  },
  {
    name: "Kiwi",
    emoji: "🥝",
    color: "#C8F99A",
    title: "The Quirky Explorer",
    description: "Fresh, a little wild, and endlessly curious. You bring playful surprises and a sense of discovery to love.",
    traits: ["Curious", "Playful", "Adventurous", "Unconventional", "Spontaneous"],
    image: "",
    relationshipStyle: "You keep things interesting with curiosity and fun.",
    loveLanguage: "Acts of Service & Quality Time",
    strengths: ["You keep relationships lively","You're unafraid to try new things","You encourage growth through play"],
    growthAreas: ["Honor routines when needed","Practice steady presence"],
    matchesWith: ["Lemon", "Blueberry"]
  },
  {
    name: "Dragonfruit",
    emoji: "🐲",
    color: "#FFE1F0",
    title: "The Exotic Spark",
    description: "Striking, curious, and delightfully unexpected — you bring a spark of the uncommon to relationships.",
    traits: ["Unique", "Adventurous", "Intriguing", "Confident", "Playful"],
    image: "",
    relationshipStyle: "You keep relationships exciting by introducing fresh perspectives and unusual treats.",
    loveLanguage: "Quality Time & Acts of Service",
    strengths: ["You surprise and delight","You encourage novelty and growth","You bring vibrant energy"],
    growthAreas: ["Balance novelty with steadiness","Share more predictable routines when needed"],
    matchesWith: ["Mango", "Kiwi"]
  },
  {
    name: "Cherry",
    emoji: "🍒",
    color: "#FF8AA0",
    title: "The Bright Romantic",
    description: "Sweet, expressive, and full of sparkle — you bring playful devotion and little moments of magic to the people you love.",
    traits: ["Romantic", "Expressive", "Loyal", "Playful", "Bright"],
    image: "",
    relationshipStyle: "You make love feel celebratory through affectionate gestures, inside jokes, and sincere attention.",
    loveLanguage: "Words of Affirmation & Physical Touch",
    strengths: ["You make affection feel easy","You notice tiny moments worth celebrating","Your warmth helps people feel chosen"],
    growthAreas: ["Let quiet affection count too","Avoid reading too much into small mood shifts","Give yourself space before reacting"],
    matchesWith: ["Mango", "Strawberry"]
  },
  {
    name: "Pineapple",
    emoji: "🍍",
    color: "#FFE17A",
    title: "The Golden Original",
    description: "Bold on the outside, sunny on the inside. You bring confidence, humor, and surprising tenderness to relationships.",
    traits: ["Confident", "Funny", "Original", "Warm", "Brave"],
    image: "",
    relationshipStyle: "You keep love lively with personality, honest enthusiasm, and a generous streak beneath your boldness.",
    loveLanguage: "Quality Time & Acts of Service",
    strengths: ["You help relationships feel fresh","You bring courage to hard conversations","You make everyday moments more fun"],
    growthAreas: ["Let softness show sooner","Practice patience when others move slowly","Make room for quieter kinds of fun"],
    matchesWith: ["Dragonfruit", "Lemon"]
  },
  {
    name: "Watermelon",
    emoji: "🍉",
    color: "#FF9A9A",
    title: "The Joyful Gatherer",
    description: "Refreshing, generous, and easy to love — you bring people together and make relationships feel abundant.",
    traits: ["Generous", "Social", "Comforting", "Open", "Joyful"],
    image: "",
    relationshipStyle: "You love shared rituals, big laughs, and making sure everyone has a place at the table.",
    loveLanguage: "Quality Time & Acts of Service",
    strengths: ["You create belonging","You share love freely","You help people relax and enjoy the moment"],
    growthAreas: ["Check in with your own needs","Avoid smoothing over every conflict","Let smaller gatherings be enough"],
    matchesWith: ["Strawberry", "Peach"]
  },
  {
    name: "Coconut",
    emoji: "🥥",
    color: "#D7C4A3",
    title: "The Steady Protector",
    description: "Grounded, calm, and quietly devoted — you bring safety, patience, and dependable love.",
    traits: ["Steady", "Protective", "Patient", "Grounded", "Devoted"],
    image: "",
    relationshipStyle: "You build trust slowly and deeply, showing love through consistency and thoughtful care.",
    loveLanguage: "Acts of Service & Quality Time",
    strengths: ["You are dependable when it matters","You help love feel safe","You bring calm to emotional weather"],
    growthAreas: ["Let people see your softer center","Ask for care as readily as you give it","Try not to retreat behind your shell"],
    matchesWith: ["Peach", "Grape"]
  }
];

// expose for UI mapping (dev/runtime only)
;(window as any).__PERSONALITIES__ = personalities;

type Screen = "start" | "questions" | "result";

const getResultFromUrl = (): FruitPersonality | null => {
  const resultName = new URLSearchParams(window.location.search).get("result");
  if (!resultName) return null;

  const personality = personalities.find(
    fruit => fruit.name.toLowerCase() === resultName.toLowerCase()
  );

  if (!personality) return null;

  return {
    ...personality,
    matchesWith: fruitMatches[personality.name] ?? personality.matchesWith
  };
};

export default function App() {
  const initialResult = getResultFromUrl();
  const [screen, setScreen] = useState<Screen>(initialResult ? "result" : "start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [userPersonality, setUserPersonality] = useState<FruitPersonality | null>(initialResult);

  const calculatePersonality = (userAnswers: number[]): FruitPersonality => {
    const totals = userAnswers.reduce<FruitScore>((sum, answerIndex, questionIndex) => {
      const score = questions[questionIndex].scores[answerIndex];
      return [
        sum[0] + score[0],
        sum[1] + score[1],
        sum[2] + score[2],
        sum[3] + score[3]
      ];
    }, [0, 0, 0, 0]);

    const closest = personalities.reduce((best, personality) => {
      const profile = fruitProfiles[personality.name];
      const distance = profile.reduce((total, value, index) => {
        const normalizedAnswer = totals[index] / questions.length;
        return total + Math.abs(normalizedAnswer - value);
      }, 0);

      return distance < best.distance ? { personality, distance } : best;
    }, { personality: personalities[0], distance: Number.POSITIVE_INFINITY });

    return {
      ...closest.personality,
      matchesWith: fruitMatches[closest.personality.name] ?? closest.personality.matchesWith
    };
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const personality = calculatePersonality(newAnswers);
      setUserPersonality(personality);
      setScreen("result");
      setCurrentQuestion(0);
    }
  };

  const handleRestart = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setAnswers([]);
    setUserPersonality(null);
  };

  return (
    <div className="size-full">
      {screen === "start" && <StartScreen onStart={() => setScreen("questions")} />}

      {screen === "questions" && (
        <QuestionCard
          question={questions[currentQuestion].question}
          options={questions[currentQuestion].options}
          currentQuestion={currentQuestion}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {screen === "result" && userPersonality && (
        <ResultScreen
          personality={userPersonality}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
