import React from 'react';
import { ChevronDown, AlertTriangle } from 'lucide-react';
import { FlaggedTransaction } from './types/transaction';

interface FlaggedTransactionsTableProps {
  transactions: FlaggedTransaction[];
  onApprove: (transaction: FlaggedTransaction) => void;
  onReject: (transaction: FlaggedTransaction) => void;
}

export const FlaggedTransactionsTable: React.FC<FlaggedTransactionsTableProps> = ({
  transactions,
  onApprove,
  onReject
}) => {
  const formatDateTime = (date: Date) => {
    const dateStr = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    }).format(date);
    const timeStr = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(date);
    return `${dateStr} ${timeStr}`;
  };

  return (
    <>
      {/* --- Title Section --- */}
      <div className="px-4 mb-4">
        <h1 className="text-xl font-semibold text-gray-900">Flagged transactions</h1>
      </div>

      {/* --- Search and Filters Section --- */}
      <div className="px-4">
        <div className="bg-white border border-gray-200 rounded-sm shadow-sm p-4">
          <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
            {/* Search Input */}
            <div className="flex-1 flex items-center gap-2">
              <input
                type="text"
                placeholder="Search by invoice number, reference number, customer name or business ID"
                className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <button className="bg-[#0089d9] hover:bg-[#0078c3] text-white px-4 py-2 rounded text-sm font-medium transition-colors">
                Search
              </button>
            </div>

            {/* Advanced Search Link */}
            <a href="#" className="text-[#0089d9] hover:underline text-sm whitespace-nowrap">
              Advanced search
            </a>
          </div>
        </div>
      </div>

      {/* --- Table Controls --- */}
      <div className="px-4 pt-4">
        <div className="bg-white border border-gray-200 rounded-t-sm shadow-sm border-b-0">
          <div className="px-4 py-3 flex items-center justify-between border-b border-gray-200">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
                <span className="text-gray-700">Show columns</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
              <button className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors text-gray-700">
                Group by: Transaction state
              </button>
              <button className="bg-[#0089d9] hover:bg-[#0078c3] text-white px-4 py-1.5 rounded text-sm font-medium transition-colors">
                Update view
              </button>
              <button className="px-3 py-1.5 text-[#0089d9] hover:underline text-sm">
                Reset defaults
              </button>
              <span className="text-sm text-gray-600">Total 200 rows</span>
            </div>

            <button className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors flex items-center gap-2">
              <span className="text-gray-700">Save</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* --- Flagged Transactions Table --- */}
      <div className="px-4">
        <div className="bg-white border border-gray-200 rounded-b-sm shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left px-4 py-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </th>
                  <th className="text-left px-4 py-2 font-semibold text-gray-700">
                    <a href="#" className="text-[#0089d9] hover:underline flex items-center gap-1">
                      Transaction Number
                    </a>
                  </th>
                  <th className="text-left px-4 py-2 font-semibold text-gray-700">
                    <a href="#" className="text-[#0089d9] hover:underline flex items-center gap-1">
                      Account
                    </a>
                  </th>
                  <th className="text-left px-4 py-2 font-semibold text-gray-700">
                    <a href="#" className="text-[#0089d9] hover:underline flex items-center gap-1">
                      Date & Time
                    </a>
                  </th>
                  <th className="text-left px-4 py-2 font-semibold text-gray-700">
                    <a href="#" className="text-[#0089d9] hover:underline flex items-center gap-1">
                      Amount
                    </a>
                  </th>
                  <th className="text-left px-4 py-2 font-semibold text-gray-700">
                    <a href="#" className="text-[#0089d9] hover:underline flex items-center gap-1">
                      State
                    </a>
                  </th>
                  <th className="text-left px-4 py-2 font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-2">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-4 py-2">
                      <a href="#" className="text-[#0089d9] hover:underline">
                        {tx.transactionNumber}
                      </a>
                    </td>
                    <td className="px-4 py-2">
                      <a href="#" className="text-[#0089d9] hover:underline">
                        {tx.account}
                      </a>
                    </td>
                    <td className="px-4 py-2 text-gray-700">{formatDateTime(tx.dateTime)}</td>
                    <td className="px-4 py-2 text-gray-700 font-semibold">{tx.amount}</td>
                    <td className="px-4 py-2 text-gray-700">
                      {tx.state === 'Payment Delayed' ? (
                        <div className="flex items-center gap-2">
                          <span>{tx.state}</span>
                          <AlertTriangle className="w-4 h-4 text-orange-500" />
                        </div>
                      ) : (
                        tx.state
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {tx.state === 'Payment Delayed' ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onApprove(tx)}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => onReject(tx)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            disabled
                            className="bg-gray-300 text-gray-500 px-3 py-1 rounded text-sm font-medium cursor-not-allowed"
                          >
                            Approve
                          </button>
                          <button
                            disabled
                            className="bg-gray-300 text-gray-500 px-3 py-1 rounded text-sm font-medium cursor-not-allowed"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Spacing */}
      <div className="h-8"></div>
    </>
  );
};
