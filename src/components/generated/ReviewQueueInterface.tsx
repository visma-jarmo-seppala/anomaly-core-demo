import React, { useState } from 'react';
import { Home, ChevronDown } from 'lucide-react';
import { TopNavBar } from './TopNavBar';
import { NavigationPills } from './NavigationPills';
import { TransactionRejectModal } from './TransactionRejectModal';
import { FlaggedTransactionsTable } from './FlaggedTransactionsTable';
import { AntiFraudSettings } from './AntiFraudSettings';
import { Toast } from './Toast';
import { FlaggedTransaction, BlacklistOptions } from './types/transaction';
import { MOCK_FLAGGED_TRANSACTIONS } from './mocks/transactions';

interface ReviewQueueInterfaceProps {
  onNavigateHome?: () => void;
}

export const ReviewQueueInterface: React.FC<ReviewQueueInterfaceProps> = ({ onNavigateHome }) => {
  const [activeTab, setActiveTab] = useState<'flagged' | 'rules'>('flagged');
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<FlaggedTransaction | null>(null);
  const [modalMode, setModalMode] = useState<'approve' | 'reject'>('approve');
  const [blacklistedCountries, setBlacklistedCountries] = useState<string[]>([
    'Namibia',
    'Germany',
    'Venezuela'
  ]);
  const [transactions, setTransactions] = useState<FlaggedTransaction[]>(MOCK_FLAGGED_TRANSACTIONS);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleApproveClick = (tx: FlaggedTransaction) => {
    setSelectedTransaction(tx);
    setModalMode('approve');
    setShowApproveModal(true);
  };

  const handleRejectClick = (tx: FlaggedTransaction) => {
    setSelectedTransaction(tx);
    setModalMode('reject');
    setShowApproveModal(true);
  };

  const handleCloseModal = () => {
    setShowApproveModal(false);
    setSelectedTransaction(null);
  };

  const handleApproveTransaction = (tx: FlaggedTransaction) => {
    setTransactions(transactions.map(t =>
      t.id === tx.id ? { ...t, state: 'Approved' as const } : t
    ));
    setToastMessage(`Transaction ${tx.transactionNumber} has been approved successfully`);
    setShowToast(true);
    handleCloseModal();
  };

  const handleRejectTransaction = (tx: FlaggedTransaction, options: BlacklistOptions) => {
    setTransactions(transactions.map(t =>
      t.id === tx.id ? { ...t, state: 'Rejected' as const } : t
    ));
    setToastMessage(`Transaction ${tx.transactionNumber} has been rejected successfully`);
    setShowToast(true);
    console.log('Blacklist options selected:', options);
    handleCloseModal();
  };

  const handleBlacklistConfirm = (options: BlacklistOptions) => {
    if (selectedTransaction) {
      handleRejectTransaction(selectedTransaction, options);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans text-gray-800">
      <TopNavBar onNavigateHome={onNavigateHome} />

      {/* --- Main Navigation --- */}
      <nav className="bg-white border-b border-gray-200 px-4 h-12 flex items-center justify-between shadow-sm sticky top-0 z-20">
        <div className="flex items-center h-full overflow-x-auto no-scrollbar gap-6 text-sm text-gray-700 font-medium">
          <a href="#" className="h-full flex items-center border-b-2 border-transparent hover:border-[#0089d9] hover:text-[#0089d9]">
            <Home className="w-4 h-4" />
          </a>
          {[
            'Sales',
            'Products',
            'Purchases',
            'Travel',
            'Financials',
            'Controller',
            'Working hours',
            'Salaries',
            'Extensions'
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="h-full flex items-center border-b-2 border-transparent hover:border-[#0089d9] hover:text-[#0089d9] whitespace-nowrap px-1 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex-shrink-0 ml-4">
          <button className="bg-[#0089d9] hover:bg-[#0078c3] text-white px-3 py-1.5 rounded text-sm font-medium flex items-center gap-1 transition-colors">
            Create new <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </nav>

      {/* --- Breadcrumbs --- */}
      <div className="bg-[#f5f5f5] px-4 py-3 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span className="text-[#0089d9] cursor-pointer hover:underline">Netvisor</span>
          <span>»</span>
          <span>{activeTab === 'flagged' ? 'Flagged transactions' : 'Anti fraud settings'}</span>
        </div>
      </div>

      {/* --- Navigation Pills --- */}
      <div className="px-4 pt-4 pb-0 mb-4">
        <NavigationPills
          items={[
            {
              label: 'Flagged transactions',
              href: '#flagged',
              active: activeTab === 'flagged'
            },
            {
              label: 'Anti fraud settings',
              href: '#rules',
              active: activeTab === 'rules'
            }
          ]}
          onItemClick={(index) => {
            setActiveTab(index === 0 ? 'flagged' : 'rules');
          }}
        />
      </div>

      {/* --- Tab Content --- */}
      {activeTab === 'flagged' && (
        <FlaggedTransactionsTable
          transactions={transactions}
          onApprove={handleApproveClick}
          onReject={handleRejectClick}
        />
      )}

      {activeTab === 'rules' && (
        <AntiFraudSettings
          blacklistedCountries={blacklistedCountries}
          onBlacklistedCountriesChange={setBlacklistedCountries}
        />
      )}

      {/* Transaction Reject Modal */}
      <TransactionRejectModal
        isOpen={showApproveModal}
        transaction={selectedTransaction}
        onClose={handleCloseModal}
        onBlacklistConfirm={handleBlacklistConfirm}
        onApprove={handleApproveTransaction}
        mode={modalMode}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
};
