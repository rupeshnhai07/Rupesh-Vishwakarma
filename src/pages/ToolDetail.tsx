import React, { useState } from 'react';
import { ArrowLeft, Calculator as CalcIcon, User, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { GoogleAd } from '../components/Ads';

export const ToolLayout = ({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) => (
  <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/daily-tools" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-bold mb-8 hover:underline">
        <ArrowLeft size={16} className="mr-2" /> Back to Tools
      </Link>
      
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-8 border-b border-gray-50 dark:border-gray-800 bg-indigo-50/50 dark:bg-indigo-900/20 flex items-center space-x-4">
          <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm border border-gray-100 dark:border-gray-700">
            <Icon size={24} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
        </div>
        <div className="p-8">
          {children}
        </div>
        
        <div className="p-8 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-50 dark:border-gray-800">
          <GoogleAd />
        </div>
      </div>
    </div>
  </div>
);

export const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDot = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearDisplay = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operator) {
      const currentValue = prevValue || 0;
      let newValue = currentValue;

      if (operator === '+') newValue = currentValue + inputValue;
      else if (operator === '-') newValue = currentValue - inputValue;
      else if (operator === '*') newValue = currentValue * inputValue;
      else if (operator === '/') newValue = currentValue / inputValue;

      setPrevValue(newValue);
      setDisplay(String(newValue));
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  return (
    <ToolLayout title="Calculator" icon={CalcIcon}>
      <div className="max-w-xs mx-auto">
        <div className="bg-gray-900 dark:bg-black text-white p-6 rounded-2xl text-right text-4xl font-mono mb-6 overflow-hidden border border-gray-800">
          {display}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {['7', '8', '9', '/'].map(btn => (
            <button key={btn} onClick={() => isNaN(Number(btn)) ? performOperation(btn) : inputDigit(btn)} className="p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl font-bold text-lg transition-colors text-gray-900 dark:text-white">
              {btn}
            </button>
          ))}
          {['4', '5', '6', '*'].map(btn => (
            <button key={btn} onClick={() => isNaN(Number(btn)) ? performOperation(btn) : inputDigit(btn)} className="p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl font-bold text-lg transition-colors text-gray-900 dark:text-white">
              {btn}
            </button>
          ))}
          {['1', '2', '3', '-'].map(btn => (
            <button key={btn} onClick={() => isNaN(Number(btn)) ? performOperation(btn) : inputDigit(btn)} className="p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl font-bold text-lg transition-colors text-gray-900 dark:text-white">
              {btn}
            </button>
          ))}
          {['0', '.', '=', '+'].map(btn => (
            <button key={btn} onClick={() => btn === '=' ? performOperation('=') : btn === '.' ? inputDot() : isNaN(Number(btn)) ? performOperation(btn) : inputDigit(btn)} className={`p-4 rounded-xl font-bold text-lg transition-colors ${btn === '=' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white'}`}>
              {btn}
            </button>
          ))}
          <button onClick={clearDisplay} className="col-span-4 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl font-bold text-lg transition-colors mt-2">
            Clear
          </button>
        </div>
      </div>
    </ToolLayout>
  );
};

export const AgeCalculator = () => {
  const [dob, setDob] = useState('');
  const [age, setAge] = useState<{ years: number, months: number, days: number } | null>(null);

  const calculateAge = () => {
    if (!dob) return;
    const birthDate = new Date(dob);
    const today = new Date();
    
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (months < 0 || (months === 0 && days < 0)) {
      years--;
      months += 12;
    }
    if (days < 0) {
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
      months--;
    }

    setAge({ years, months, days });
  };

  return (
    <ToolLayout title="Age Calculator" icon={User}>
      <div className="space-y-8">
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Select Date of Birth</label>
          <div className="flex space-x-4">
            <input
              type="date"
              className="flex-1 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-gray-900 dark:text-white"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
            <button
              onClick={calculateAge}
              className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none"
            >
              Calculate
            </button>
          </div>
        </div>

        {age && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-3 gap-4"
          >
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl text-center border border-indigo-100 dark:border-indigo-800">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">{age.years}</div>
              <div className="text-xs text-indigo-700 dark:text-indigo-300 font-bold uppercase tracking-wider">Years</div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl text-center border border-blue-100 dark:border-blue-800">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">{age.months}</div>
              <div className="text-xs text-blue-700 dark:text-blue-300 font-bold uppercase tracking-wider">Months</div>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-2xl text-center border border-emerald-100 dark:border-emerald-800">
              <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">{age.days}</div>
              <div className="text-xs text-emerald-700 dark:text-emerald-300 font-bold uppercase tracking-wider">Days</div>
            </div>
          </motion.div>
        )}

        <div className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
          <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center">
            <Calendar size={18} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Why use this?
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            Many government forms require your exact age in years, months, and days as of a specific date. This tool helps you get that precision instantly.
          </p>
        </div>
      </div>
    </ToolLayout>
  );
};
