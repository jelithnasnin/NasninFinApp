"use client";

export default function CreditorProfile({ creditor, liabilities, onClose }: any) {
  const used = liabilities
    .filter((l: any) => l.creditorId === creditor.id)
    .reduce((sum: number, l: any) => sum + parseFloat(l.amount || 0), 0);
  
  const limit = parseFloat(creditor.limit || 0);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl text-black max-w-2xl mx-auto my-8 border">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: creditor.color }} />
            {creditor.name}
          </h1>
          <p className="text-gray-500 capitalize">{creditor.type} Account</p>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-black font-bold text-xl">✕</button>
      </div>

      {/* Financial Metrics Grid */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 bg-gray-50 rounded-2xl">
          <p className="text-xs text-gray-500 uppercase">Total Limit</p>
          <p className="text-xl font-bold">₹{limit.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-2xl">
          <p className="text-xs text-blue-600 uppercase">Limit Used</p>
          <p className="text-xl font-bold text-blue-700">₹{used.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-green-50 rounded-2xl">
          <p className="text-xs text-green-600 uppercase">Available</p>
          <p className="text-xl font-bold text-green-700">₹{(limit - used).toLocaleString()}</p>
        </div>
      </div>

      {/* Detailed Specifications */}
      <div className="space-y-6">
        <h3 className="font-bold border-b pb-2">Strategic Details</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {creditor.type === 'institutional' ? (
            <>
              <div><p className="text-gray-500">Interest Rate</p><p className="font-semibold">{creditor.interest}%</p></div>
              <div><p className="text-gray-500">Repayment Cycle</p><p className="font-semibold">{creditor.cycle}</p></div>
              <div><p className="text-gray-500">Next Renewal</p><p className="font-semibold">{creditor.renewalDate}</p></div>
              <div><p className="text-gray-500">Prepayment Clause</p><p className="font-semibold">{creditor.prepayment}</p></div>
            </>
          ) : (
            <>
              <div><p className="text-gray-500">Relation</p><p className="font-semibold">{creditor.relation}</p></div>
              <div><p className="text-gray-500">Flexibility</p><p className="font-semibold">{creditor.flexibility}</p></div>
              <div className="col-span-2"><p className="text-gray-500">Context</p><p className="font-semibold">{creditor.context}</p></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}