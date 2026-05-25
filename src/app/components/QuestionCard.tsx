import { motion } from "motion/react";

interface QuestionCardProps {
  question: string;
  options: string[];
  currentQuestion: number;
  totalQuestions: number;
  onAnswer: (answerIndex: number) => void;
}

export function QuestionCard({ question, options, currentQuestion, totalQuestions, onAnswer }: QuestionCardProps) {
  const colors = ['#FFB3C6', '#FF9B9B', '#FFF4B3', '#D4B5FF'];

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'linear-gradient(135deg, #FFFDE7 0%, #F3E5F5 100%)' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg w-full"
      >
        <div className="mb-6">
          <div className="flex gap-2 mb-4">
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <div
                key={i}
                className="h-2 flex-1 rounded-full transition-all duration-300"
                style={{
                  background: i < currentQuestion ? '#FFB3C6' : '#E0E0E0'
                }}
              />
            ))}
          </div>
          <p className="text-center" style={{ fontFamily: 'Nunito, sans-serif', color: '#999', fontSize: '14px' }}>
            Question {currentQuestion + 1} of {totalQuestions}
          </p>
        </div>

        <div className="bg-white/90 rounded-3xl p-8 shadow-xl border-4 sketch-card" style={{ borderColor: colors[currentQuestion % colors.length] }}>
          <h2 className="text-xl mb-8 text-center leading-relaxed" style={{ fontFamily: 'Press Start 2P, monospace', fontWeight: 400, color: '#111', fontSize:14 }}>
            {question}
          </h2>

              <div className="space-y-4">
            {options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAnswer(index)}
                className="w-full p-4 rounded-2xl transition-all duration-200 text-left pixel-option"
                style={{
                  border: `4px solid #000`,
                  background: '#fff',
                  fontFamily: 'Press Start 2P, monospace',
                  fontSize: 12,
                  color: '#000'
                }}
              >
                <span className="mr-2">{String.fromCharCode(65 + index)}.</span>
                <span style={{fontFamily:'Press Start 2P', fontSize:12}}>{option}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
