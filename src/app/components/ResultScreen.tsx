import { motion } from "motion/react";
import { PixelEmoji } from "./ui/PixelEmoji";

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

interface ResultScreenProps {
  personality: FruitPersonality;
  onRestart: () => void;
}

export function ResultScreen({ personality, onRestart }: ResultScreenProps) {
  return (
    <div className="min-h-screen p-6 overflow-y-auto" style={{ background: 'linear-gradient(135deg, #FFE5EC 0%, #F3E5F5 100%)' }}>
      <div className="max-w-2xl mx-auto py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          {/* Main Result */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 0 }}>
            <div style={{ width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PixelEmoji type={personality.name} size={140} />
            </div>
          </div>

          <div className="bg-white/90 rounded-3xl p-8 shadow-xl border-4 text-center sketch-card" style={{ borderColor: '#000' }}>
            <div className="mb-4">
              <p style={{ fontFamily: 'Nunito, sans-serif', color: '#999', fontSize: '14px' }}>
                Your Fruit Aura Revealed
              </p>
            </div>

            <div className="mb-6">
              <h2 className="result-name" style={{ marginTop: 6 }}>
                {personality.name.toUpperCase()}
              </h2>
              <p className="result-title">
                {personality.title}
              </p>
            </div>

            <div className="bg-white/50 rounded-2xl p-6 mb-6">
              <p className="mb-3" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '15px', color: '#888', fontStyle: 'italic' }}>
                The way you wandered through the market has revealed...
              </p>
              <p style={{ fontFamily: 'Nunito, sans-serif', fontSize: '16px', color: '#555', lineHeight: '1.6' }}>
                {personality.description}
              </p>
            </div>

              <div className="bg-white/50 rounded-2xl p-6 mb-6">
              <h3 className="mb-4" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 500, fontSize: '18px', color: '#333' }}>
                Your Traits
              </h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {personality.traits.map((trait, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full text-sm"
                    style={{
                      background: `${personality.color}33`,
                      color: personality.color,
                      fontFamily: 'Nunito, sans-serif',
                      fontWeight: 500
                    }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

              <div className="grid grid-cols-1 gap-4">
              <div className="bg-white/50 rounded-2xl p-6">
                  <h4 className="mb-2" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 500, fontSize: '16px', color: '#333' }}>
                    Relationship Style
                  </h4>
                <p style={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px', color: '#555', lineHeight: '1.6' }}>
                  {personality.relationshipStyle}
                </p>
              </div>
            
              <div className="bg-white/50 rounded-2xl p-6 mb-6 text-center">
                <h4 className="mb-3" style={{ fontFamily: 'Patrick Hand, Fredoka, sans-serif', fontWeight: 700, fontSize: '18px', color: '#333' }}>
                  Best Fruit Matches
                </h4>
                <div>
                  {personality.matchesWith && personality.matchesWith.length > 0 ? (
                    personality.matchesWith.map((match, i) => {
                      return (
                        <span key={i} className="match-chip">
                          <span className="emoji"><PixelEmoji type={match} size={28} /></span>
                          <strong style={{fontFamily:'Press Start 2P, monospace', fontSize:12, marginLeft:8}}>{match}</strong>
                        </span>
                      )
                    })
                  ) : (
                    <p style={{ fontFamily: 'Nunito, sans-serif', color: '#555' }}>A variety of fruits could pair well with you!</p>
                  )}
                </div>

                {/* gallery removed per request */}
              </div>

              <div className="bg-white/50 rounded-2xl p-6">
                <h4 className="mb-2" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 500, fontSize: '16px', color: '#333' }}>
                  Love Language
                </h4>
                <p style={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px', color: '#555', lineHeight: '1.6' }}>
                  {personality.loveLanguage}
                </p>
              </div>

              <div className="bg-white/50 rounded-2xl p-6">
                <h4 className="mb-3" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 500, fontSize: '16px', color: '#333' }}>
                  Your Strengths in Love
                </h4>
                <ul className="space-y-2">
                  {personality.strengths.map((strength, i) => (
                    <li key={i} className="flex items-start gap-2" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px', color: '#555' }}>
                      <span style={{ color: personality.color }}>♡</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/50 rounded-2xl p-6">
                <h4 className="mb-3" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 500, fontSize: '16px', color: '#333' }}>
                  Growth Opportunities
                </h4>
                <ul className="space-y-2">
                  {personality.growthAreas.map((area, i) => (
                    <li key={i} className="flex items-start gap-2" style={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px', color: '#555' }}>
                      <span style={{ color: personality.color }}>✿</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <button
            onClick={onRestart}
            className="w-full py-4 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-md flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #FFB3C6 0%, #FF9B9B 100%)',
              fontFamily: 'Fredoka, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
              color: 'white'
            }}
          >
            <PixelEmoji type={personality.name} size={16} />
            Retake Test
          </button>
        </motion.div>
      </div>
    </div>
  );
}
