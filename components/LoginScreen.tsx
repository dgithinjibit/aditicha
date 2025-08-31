import React from 'react';
import { SparklesIcon, WalletIcon, LoadingSpinner } from './icons.tsx';

interface LoginScreenProps {
  onConnect: () => void;
  isConnecting: boolean;
  error: string | null;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onConnect, isConnecting, error }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center">
      <SparklesIcon className="w-20 h-20 text-yellow-300" />
      <h1 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-2">Welcome to Mwalimu AI</h1>
      <p className="text-lg text-white/80 mb-8 max-w-md mx-auto">
        Your personal, friendly AI learning partner for the Kenyan CBC curriculum.
      </p>
      
      <div className="w-full max-w-sm">
        <button
          onClick={onConnect}
          disabled={isConnecting}
          className="w-full flex items-center justify-center gap-3 bg-pink-500 text-white font-bold py-4 px-6 rounded-xl text-lg hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 disabled:bg-pink-400 disabled:cursor-wait"
          aria-label="Connect with Crypto Wallet"
        >
          {isConnecting ? (
            <>
              <LoadingSpinner className="w-6 h-6" />
              <span>Connecting...</span>
            </>
          ) : (
            <>
              <WalletIcon className="w-7 h-7" />
              <span>Connect with Wallet</span>
            </>
          )}
        </button>
        {error && (
          <p className="mt-4 text-yellow-300 bg-red-900/50 p-3 rounded-lg">{error}</p>
        )}
         <p className="text-xs text-white/50 mt-4">
            Connect your MetaMask wallet to begin your learning adventure.
        </p>
      </div>
    </div>
  );
};
