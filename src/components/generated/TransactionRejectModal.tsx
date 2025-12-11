import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { FlaggedTransaction, BlacklistOptions } from './types/transaction';

interface TransactionRejectModalProps {
  isOpen: boolean;
  transaction: FlaggedTransaction | null;
  onClose: () => void;
  onBlacklistConfirm: (options: BlacklistOptions) => void;
  onApprove: (transaction: FlaggedTransaction) => void;
  mode: 'approve' | 'reject';
}

export const TransactionRejectModal: React.FC<TransactionRejectModalProps> = ({
  isOpen,
  transaction,
  onClose,
  onBlacklistConfirm,
  onApprove,
  mode
}) => {
  const [modalStep, setModalStep] = useState<'confirm' | 'blacklist'>('confirm');
  const [blacklistOptions, setBlacklistOptions] = useState<BlacklistOptions>({
    targetAccount: false,
    ipAddress: false,
    country: false
  });

  // Reset modal state when opened
  useEffect(() => {
    if (isOpen) {
      setModalStep('confirm');
      setBlacklistOptions({
        targetAccount: false,
        ipAddress: false,
        country: false
      });
    }
  }, [isOpen]);

  const handleApproveTransaction = () => {
    if (transaction) {
      onApprove(transaction);
    }
  };

  const handleRejectTransaction = () => {
    setModalStep('blacklist');
  };

  const handleNotThisTime = () => {
    onClose();
  };

  const handleBlacklistSelected = () => {
    onBlacklistConfirm(blacklistOptions);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/25 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Confirm transaction</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-4">
          {modalStep === 'confirm' && mode === 'approve' && (
            <>
              <p className="text-gray-700 mb-6">
                Are you sure you want to approve this transaction?
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleApproveTransaction}
                  className="w-full px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded text-sm font-medium transition-colors"
                >
                  Approve this transaction
                </button>
                <button
                  onClick={onClose}
                  className="w-full px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </>
          )}

          {modalStep === 'confirm' && mode === 'reject' && (
            <>
              <p className="text-gray-700 mb-6">
                Are you sure you want to process this transaction?
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleRejectTransaction}
                  className="w-full px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded text-sm font-medium transition-colors"
                >
                  Reject this transaction
                </button>
                <button
                  onClick={onClose}
                  className="w-full px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </>
          )}

          {modalStep === 'blacklist' && (
            <>
              <p className="text-gray-700 mb-4">
                Transaction rejected. Would you like to blacklist future transactions based on:
              </p>

              {/* Blacklist Options */}
              <div className="space-y-3 mb-6">
                <label className="flex items-center gap-3 cursor-pointer p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300"
                    checked={blacklistOptions.targetAccount}
                    onChange={(e) => setBlacklistOptions({...blacklistOptions, targetAccount: e.target.checked})}
                  />
                  <span className="text-sm text-gray-700">Target account ({transaction?.account})</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300"
                    checked={blacklistOptions.ipAddress}
                    onChange={(e) => setBlacklistOptions({...blacklistOptions, ipAddress: e.target.checked})}
                  />
                  <span className="text-sm text-gray-700">IP address</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300"
                    checked={blacklistOptions.country}
                    onChange={(e) => setBlacklistOptions({...blacklistOptions, country: e.target.checked})}
                  />
                  <span className="text-sm text-gray-700">Country</span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleBlacklistSelected}
                  className="w-full px-4 py-2.5 bg-[#0089d9] hover:bg-[#0078c3] text-white rounded text-sm font-medium transition-colors"
                >
                  Yes, blacklist selected items
                </button>
                <button
                  onClick={handleNotThisTime}
                  className="w-full px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm font-medium transition-colors"
                >
                  Not this time
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
