"use client";
import { useState, useEffect } from 'react';

const COLOR_MAP: { [key: string]: string } = {
  'Grey': '#9CA3AF', 'Red': '#EF4444', 'Blue': '#3B82F6', 
  'Green': '#22C55E', 'Yellow': '#EAB308', 'Purple': '#A855F7', 'Orange': '#F97316'
};

export default function CreditorInput({ onAdd, onClose, usedColors = [], initialData }: any) {
  const [activeTab, setActiveTab] = useState<'personal' | 'institutional'>('personal');
  const [form, setForm] = useState<any>({ color: 'Grey' });
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
      setActiveTab(initialData.type || 'personal');
    }
  }, [initialData]);

  const handleRegister = () => {
    // Calculate limit safely
    const limit = parseFloat(form.limit || 0);
    
    onAdd({
      ...form,
      type: activeTab,
      limit: limit,
      available: limit, // Initialize available balance
      used: 0,
      color: COLOR_MAP[form.color]
    });
  };

  const availableColors = Object.keys(COLOR_MAP).filter(c => !usedColors.includes(c) || c === initialData?.color || c === 'Grey');

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold">{initialData ? 'Edit Creditor' : 'Add Creditor'}</h2>
        <button onClick={onClose} className="text-sm font-bold text-gray-500">✕ Close</button>
      </div>

      <div className="flex bg-gray-100 rounded-lg p-1">
        <button onClick={() => setActiveTab('personal')} className={`flex-1 py-2 rounded text-sm font-medium ${activeTab === 'personal' ? 'bg-white shadow' : ''}`}>Personal</button>
        <button onClick={() => setActiveTab('institutional')} className={`flex-1 py-2 rounded text-sm font-medium ${activeTab === 'institutional' ? 'bg-white shadow' : ''}`}>Institutional</button>
      </div>

      <div className="space-y-2">
        {activeTab === 'personal' ? (
          <>
            <input placeholder="Name" value={form.name || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, name: e.target.value})} />
            <input placeholder="Relation" value={form.relation || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, relation: e.target.value})} />
            <input placeholder="Interest/Return Expectation" value={form.interest || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, interest: e.target.value})} />
            <input placeholder="Flexibility Level" value={form.flexibility || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, flexibility: e.target.value})} />
            <input placeholder="Context" value={form.context || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, context: e.target.value})} />
            <input placeholder="Repayment Terms" value={form.terms || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, terms: e.target.value})} />
          </>
        ) : (
          <>
            <input placeholder="Entity Name" value={form.name || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, name: e.target.value})} />
            <input placeholder="Type of Credit" value={form.creditType || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, creditType: e.target.value})} />
            <input placeholder="Credit Limit" type="number" value={form.limit || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, limit: e.target.value})} />
            <input placeholder="Interest Rate %" type="number" value={form.interest || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, interest: e.target.value})} />
            <input placeholder="Repayment Cycle" value={form.cycle || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, cycle: e.target.value})} />
            <input placeholder="Processing Fees" type="number" value={form.fees || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, fees: e.target.value})} />
            <input placeholder="Prepayment Clause" value={form.prepayment || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, prepayment: e.target.value})} />
            <input type="date" value={form.renewalDate || ''} className="w-full p-2.5 border rounded-lg" onChange={e => setForm({...form, renewalDate: e.target.value})} />
          </>
        )}
      </div>

      <div className="relative">
        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 block">Profile Color</label>
        <div onClick={() => setShowPicker(!showPicker)} className="p-2.5 border border-blue-400 rounded-lg cursor-pointer bg-white flex justify-between items-center">
          <span className="text-sm">{form.color}</span>
          <div className="w-6 h-6 rounded-full border flex items-center justify-center bg-gray-100">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLOR_MAP[form.color] }} />
          </div>
        </div>
        {showPicker && (
          <div className="absolute w-full bg-white border border-gray-200 mt-1 rounded-lg shadow-xl z-50">
            {availableColors.map(c => (
              <div key={c} onClick={() => { setForm({...form, color: c}); setShowPicker(false); }} className="p-2.5 flex justify-between items-center cursor-pointer hover:bg-gray-50">
                <span className="text-sm">{c}</span>
                <div className="w-6 h-6 rounded-full border flex items-center justify-center bg-gray-100">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLOR_MAP[c] }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <button onClick={handleRegister} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
        {initialData ? 'Update Creditor' : 'Register Creditor'}
      </button>
    </div>
  );
}