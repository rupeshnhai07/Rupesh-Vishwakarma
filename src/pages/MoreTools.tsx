import React, { useState } from 'react';
import { ToolLayout } from './ToolDetail';
import { Lock, RefreshCw, Copy, Check, QrCode, Percent, IndianRupee, Type, ListTodo, Plus, Trash2, Globe, FileText, Save, FileImage, PenTool, Download, Maximize2, Minimize2, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { jsPDF } from 'jspdf';
import { useRef, useEffect } from 'react';

export const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ01233456789!@#$%^&*()_+";
    let retVal = "";
    for (let i = 0, n = charset.length; i < length; ++i) {
      retVal += charset.charAt(Math.floor(Math.random() * n));
    }
    setPassword(retVal);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout title="Password Generator" icon={Lock}>
      <div className="space-y-8">
        <div className="relative">
          <input
            type="text"
            readOnly
            value={password}
            placeholder="Click generate to create a password"
            className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 font-mono text-lg pr-12 text-gray-900 dark:text-white"
          />
          {password && (
            <button onClick={copyToClipboard} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400">
              {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
            </button>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Password Length: {length}</label>
          <input
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <button
          onClick={generate}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center"
        >
          <RefreshCw size={18} className="mr-2" /> Generate Secure Password
        </button>
      </div>
    </ToolLayout>
  );
};

export const QRGenerator = () => {
  const [text, setText] = useState('');

  return (
    <ToolLayout title="QR Code Generator" icon={QrCode}>
      <div className="space-y-8">
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Enter Text or URL</label>
          <input
            type="text"
            placeholder="https://example.com"
            className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        {text && (
          <div className="flex flex-col items-center p-8 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
            <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
              <QRCodeSVG value={text} size={200} />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Scan this QR code with any mobile device</p>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const GSTCalculator = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState(18);
  const [type, setType] = useState<'add' | 'remove'>('add');

  const gstAmount = type === 'add' 
    ? (Number(amount) * rate) / 100 
    : Number(amount) - (Number(amount) * (100 / (100 + rate)));
  
  const totalAmount = type === 'add' 
    ? Number(amount) + gstAmount 
    : Number(amount);

  return (
    <ToolLayout title="GST Calculator" icon={Percent}>
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setType('add')}
            className={`py-3 rounded-xl font-bold text-sm transition-all ${type === 'add' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
          >
            Add GST
          </button>
          <button
            onClick={() => setType('remove')}
            className={`py-3 rounded-xl font-bold text-sm transition-all ${type === 'remove' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
          >
            Remove GST
          </button>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Amount (₹)</label>
          <div className="relative">
            <IndianRupee size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="number"
              placeholder="Enter amount"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">GST Rate (%)</label>
          <div className="grid grid-cols-4 gap-3">
            {[5, 12, 18, 28].map(r => (
              <button
                key={r}
                onClick={() => setRate(r)}
                className={`py-3 rounded-xl font-bold text-sm transition-all ${rate === r ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-2 border-indigo-600 dark:border-indigo-400' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-700'}`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        {amount && (
          <div className="p-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-indigo-700 dark:text-indigo-300 font-medium">Net Amount</span>
              <span className="text-indigo-900 dark:text-indigo-100 font-bold">₹{type === 'add' ? Number(amount).toFixed(2) : (Number(amount) - gstAmount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-indigo-700 dark:text-indigo-300 font-medium">GST Amount ({rate}%)</span>
              <span className="text-indigo-900 dark:text-indigo-100 font-bold">₹{gstAmount.toFixed(2)}</span>
            </div>
            <div className="pt-4 border-t border-indigo-200 dark:border-indigo-800 flex justify-between items-center">
              <span className="text-indigo-900 dark:text-indigo-100 font-extrabold text-lg">Total Amount</span>
              <span className="text-indigo-900 dark:text-indigo-100 font-extrabold text-xl">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');

  const calculateEMI = () => {
    const p = Number(loanAmount);
    const r = Number(interestRate) / 12 / 100;
    const n = Number(tenure);
    if (p && r && n) {
      const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return emi;
    }
    return 0;
  };

  const emi = calculateEMI();
  const totalPayment = emi * Number(tenure);
  const totalInterest = totalPayment - Number(loanAmount);

  return (
    <ToolLayout title="EMI Calculator" icon={IndianRupee}>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Loan Amount (₹)</label>
          <input
            type="number"
            className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            placeholder="e.g. 500000"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Interest Rate (% p.a.)</label>
          <input
            type="number"
            className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            placeholder="e.g. 8.5"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Tenure (Months)</label>
          <input
            type="number"
            className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            placeholder="e.g. 60"
          />
        </div>

        {emi > 0 && (
          <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800 space-y-4">
            <div className="flex justify-between">
              <span className="text-indigo-700 dark:text-indigo-300">Monthly EMI</span>
              <span className="text-indigo-900 dark:text-indigo-100 font-bold">₹{emi.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-indigo-700 dark:text-indigo-300">Total Interest</span>
              <span className="text-indigo-900 dark:text-indigo-100 font-bold">₹{totalInterest.toFixed(2)}</span>
            </div>
            <div className="pt-4 border-t border-indigo-200 dark:border-indigo-800 flex justify-between">
              <span className="text-indigo-900 dark:text-indigo-100 font-bold">Total Payment</span>
              <span className="text-indigo-900 dark:text-indigo-100 font-bold">₹{totalPayment.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const WordCounter = () => {
  const [text, setText] = useState('');
  
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const sentences = text.split(/[.!?]+/).filter(Boolean).length;
  const paragraphs = text.split(/\n+/).filter(Boolean).length;

  return (
    <ToolLayout title="Word Counter" icon={Type}>
      <div className="space-y-6">
        <textarea
          className="w-full h-64 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white resize-none"
          placeholder="Paste or type your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{words}</div>
            <div className="text-xs text-gray-500 uppercase font-bold">Words</div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{characters}</div>
            <div className="text-xs text-gray-500 uppercase font-bold">Chars</div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{sentences}</div>
            <div className="text-xs text-gray-500 uppercase font-bold">Sentences</div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{paragraphs}</div>
            <div className="text-xs text-gray-500 uppercase font-bold">Paragraphs</div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export const ToDoList = () => {
  const [todos, setTodos] = useState<{ id: number, text: string, completed: boolean }[]>([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input.trim(), completed: false }]);
      setInput('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <ToolLayout title="To-Do List" icon={ListTodo}>
      <div className="space-y-6">
        <div className="flex space-x-2">
          <input
            type="text"
            className="flex-1 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button
            onClick={addTodo}
            className="p-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
          >
            <Plus size={24} />
          </button>
        </div>
        <div className="space-y-3">
          {todos.map(todo => (
            <div key={todo.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 group">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${todo.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 dark:border-gray-600'}`}
                >
                  {todo.completed && <Check size={14} />}
                </button>
                <span className={`text-gray-900 dark:text-white ${todo.completed ? 'line-through text-gray-400 dark:text-gray-600' : ''}`}>
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => removeTodo(todo.id)}
                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export const CurrencyConverter = () => {
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');
  const [rate, setRate] = useState(83.15); // Hardcoded for demo, could fetch from API

  const converted = (Number(amount) * rate).toFixed(2);

  return (
    <ToolLayout title="Currency Converter" icon={Globe}>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Amount</label>
          <input
            type="number"
            className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">From</label>
            <select
              className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">To</label>
            <select
              className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
              <option value="INR">INR - Indian Rupee</option>
              <option value="USD">USD - US Dollar</option>
            </select>
          </div>
        </div>
        <div className="p-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800 text-center">
          <div className="text-sm text-indigo-700 dark:text-indigo-300 mb-2">{amount} {from} =</div>
          <div className="text-4xl font-bold text-indigo-900 dark:text-indigo-100">{converted} {to}</div>
          <div className="text-xs text-indigo-500 dark:text-indigo-400 mt-4">1 {from} = {rate} {to}</div>
        </div>
      </div>
    </ToolLayout>
  );
};

export const QuickNotes = () => {
  const [note, setNote] = useState(localStorage.getItem('quick-note') || '');
  const [saved, setSaved] = useState(false);

  const saveNote = () => {
    localStorage.setItem('quick-note', note);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <ToolLayout title="Quick Notes" icon={FileText}>
      <div className="space-y-6">
        <textarea
          className="w-full h-96 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white resize-none font-medium"
          placeholder="Start typing your notes here..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button
          onClick={saveNote}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center shadow-lg shadow-indigo-100 dark:shadow-none"
        >
          {saved ? <Check size={18} className="mr-2" /> : <Save size={18} className="mr-2" />}
          {saved ? 'Saved Locally' : 'Save Note'}
        </button>
        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
          Notes are saved in your browser's local storage.
        </p>
      </div>
    </ToolLayout>
  );
};

export const ImageToPDF = () => {
  const [images, setImages] = useState<string[]>([]);
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImages(prev => [...prev, event.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const generatePDF = () => {
    const pdf = new jsPDF();
    images.forEach((img, index) => {
      if (index > 0) pdf.addPage();
      pdf.addImage(img, 'JPEG', 10, 10, 190, 280);
    });
    pdf.save('converted.pdf');
  };

  return (
    <ToolLayout title="Image to PDF" icon={FileImage}>
      <div className="space-y-6">
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center bg-gray-50 dark:bg-gray-800/50">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="image-upload"
          />
          <label htmlFor="image-upload" className="cursor-pointer">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus size={32} />
            </div>
            <p className="text-gray-900 dark:text-white font-bold">Click to upload images</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">PNG, JPG, JPEG supported</p>
          </label>
        </div>

        {images.length > 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {images.map((img, i) => (
                <div key={i} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                  <img src={img} alt={`upload-${i}`} className="w-full h-full object-cover" />
                  <button
                    onClick={() => setImages(prev => prev.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={generatePDF}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
              <Download size={18} className="mr-2" /> Download PDF
            </button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const DigitalSignature = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const rect = canvas.getBoundingClientRect();
      const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx?.beginPath();
      ctx?.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const rect = canvas.getBoundingClientRect();
      const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx?.lineTo(x, y);
      ctx?.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'signature.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <ToolLayout title="Digital Signature" icon={PenTool}>
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <canvas
            ref={canvasRef}
            width={600}
            height={300}
            className="w-full h-[300px] cursor-crosshair touch-none"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={clear}
            className="py-4 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Clear Canvas
          </button>
          <button
            onClick={download}
            className="py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center"
          >
            <Download size={18} className="mr-2" /> Download Signature
          </button>
        </div>
        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
          Draw your signature above and download it as a transparent PNG.
        </p>
      </div>
    </ToolLayout>
  );
};

export const ImageResizer = () => {
  const [image, setImage] = useState<string | null>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setImage(event.target?.result as string);
          setWidth(img.width);
          setHeight(img.height);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (canvas && image) {
      const img = new Image();
      img.onload = () => {
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        const link = document.createElement('a');
        link.download = 'resized-image.png';
        link.href = canvas.toDataURL();
        link.click();
      };
      img.src = image;
    }
  };

  return (
    <ToolLayout title="Image Resizer" icon={Maximize2}>
      <div className="space-y-6">
        {!image ? (
          <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center bg-gray-50 dark:bg-gray-800/50">
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" id="resize-upload" />
            <label htmlFor="resize-upload" className="cursor-pointer">
              <Plus size={32} className="mx-auto mb-4 text-indigo-600" />
              <p className="font-bold">Upload Image to Resize</p>
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2">Width (px)</label>
                <input
                  type="number"
                  className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Height (px)</label>
                <input
                  type="number"
                  className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                />
              </div>
            </div>
            <button
              onClick={download}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
              <Download size={18} className="mr-2" /> Download Resized Image
            </button>
            <canvas ref={canvasRef} className="hidden" />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const ImageCompressor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [quality, setQuality] = useState(0.8);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setImage(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (canvas && image) {
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0);
        const link = document.createElement('a');
        link.download = 'compressed-image.jpg';
        link.href = canvas.toDataURL('image/jpeg', quality);
        link.click();
      };
      img.src = image;
    }
  };

  return (
    <ToolLayout title="Image Compressor" icon={Minimize2}>
      <div className="space-y-6">
        {!image ? (
          <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center bg-gray-50 dark:bg-gray-800/50">
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" id="compress-upload" />
            <label htmlFor="compress-upload" className="cursor-pointer">
              <Plus size={32} className="mx-auto mb-4 text-indigo-600" />
              <p className="font-bold">Upload Image to Compress</p>
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2">Quality: {Math.round(quality * 100)}%</label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <button
              onClick={download}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
              <Download size={18} className="mr-2" /> Download Compressed Image
            </button>
            <canvas ref={canvasRef} className="hidden" />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const PlaceholderTool = ({ title, icon: Icon, externalLink, description }: { title: string, icon: any, externalLink: string, description: string }) => {
  return (
    <ToolLayout title={title} icon={Icon}>
      <div className="text-center space-y-6 py-8">
        <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto">
          <Icon size={40} />
        </div>
        <div className="max-w-md mx-auto">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8">{description}</p>
          <a
            href={externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 dark:shadow-none"
          >
            Use External Tool <ExternalLink size={18} className="ml-2" />
          </a>
        </div>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          We recommend using this trusted external service for complex document processing.
        </p>
      </div>
    </ToolLayout>
  );
};

export const PDFToWord = () => (
  <PlaceholderTool
    title="PDF to Word"
    icon={FileText}
    externalLink="https://www.ilovepdf.com/pdf_to_word"
    description="Convert your PDF files to editable Word documents with high accuracy using our recommended tool."
  />
);

export const BackgroundRemover = () => (
  <PlaceholderTool
    title="Background Remover"
    icon={Trash2}
    externalLink="https://www.remove.bg/"
    description="Remove image backgrounds automatically in 5 seconds with just one click using this powerful AI tool."
  />
);

export const PassportPhotoMaker = () => (
  <PlaceholderTool
    title="Passport Photo Maker"
    icon={Type}
    externalLink="https://www.cutout.pro/passport-photo-maker"
    description="Create professional passport-size photos online with correct dimensions and background."
  />
);
