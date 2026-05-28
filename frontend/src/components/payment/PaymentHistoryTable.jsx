import { Download, CreditCard, ArrowUpRight, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function PaymentHistoryTable({ payments, loading }) {
  const handleDownloadReceipt = (txnId) => {
    toast.success(`Receipt for txn ${txnId} downloaded successfully!`);
  };

  const getStatusIcon = (status) => {
    switch (status?.toUpperCase()) {
      case 'PAID':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'PENDING':
        return <Clock className="w-4 h-4 text-orange-600" />;
      case 'FAILED':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toUpperCase()) {
      case 'PAID':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'PENDING':
        return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'FAILED':
        return 'bg-red-50 text-red-700 border-red-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm animate-pulse space-y-4 p-6">
        <div className="h-6 bg-gray-100 rounded w-1/4"></div>
        <div className="space-y-3 pt-4">
          <div className="h-10 bg-gray-100 rounded w-full"></div>
          <div className="h-10 bg-gray-100 rounded w-full"></div>
          <div className="h-10 bg-gray-100 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <th className="py-4.5 px-6">Transaction ID</th>
              <th className="py-4.5 px-6">Property / Title</th>
              <th className="py-4.5 px-6">Amount (NPR)</th>
              <th className="py-4.5 px-6">Date</th>
              <th className="py-4.5 px-6">Method</th>
              <th className="py-4.5 px-6">Status</th>
              <th className="py-4.5 px-6 text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-xs font-semibold text-gray-700">
            {payments.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-8 text-center text-gray-400 font-medium">
                  No payment history recorded yet.
                </td>
              </tr>
            ) : (
              payments.map((txn) => (
                <tr key={txn.id} className="hover:bg-gray-50/30 transition-colors">
                  {/* Txn ID */}
                  <td className="py-4 px-6 text-gray-400 font-mono text-[11px] font-bold">{txn.id}</td>
                  
                  {/* Property */}
                  <td className="py-4 px-6 text-gray-800 max-w-xs truncate">{txn.property}</td>
                  
                  {/* Amount */}
                  <td className="py-4 px-6 text-primary font-bold">रू {txn.amount.toLocaleString()}</td>
                  
                  {/* Date */}
                  <td className="py-4 px-6 text-gray-500 font-medium">
                    {txn.date ? format(new Date(txn.date), 'MMM dd, yyyy') : 'N/A'}
                  </td>
                  
                  {/* Method */}
                  <td className="py-4 px-6">
                    <span className="flex items-center gap-1.5 text-gray-600 font-bold">
                      <CreditCard className="w-4 h-4 text-gray-400 shrink-0" />
                      {txn.method}
                    </span>
                  </td>
                  
                  {/* Status */}
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getStatusBadgeClass(txn.status)}`}>
                      {getStatusIcon(txn.status)}
                      <span>{txn.status}</span>
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right">
                    {txn.status === 'PAID' ? (
                      <button
                        onClick={() => handleDownloadReceipt(txn.id)}
                        className="text-secondary hover:text-secondary-dark font-bold hover:bg-secondary/5 p-2 rounded-lg transition-all inline-flex items-center gap-1 cursor-pointer"
                        title="Download Receipt"
                      >
                        <Download className="w-4 h-4" />
                        <span>Receipt</span>
                      </button>
                    ) : (
                      <span className="text-[10px] text-gray-400 font-medium">-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
