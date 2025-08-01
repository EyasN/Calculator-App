'use client';
import { useState } from 'react';
import { evaluate } from 'mathjs';


export default function Home() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const operators = ['/', '*', '-', '+'];

  const handleClick = (value: string) => {
    if (value === '=') {
      calculate();
      setInput('');
    } else {
      setInput((prev) => prev + value);
    }
  };

  const calculate = () => {
  try {
    const res = evaluate(input);
    setResult(res);
  } catch (error) {
    setResult(NaN);
  }
};


  const clear = () => {
    setInput('');
    setResult(null);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-xs">
        
        <h1 className="text-2xl font-bold mb-4 text-center">🧮 Calculator</h1>
        <div className="bg-gray-200 rounded p-2 text-right text-xl font-mono mb-2 min-h-[2rem]">
          {input || '0'}
        </div>
        <div className="text-right text-lg mb-4 text-gray-600">
          {result !== null && <span>= {result}</span>}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map((val) => (
            <button
              key={val}
              onClick={() => handleClick(val)}
              className={`font-bold py-2 rounded ${
                val === '='
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : operators.includes(val)
                    ? 'bg-pink-500 hover:bg-pink-600 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {val}
            </button>
          ))}
          <button
            onClick={clear}
            className="col-span-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded"
          >
            Clear
          </button>
        </div>
      </div>
    </main>
  );
}
