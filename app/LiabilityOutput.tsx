"use client";
import { useState } from 'react';
import React from 'react';
export default function LiabilityOutput({ data, creditors = [], onUpdateCreditor, onNewEntry, onEdit, onDetails }: any) {
  const [baseDate, setBaseDate] = useState(() => { const d = new Date(); d.setMonth(d.getMonth() - 3); return d; });
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [activeCell, setActiveCell] = useState<{item: any, month: string} | null>(null);

  const headers = [...Array(12)].map((_, i) => { const d = new Date(baseDate); d.setMonth(d.getMonth() + i); return d.toISOString().slice(0, 7); });
  const navigate = (dir: number) => { const d = new Date(baseDate); d.setMonth(d.getMonth() + (dir * 3)); setBaseDate(d); };

  const toggleRow = (id: number) => {
    const next = new Set(expandedRows);
    if (next.has(id)) next.delete(id); else next.add(id);
    setExpandedRows(next);
  };

  const handleAssignCreditor = (creditor: any) => {
    if (!activeCell) return;
    const { item, month } = activeCell;
    const payment = item.type === 'Institutional' ? Math.round(item.amount / (parseInt(item.tenure) || 1)) : parseFloat(item.amount);
    
    const updatedCreditor = { ...creditor, used: (creditor.used || 0) + payment, available: (parseFloat(creditor.limit) || 0) - ((creditor.used || 0) + payment) };
    onUpdateCreditor(updatedCreditor, { ...item, [month]: creditor.name, creditorId: creditor.id, [`color_${month}`]: creditor.color });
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
            <th className="p-3 border-b">Liability</th>
            <th className="p-3 border-b">Principal</th>
            <th className="p-3 border-b">Type</th>
            <th className="p-3 border-b text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          
          {data.map((item: any, i: number) => (
            <>
              <tr key={item.id || i} className="border-b hover:bg-gray-50 cursor-pointer">
                <td className="p-3 font-bold" onClick={() => toggleRow(i)}>{item.name}</td>
                <td className="p-3" onClick={() => toggleRow(i)}>₹{parseFloat(item.amount).toLocaleString()}</td>
                <td className="p-3 text-sm text-gray-500" onClick={() => toggleRow(i)}>{item.type}</td>
                <td className="p-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onEdit(item); }} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold">Edit</button>
                  </div>
                </td>
              </tr>

              {expandedRows.has(i) && (
                <tr className="bg-gray-50">
                  <td colSpan={4} className="p-6">
                    <div className="flex gap-2 mb-6">
                      <button onClick={() => onDetails?.(item)} className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 rounded-lg text-xs font-bold text-black border border-gray-300">View Details</button>
                    </div>
                    {item.type === 'Institutional' ? (
                      <div className="overflow-x-auto">
                        <div className="flex gap-2 mb-2"><button onClick={() => navigate(-1)} className="px-2 bg-gray-200 rounded text-xs">{"<"}</button><span className="text-xs font-bold">Monthly Schedule</span><button onClick={() => navigate(1)} className="px-2 bg-gray-200 rounded text-xs">{">"}</button></div>
                        <div className="flex border rounded-lg bg-white p-2">
                          {headers.map((m) => {
                            const start = new Date(item.startDate || new Date());
                            const diff = (new Date(m).getFullYear() - start.getFullYear()) * 12 + (new Date(m).getMonth() - start.getMonth());
                            const isWithinTenure = diff >= 0 && diff < (parseInt(item.tenure) || 0);
                            if (!isWithinTenure) return <div key={m} className="flex-1 min-w-[60px] text-center p-2 text-gray-300 text-[10px]">-</div>;
                            const isAssigned = item[`color_${m}`];
                            const emi = Math.round(item.amount / (parseInt(item.tenure) || 1));
                            return (
                              <div key={m} className="flex-1 min-w-[60px] text-center border-r last:border-0 p-2">
                                <p className="text-[9px] text-gray-400">{m}</p>
                                <button onClick={() => !isAssigned && setActiveCell({ item, month: m })} className="w-full text-[10px] py-1 rounded font-bold" style={{ backgroundColor: isAssigned ? item[`color_${m}`] : '#f3f4f6', color: isAssigned ? '#fff' : '#000' }}>{isAssigned ? 'Paid' : '₹' + emi}</button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-6 text-sm">
                        <div><p className="text-gray-500">Loan Age</p><p className="font-bold">{item.startDate ? `${Math.floor((Date.now() - new Date(item.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30))} months old` : 'N/A'}</p></div>
                        <div><p className="text-gray-500">Part Repayments</p><p className="font-bold">₹{item.repayments || 0}</p></div>
                        <div className="col-span-2 border-t pt-4"><p className="text-gray-500">Context</p><p className="italic">{item.context || 'No details provided.'}</p></div>
                      </div>
                    )}
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}