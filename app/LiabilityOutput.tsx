"use client";
import { useState } from 'react';

export default function LiabilityOutput({ data, creditors = [], onUpdateCreditor, onNewEntry, onEdit }: any) {
  const [baseDate, setBaseDate] = useState(() => { const d = new Date(); d.setMonth(d.getMonth() - 3); return d; });
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [activeCell, setActiveCell] = useState<{item: any, month: string} | null>(null);

  const headers = [...Array(12)].map((_, i) => { const d = new Date(baseDate); d.setMonth(d.getMonth() + i); return d.toISOString().slice(0, 7); });
  const navigate = (dir: number) => { const d = new Date(baseDate); d.setMonth(d.getMonth() + (dir * 3)); setBaseDate(d); };

  const handleAssignCreditor = (creditor: any) => {
    if (!activeCell) return;
    const { item, month } = activeCell;
    if (item[`color_${month}`]) return; 

    const emi = Math.round(item.amount / (parseInt(item.tenure) || 1));
    const updatedCreditor = {
      ...creditor,
      used: (creditor.used || 0) + emi,
      available: (creditor.limit || 0) - ((creditor.used || 0) + emi)
    };
    
    onUpdateCreditor(updatedCreditor, { 
      ...item, 
      [month]: creditor.name, 
      creditorId: creditor.id,
      [`color_${month}`]: creditor.color 
    });
    setActiveCell(null);
  };

  return (
    <div className="p-6 bg-white rounded-3xl border shadow-lg text-black overflow-x-auto">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl">Financial Timeline</h3>
        <button onClick={onNewEntry} className="bg-black text-white px-4 py-2 rounded-xl text-sm font-semibold">+ New Entry</button>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="p-3 border-b flex items-center gap-2">Liability <button onClick={() => navigate(-1)} className="px-2 bg-gray-100 rounded text-xs">{"<"}</button></th>
            {headers.map(m => <th key={m} className="p-3 border-b text-[10px] text-gray-400">{m}</th>)}
            <th className="p-3 border-b"><button onClick={() => navigate(1)} className="px-2 bg-gray-100 rounded text-xs">{">"}</button></th>
          </tr>
        </thead>
        <tbody>
          {data.map((item: any, i: number) => (
            <tr key={i} className="border-b">
              <td className="p-3 font-medium">{item.name}</td>
              {headers.map((m, idx) => {
                const isActive = m >= (item.startMonth || headers[0]) && idx < (parseInt(item.tenure) || 0);
                const isAssigned = item[`color_${m}`];
                return (
                  <td key={m} className={`p-3 text-center border-l text-xs ${isActive ? 'bg-blue-50 text-blue-800 font-bold' : ''}`}>
                    {isActive ? (
                      <button 
                        onClick={() => !isAssigned && setActiveCell({ item, month: m })} 
                        className="w-full h-full p-1 rounded transition-colors"
                        style={{ backgroundColor: isAssigned ? item[`color_${m}`] : 'transparent', color: isAssigned ? '#fff' : 'inherit' }}
                      >
                        {item[m] || '₹' + Math.round(item.amount / (parseInt(item.tenure) || 1))}
                      </button>
                    ) : "-"}
                  </td>
                );
              })}
              <td className="p-3 flex gap-2">
                <button onClick={() => setSelectedItem(item)} className="text-gray-600 underline text-sm">Details</button>
                <button onClick={() => onEdit(item)} className="text-blue-600 underline text-sm">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {activeCell && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-xs shadow-2xl">
            <h4 className="font-bold mb-4">Assign Creditor</h4>
            {creditors.map((c: any) => (
              <button key={c.id} onClick={() => handleAssignCreditor(c)} className="w-full p-3 border rounded-xl mb-2 text-left hover:bg-gray-50">
                <div className="font-bold">{c.name}</div>
                <div className="text-[10px] text-gray-500">Available: ₹{c.available?.toLocaleString()}</div>
              </button>
            ))}
            <button onClick={() => setActiveCell(null)} className="w-full mt-2 text-gray-400">Cancel</button>
          </div>
        </div>
      )}

      {selectedItem && (() => {
        const principal = parseFloat(selectedItem.amount || 0);
        const annualRate = parseFloat(selectedItem.interest || 0) / 100;
        const years = parseInt(selectedItem.tenure || 0) / 12;
        const emi = parseFloat(selectedItem.emi || 0);
        const months = parseInt(selectedItem.tenure || 0);

        let calculatedInterest = 0;
        if (selectedItem.calcType === 'Compound Interest') {
          calculatedInterest = principal * Math.pow((1 + annualRate), years) - principal;
        } else {
          calculatedInterest = principal * annualRate * years;
        }

        const totalRepayment = principal + calculatedInterest;
        const recordedTotal = emi * months;
        const hasMismatch = recordedTotal > 0 && Math.abs(totalRepayment - recordedTotal) > (totalRepayment * 0.05);

        return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white p-6 rounded-3xl w-full max-w-sm text-black">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 font-bold text-gray-600">
                  <div className="w-3 h-3 rounded-full bg-gray-400" />
                  {selectedItem.name || 'Liability'} Account
                </div>
                <button onClick={() => setSelectedItem(null)} className="text-xl font-bold text-gray-400">✕</button>
              </div>

              {hasMismatch && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-[11px] text-red-700">
                  <strong>Warning:</strong> Entered total (₹{recordedTotal.toLocaleString()}) deviates from formula.
                </div>
              )}

              <div className="mb-6 space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Principal Amount</p>
                    <p className="text-xl font-bold">₹{principal.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Total Interest</p>
                    <p className="text-xl font-bold text-gray-400">₹{Math.round(calculatedInterest).toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="h-3 w-full bg-gray-100 rounded-full flex overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: `${totalRepayment > 0 ? (principal / totalRepayment) * 100 : 0}%` }} />
                  <div className="h-full bg-yellow-400" style={{ width: `${totalRepayment > 0 ? (calculatedInterest / totalRepayment) * 100 : 0}%` }} />
                </div>

                <div className="pt-2 border-t flex justify-between font-bold">
                  <span>Total Repayment</span>
                  <span>₹{Math.round(totalRepayment).toLocaleString()}</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold border-b pb-2 mb-3">Strategic Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                  <p>Calc Type <br/><span className="text-black font-semibold">{selectedItem.calcType || 'Simple Interest'}</span></p>
                  <p>Collateral <br/><span className="text-black font-semibold">{selectedItem.collateral || '-'}</span></p>
                  <p className="col-span-2">Context <br/><span className="text-black font-semibold">{selectedItem.context || '-'}</span></p>
                  {selectedItem.docLink && <p className="col-span-2 text-blue-600 underline"> <a href={selectedItem.docLink} target="_blank">View Document</a></p>}
                </div>
              </div>
              
              <button onClick={() => { setSelectedItem(null); onEdit(selectedItem); }} className="w-full py-2 bg-blue-600 text-white rounded-xl font-bold">Edit Liability</button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}