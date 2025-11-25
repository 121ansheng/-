import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import UploadModal from './components/UploadModal';
import InspirationCard from './components/InspirationCard';
import { InspirationItem, InspirationStatus, Stats } from './types';
import { Plus, LayoutGrid, Ghost } from 'lucide-react';

const STORAGE_KEY = 'inspovault_data';

const App: React.FC = () => {
  const [items, setItems] = useState<InspirationItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load data", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const handleUpload = (newItem: InspirationItem) => {
    setItems(prev => [newItem, ...prev]);
    showToast("Inspiration added! Time to create.");
  };

  const handleComplete = (id: string, finishedWork: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: InspirationStatus.COMPLETED,
          finishedWorkContent: finishedWork,
          completedAt: Date.now()
        };
      }
      return item;
    }));

    // Trigger celebration
    setShowConfetti(true);
    showToast("Congratulations! You've realized an idea! 🎉");
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const stats: Stats = {
    total: items.length,
    completed: items.filter(i => i.status === InspirationStatus.COMPLETED).length,
    pending: items.filter(i => i.status === InspirationStatus.PENDING).length
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 relative overflow-x-hidden">
      <Header stats={stats} />

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-center opacity-60">
            <div className="bg-gray-100 p-6 rounded-full mb-4">
              <LayoutGrid size={48} className="text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-700">Your board is empty</h2>
            <p className="text-gray-500 max-w-xs mt-2">Start accumulating inspiration for your next masterpiece.</p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="mt-6 text-indigo-600 font-semibold hover:underline"
            >
              Add your first pin
            </button>
          </div>
        ) : (
          /* Masonry Layout via Tailwind Columns */
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {items.map(item => (
              <InspirationCard 
                key={item.id} 
                item={item} 
                onComplete={handleComplete} 
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 bg-black text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform z-30 group"
      >
        <Plus size={28} className="group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* Upload Modal */}
      <UploadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onUpload={handleUpload}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-2 animate-[slideUp_0.3s_ease-out]">
           <span className="text-lg">✨</span>
           <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Confetti Overlay Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center overflow-hidden">
             {/* Simple CSS Confetti Particles Simulation */}
             {[...Array(20)].map((_, i) => (
                <div key={i} className="absolute confetti-pop" style={{
                    top: `${Math.random() * 50 + 20}%`,
                    left: `${Math.random() * 80 + 10}%`,
                    width: '10px',
                    height: '10px',
                    backgroundColor: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'][Math.floor(Math.random() * 5)],
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animationDelay: `${Math.random() * 0.2}s`
                }} />
             ))}
        </div>
      )}
    </div>
  );
};

export default App;