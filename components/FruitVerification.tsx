import React, { useState } from 'react';
import { AppleIcon, BananaIcon, BurgerIcon, GrapesIcon, PizzaIcon } from './icons.tsx';

interface FruitVerificationProps {
  onVerify: (isSuccess: boolean) => void;
  error: string | null;
  walletAddress: string;
}

type Item = {
  id: string;
  name: string;
  isFruit: boolean;
  icon: React.ReactNode;
};

const ITEMS: Item[] = [
  { id: 'apple', name: 'Apple', isFruit: true, icon: <AppleIcon className="w-12 h-12 text-white" /> },
  { id: 'burger', name: 'Burger', isFruit: false, icon: <BurgerIcon className="w-12 h-12 text-white" /> },
  { id: 'grapes', name: 'Grapes', isFruit: true, icon: <GrapesIcon className="w-12 h-12 text-white" /> },
  { id: 'pizza', name: 'Pizza', isFruit: false, icon: <PizzaIcon className="w-12 h-12 text-white" /> },
  { id: 'banana', name: 'Banana', isFruit: true, icon: <BananaIcon className="w-12 h-12 text-white" /> },
];

export const FruitVerification: React.FC<FruitVerificationProps> = ({ onVerify, error, walletAddress }) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleToggleItem = (id: string) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleVerify = () => {
    const correctFruitIds = ITEMS.filter(item => item.isFruit).map(item => item.id);
    const selectedFruitIds = Array.from(selectedIds).filter(id => ITEMS.find(item => item.id === id)?.isFruit);
    const selectedNonFruitIds = Array.from(selectedIds).filter(id => !ITEMS.find(item => item.id === id)?.isFruit);

    const isSuccess = selectedFruitIds.length === correctFruitIds.length && selectedNonFruitIds.length === 0 && correctFruitIds.length > 0;
    onVerify(isSuccess);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">One Last Step! 🤖</h2>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">
            To make sure you're a super human learner and not a robot, please select all the <span className="font-bold text-yellow-300">healthy fruits</span> from the options below.
        </p>
        
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 w-full max-w-xl mb-6">
            {ITEMS.map(item => {
                const isSelected = selectedIds.has(item.id);
                return (
                    <button
                        key={item.id}
                        onClick={() => handleToggleItem(item.id)}
                        className={`group flex flex-col items-center justify-center text-center p-4 bg-white/20 rounded-2xl border-2 transition-all duration-200 transform hover:scale-105 shadow-lg ${isSelected ? 'border-yellow-300 bg-white/30 scale-105' : 'border-white/30'}`}
                        aria-pressed={isSelected}
                        aria-label={`Select ${item.name}`}
                    >
                        <div className={`transition-transform duration-200 ${isSelected ? 'transform scale-110' : ''}`}>
                          {item.icon}
                        </div>
                        <span className="mt-2 text-base font-semibold text-white transition-colors">{item.name}</span>
                    </button>
                )
            })}
        </div>

        <div className="w-full max-w-sm">
            <button
                onClick={handleVerify}
                className="w-full bg-pink-500 text-white font-bold py-3 px-6 rounded-xl text-lg hover:bg-pink-600 transition-all duration-300"
            >
                I'm Ready to Learn!
            </button>
            {error && (
                <p className="mt-4 text-yellow-300 bg-red-900/50 p-3 rounded-lg">{error}</p>
            )}
        </div>
    </div>
  );
};
