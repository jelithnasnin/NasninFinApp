"use client";
import { useState } from 'react';
import LiabilityInput from './LiabilityInput';
import LiabilityOutput from './LiabilityOutput';
import CreditorInput from './CreditorInput';
import CreditorOutput from './CreditorOutput';
import CreditorProfile from './CreditorProfile';

// Helper Component defined outside the Home function
function InfoCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
      <p className="text-[10px] text-gray-500 font-bold uppercase">{label}</p>
      <p className="font-bold text-sm text-gray-800 truncate">{value || 'N/A'}</p>
    </div>
  );
}

export default function Home() {
  const [liabilities, setLiabilities] = useState<any[]>([]);
  const [creditors, setCreditors] = useState<any[]>([]);
  const [showInput, setShowInput] = useState(false);
  const [showCreditorModal, setShowCreditorModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [viewingCreditor, setViewingCreditor] = useState<any>(null);
  const [viewingLiability, setViewingLiability] = useState<any>(null); // Added missing state

  const usedColors = creditors.map(c => c.color);

  const handleUpdateCreditor = (updatedCreditor: any, updatedLiability: any) => {
    setCreditors(creditors.map(c => c.id === updatedCreditor.id ? updatedCreditor : c));
    setLiabilities(liabilities.map(l => l.name === updatedLiability.name ? updatedLiability : l));
  };

  return (
    <main className="min-h-screen p-8 bg-gray-950 text-white">
      <h1 className="text-2xl font-bold text-center mb-8">Nasnin Finance Tracker</h1>
      
      <LiabilityOutput 
        data={liabilities} 
        creditors={creditors}
        onUpdateCreditor={handleUpdateCreditor}
        onNewEntry={() => { setEditingItem(null); setShowInput(true); }}
        onEdit={(item: any) => { setEditingItem(item); setShowInput(true); }}
        onDetails={(item: any) => setViewingLiability(item)} // Connected correctly
      />

      <CreditorOutput 
        creditors={creditors} 
        liabilities={liabilities}
        onEdit={(c: any) => { setEditingItem(c); setShowCreditorModal(true); }}
        onDetails={(c: any) => setViewingCreditor(c)}
        onAddCreditor={() => { setEditingItem(null); setShowCreditorModal(true); }}
      />

      {/* Liability Details Modal */}
      {viewingLiability && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-3xl w-full max-w-lg shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto text-black">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-xl">{viewingLiability.name}</h3>
              <button onClick={() => setViewingLiability(null)} className="text-gray-400 hover:text-black text-2xl font-bold">×</button>
            </div>

            <div className="space-y-6">
              {viewingLiability.type === 'Personal' ? (
                <div className="grid grid-cols-2 gap-4">
                  <InfoCard label="Category" value={viewingLiability.category} />
                  <InfoCard label="Direction" value={viewingLiability.direction} />
                  <InfoCard label="Amount" value={`₹${parseFloat(viewingLiability.amount || 0).toLocaleString()}`} />
                  <InfoCard label="Status" value={viewingLiability.status} />
                  <InfoCard label="Terms" value={viewingLiability.terms} />
                  <InfoCard label="Total Repaid" value={`₹${viewingLiability.totalRepaid || 0}`} />
                  <div className="col-span-2"><InfoCard label="Context" value={viewingLiability.context} /></div>
                  <div className="col-span-2"><InfoCard label="Doc/Link" value={viewingLiability.docLink} /></div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <InfoCard label="Principal" value={`₹${parseFloat(viewingLiability.amount || 0).toLocaleString()}`} />
                  <InfoCard label="Interest Rate" value={`${viewingLiability.interest}%`} />
                  <InfoCard label="EMI Amount" value={`₹${viewingLiability.emi}`} />
                  <InfoCard label="EMI Day" value={viewingLiability.day} />
                  <InfoCard label="Tenure" value={`${viewingLiability.tenure} months`} />
                  <InfoCard label="Calc Type" value={viewingLiability.calcType} />
                  <InfoCard label="Processing Fees" value={`₹${viewingLiability.processingFees || 0}`} />
                  <InfoCard label="Late Fees" value={`₹${viewingLiability.lateFees || 0}`} />
                  <div className="col-span-2"><InfoCard label="Collateral" value={viewingLiability.collateral} /></div>
                  <div className="col-span-2"><InfoCard label="Doc/Link" value={viewingLiability.docLink} /></div>
                </div>
              )}
            </div>

            <div className="flex justify-start mt-8">
              <button 
                onClick={() => { setViewingLiability(null); setEditingItem(viewingLiability); setShowInput(true); }} 
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold"
              >
                Edit Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Existing Modals */}
      {showInput && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-3xl w-full max-w-md text-black shadow-2xl">
            <LiabilityInput 
              onAdd={(l: any) => { 
                if (editingItem) setLiabilities(liabilities.map(x => x === editingItem ? l : x));
                else setLiabilities([...liabilities, l]);
                setShowInput(false); setEditingItem(null); 
              }} 
              initialData={editingItem} 
              creditors={creditors} 
              onClose={() => setShowInput(false)} 
            />
          </div>
        </div>
      )}

      {showCreditorModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm text-black shadow-2xl">
            <CreditorInput 
              onAdd={(c: any) => { 
                if (editingItem) setCreditors(creditors.map(item => item.id === editingItem.id ? c : item));
                else setCreditors([...creditors, { ...c, id: Date.now() }]);
                setShowCreditorModal(false); setEditingItem(null);
              }} 
              onClose={() => { setShowCreditorModal(false); setEditingItem(null); }}
              usedColors={usedColors}
              initialData={editingItem}
            />
          </div>
        </div>
      )}

      {viewingCreditor && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto p-4">
          <CreditorProfile 
            creditor={viewingCreditor} 
            liabilities={liabilities} 
            onClose={() => setViewingCreditor(null)} 
          />
        </div>
      )}
    </main>
  );
}