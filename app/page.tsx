"use client";

import { useState } from 'react';

import LiabilityInput from './LiabilityInput';

import LiabilityOutput from './LiabilityOutput';

import CreditorInput from './CreditorInput';

import CreditorOutput from './CreditorOutput';

import CreditorProfile from './CreditorProfile';



export default function Home() {

  const [liabilities, setLiabilities] = useState<any[]>([]);

  const [creditors, setCreditors] = useState<any[]>([]);

  const [showInput, setShowInput] = useState(false);

  const [showCreditorModal, setShowCreditorModal] = useState(false);

  const [editingItem, setEditingItem] = useState<any>(null);

  const [viewingCreditor, setViewingCreditor] = useState<any>(null);



  const usedColors = creditors.map(c => c.color);



  // Synchronizes creditor balances and liability assignments[cite: 3]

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

      />



      <CreditorOutput 

        creditors={creditors} 

        liabilities={liabilities}

        onEdit={(c: any) => { setEditingItem(c); setShowCreditorModal(true); }}

        onDetails={(c: any) => setViewingCreditor(c)}

        onAddCreditor={() => { setEditingItem(null); setShowCreditorModal(true); }}

      />



      {/* Modals and Inputs remain unchanged to preserve existing features[cite: 3] */}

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

                if (editingItem) {

                  setCreditors(creditors.map(item => item.id === editingItem.id ? c : item));

                } else {

                  setCreditors([...creditors, { ...c, id: Date.now() }]);

                }

                setShowCreditorModal(false); 

                setEditingItem(null);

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



