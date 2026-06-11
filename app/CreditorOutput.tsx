"use client";

export default function CreditorOutput({ creditors, liabilities, onEdit, onDetails, onAddCreditor }: any) {
  return (
    <div className="p-6 bg-white rounded-3xl border shadow-lg text-black mt-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl">Creditor Portfolio</h3>
        <button 
          onClick={onAddCreditor} 
          className="px-4 py-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800"
        >
          + Add Creditor
        </button>
      </div>
      
      {/* Header Row */}
      <div className="grid grid-cols-6 gap-4 px-4 py-2 text-xs font-bold text-gray-500 uppercase border-b mb-2">
        <div className="col-span-2">Creditor Name</div>
        <div>Total Limit</div>
        <div>Used</div>
        <div>Available</div>
        <div className="text-right">Actions</div>
      </div>

      {/* List Rows */}
      <div className="space-y-2">
        {creditors.map((c: any) => {
          // Calculate dynamically based on liabilities prop
          const used = liabilities
            .filter((l: any) => l.creditorId === c.id)
            .reduce((sum: number, l: any) => sum + parseFloat(l.amount || 0), 0);
          
          const limit = parseFloat(c.limit || 0);
          const available = limit - used;

          return (
            <div key={c.id} className="grid grid-cols-6 gap-4 items-center p-4 border rounded-xl hover:bg-gray-50 text-sm">
              <div className="col-span-2 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: c.color }} />
                <span className="font-bold">{c.name}</span>
              </div>
              <div className="font-medium">₹{limit.toLocaleString()}</div>
              <div className="font-medium text-blue-600">₹{used.toLocaleString()}</div>
              <div className="font-medium text-green-600">₹{available.toLocaleString()}</div>
              <div className="col-span-1 flex gap-2 justify-end">
                <button 
                  onClick={() => onDetails(c)} 
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-bold"
                >
                  Details
                </button>
                <button 
                  onClick={() => onEdit(c)} 
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}