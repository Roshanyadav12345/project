import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import PaymentHistoryTable from '../../components/payment/PaymentHistoryTable';
import { paymentApi } from '../../api/paymentApi';
import { CreditCard, Calendar, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

export default function TenantPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering state
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [monthFilter, setMonthFilter] = useState('ALL');

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const data = await paymentApi.fetchPaymentHistory();
        setPayments(data);
      } catch (err) {
        toast.error("Failed to load payment history");
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const getFilteredPayments = () => {
    let list = [...payments];

    if (statusFilter !== 'ALL') {
      list = list.filter(p => p.status === statusFilter);
    }

    if (monthFilter !== 'ALL') {
      list = list.filter(p => {
        const dateObj = new Date(p.date);
        const monthNum = dateObj.getMonth(); // 0-indexed
        return monthNum.toString() === monthFilter;
      });
    }

    return list;
  };

  const filteredList = getFilteredPayments();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Rent Transactions</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Track your payments history and download invoices</p>
          </div>

          {/* Filtering controllers */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Status select filter */}
            <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 bg-white relative">
              <Filter className="w-4 h-4 text-gray-400 mr-2" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-xs font-semibold focus:outline-none text-gray-700 cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                <option value="PAID">Paid</option>
                <option value="PENDING">Pending</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>

            {/* Calendar month select filter */}
            <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 bg-white relative">
              <Calendar className="w-4 h-4 text-gray-400 mr-2" />
              <select
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
                className="bg-transparent text-xs font-semibold focus:outline-none text-gray-700 cursor-pointer"
              >
                <option value="ALL">All Months</option>
                <option value="0">January</option>
                <option value="1">February</option>
                <option value="2">March</option>
                <option value="3">April</option>
                <option value="4">May</option>
                <option value="5">June</option>
                <option value="6">July</option>
                <option value="7">August</option>
                <option value="8">September</option>
                <option value="9">October</option>
                <option value="10">November</option>
                <option value="11">December</option>
              </select>
            </div>
          </div>
        </div>

        {/* Payments Table */}
        <PaymentHistoryTable payments={filteredList} loading={loading} />
      </main>
    </div>
  );
}
