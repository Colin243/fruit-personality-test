import { PixelEmoji } from "./ui/PixelEmoji";

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center gap-3 mb-6">
            <PixelEmoji type="Strawberry" size={80} />
          </div>

          <h1 className="title-big" style={{ fontFamily: 'Press Start 2P, monospace', fontWeight: 700 }}>
            THE FRUIT AURA
          </h1>
          <div style={{height:6, width:160, margin:'6px auto 0'}}/>

          <p className="text-xl" style={{ fontFamily: 'Nunito, sans-serif', color: '#666' }}>
            A mystical journey awaits...
          </p>
        </div>

        <div className="bg-white/80 rounded-3xl p-8 shadow-lg sketch-card">
          <div className="space-y-4 mb-8">
            <p style={{ fontFamily: 'Nunito, sans-serif', fontSize: '16px', color: '#555', lineHeight: '1.6' }}>
              You've stumbled upon a magical fruit market hidden between reality and dreams. Every choice you make will reveal something about your inner self...
            </p>
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: '#999' }}>
              <span>✨</span>
              <span style={{ fontFamily: 'Nunito, sans-serif' }}>A whimsical adventure</span>
              <span>•</span>
              <span style={{ fontFamily: 'Nunito, sans-serif' }}>3 minutes</span>
              <span>✨</span>
            </div>
          </div>

          <div style={{display:'flex',justifyContent:'center'}}>
            <button onClick={onStart} className="sketch-btn" style={{width:'280px'}}>ENTER THE MARKET</button>
          </div>
        </div>

        <p className="text-sm" style={{ fontFamily: 'Nunito, sans-serif', color: '#999' }}>
          Made with love for you ♡
        </p>
      </div>
    </div>
  );
}
