"use client";
import { useState, useEffect } from 'react';

export default function LiabilityInput({ onAdd, onClose, initialData }: { onAdd: (entry: any) => void, onClose: () => void, initialData?: any }) {
  const [activeTab, setActiveTab] = useState<'personal' | 'institutional' | null>(initialData?.type?.toLowerCase() as any || 'personal');
  const [form, setForm] = useState<any>(initialData || {});
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
      setActiveTab(initialData.type?.toLowerCase() as any);
    }
  }, [initialData]);

  const handleRegister = () => {
    onAdd({ ...form, type: activeTab === 'personal' ? 'Personal' : 'Institutional' });
    setForm({});
    setShowAdvanced(false);
  };

  return (
    <div className="max-w-md mx-auto relative">
      {/* Close Button */}
      <button 
        onClick={onClose} 
        className="absolute -top-10 -right-2 p-2 bg-gray-200 rounded-full hover:bg-gray-300 z-50 text-black font-bold"
      >
        ✕
      </button>

      {/* Scrollable Container */}
      <div className="max-h-[70vh] overflow-y-auto pr-2">
        <div className="relative flex p-1 bg-gray-900 rounded-2xl border border-gray-700 mb-4">
          <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-xl shadow-sm transition-transform duration-300 ease-in-out ${activeTab === 'personal' ? 'translate-x-0' : activeTab === 'institutional' ? 'translate-x-full' : 'opacity-0'}`} />
          <button onClick={() => setActiveTab('personal')} className={`relative flex-1 py-3 text-sm font-medium z-10 transition-colors ${activeTab === 'personal' ? 'text-black' : 'text-white'}`}>Personal</button>
          <button onClick={() => setActiveTab('institutional')} className={`relative flex-1 py-3 text-sm font-medium z-10 transition-colors ${activeTab === 'institutional' ? 'text-black' : 'text-white'}`}>Institutional</button>
        </div>

        {activeTab === 'personal' && (
          <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm text-black">
            <h3 className="font-semibold mb-4 text-lg">Personal Debt</h3>
            <input placeholder="Name" value={form.name || ''} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="Category/Type" value={form.category || ''} onChange={(e) => setForm({...form, category: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <select value={form.direction || 'I Owe'} onChange={(e) => setForm({...form, direction: e.target.value})} className="w-full p-2 mb-3 border rounded bg-white">
              <option>I Owe</option>
              <option>Owes Me</option>
            </select>
            <input placeholder="Amount" type="number" value={form.amount || ''} onChange={(e) => setForm({...form, amount: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="Context" value={form.context || ''} onChange={(e) => setForm({...form, context: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input type="date" value={form.date || ''} onChange={(e) => setForm({...form, date: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="Status" value={form.status || ''} onChange={(e) => setForm({...form, status: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="Repayment Terms" value={form.terms || ''} onChange={(e) => setForm({...form, terms: e.target.value})} className="w-full p-2 mb-3 border rounded" />

            <div className="border-t pt-4 mt-2 mb-4">
              <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="text-sm font-bold text-blue-600 underline">
                {showAdvanced ? '− Hide Advanced Options' : '+ Show Advanced Options'}
              </button>
              {showAdvanced && (
                <div className="grid grid-cols-1 gap-3 mt-4">
                  <input type="number" placeholder="Total Repaid So Far" value={form.totalRepaid || ''} className="p-2 border rounded text-sm" onChange={e => setForm({...form, totalRepaid: e.target.value})} />
                  <input type="date" placeholder="Next Follow-up Date" value={form.followUp || ''} className="p-2 border rounded text-sm" onChange={e => setForm({...form, followUp: e.target.value})} />
                  <input placeholder="Supporting Document/Link" value={form.docLink || ''} className="p-2 border rounded text-sm" onChange={e => setForm({...form, docLink: e.target.value})} />
                </div>
              )}
            </div>

            <button onClick={handleRegister} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold mt-2 sticky bottom-0">{initialData ? 'Update Liability' : 'Register Liability'}</button>
          </div>
        )}
        
        {activeTab === 'institutional' && (
          <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm text-black">
            <h3 className="font-semibold mb-4 text-lg">Institutional Loan</h3>
            <input placeholder="Entity Name" value={form.name || ''} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="Principal Amount" type="number" value={form.amount || ''} onChange={(e) => setForm({...form, amount: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="Interest Rate %" type="number" value={form.interest || ''} onChange={(e) => setForm({...form, interest: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="EMI Amount" type="number" value={form.emi || ''} onChange={(e) => setForm({...form, emi: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <input placeholder="Day of EMI (1-31)" type="number" value={form.day || ''} onChange={(e) => setForm({...form, day: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            <div className="flex gap-2">
               <input type="month" value={form.startMonth || ''} onChange={(e) => setForm({...form, startMonth: e.target.value})} className="w-full p-2 mb-3 border rounded" />
               <input placeholder="Tenure (Months)" type="number" value={form.tenure || ''} onChange={(e) => setForm({...form, tenure: e.target.value})} className="w-full p-2 mb-3 border rounded" />
            </div>
            <select value={form.calcType || 'Simple Interest'} onChange={(e) => setForm({...form, calcType: e.target.value})} className="w-full p-2 mb-3 border rounded bg-white">
              <option>Simple Interest</option>
              <option>Compound Interest</option>
            </select>

            <div className="border-t pt-4 mt-2 mb-4">
              <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="text-sm font-bold text-blue-600 underline">
                {showAdvanced ? '− Hide Advanced Options' : '+ Show Advanced Options'}
              </button>
              {showAdvanced && (
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <input type="number" placeholder="Processing Fees" value={form.processingFees || ''} className="p-2 border rounded text-sm" onChange={e => setForm({...form, processingFees: e.target.value})} />
                  <input type="number" placeholder="Doc Charges" value={form.docCharges || ''} className="p-2 border rounded text-sm" onChange={e => setForm({...form, docCharges: e.target.value})} />
                  <input placeholder="Prepayment Penalty" value={form.prepaymentPenalty || ''} className="p-2 border rounded text-sm col-span-2" onChange={e => setForm({...form, prepaymentPenalty: e.target.value})} />
                  <input type="number" placeholder="Late Payment Fees" value={form.lateFees || ''} className="p-2 border rounded text-sm" onChange={e => setForm({...form, lateFees: e.target.value})} />
                  <input placeholder="Moratorium Period" value={form.moratorium || ''} className="p-2 border rounded text-sm" onChange={e => setForm({...form, moratorium: e.target.value})} />
                  <input placeholder="Security/Collateral" value={form.collateral || ''} className="p-2 border rounded text-sm col-span-2" onChange={e => setForm({...form, collateral: e.target.value})} />
                  <input placeholder="Renewal Terms" value={form.renewalTerms || ''} className="p-2 border rounded text-sm col-span-2" onChange={e => setForm({...form, renewalTerms: e.target.value})} />
                  <input placeholder="Supporting Document/Link" value={form.docLink || ''} className="p-2 border rounded text-sm col-span-2" onChange={e => setForm({...form, docLink: e.target.value})} />
                </div>
              )}
            </div>

            <button onClick={handleRegister} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold mt-2 sticky bottom-0">{initialData ? 'Update Loan' : 'Register Loan'}</button>
          </div>
        )}
      </div>
    </div>
  );
}