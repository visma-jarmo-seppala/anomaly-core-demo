import React, { useState } from 'react';
import { ToggleSwitch } from '../ToggleSwitch';

export const RulesSettingsForm: React.FC = () => {
  const [fraudDetectionEnabled, setFraudDetectionEnabled] = useState(true);

  return (
    <>
      {/* Enable Fraud Detection */}
      <div>
        <div className="flex items-start gap-4">
          <div className="w-64 flex-shrink-0">
            <label className="font-medium text-gray-700 text-sm">Allow fraud detection</label>
          </div>
          <div className="flex-1 flex justify-end">
            <ToggleSwitch
              enabled={fraudDetectionEnabled}
              onToggle={setFraudDetectionEnabled}
              enabledLabel="Allowed"
              disabledLabel="Not allowed"
            />
          </div>
        </div>
      </div>

      {/* First Order Check */}
      <div className="-mx-6">
        <h2 className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-4 bg-gray-50 px-6 py-2 border-t-1 border-b-1 border-gray-200">First Transaction Abroad Check</h2>
        <div className="px-6 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">
                Check first transaction abroad
              </label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check user's first transaction to an account abroad.
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
        </div>
      </div>

      {/* Billing Shipping Address Check */}
      <div className="-mx-6">
        <h2 className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-4 bg-gray-50 px-6 py-2 border-t-1 border-b-1 border-gray-200">
         Supplier bank account information check
        </h2>
        <div className="px-6 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">
                Check for changed supplier’s bank account
              </label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check if supplier’s bank account has been changed prior the transaction.
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">
                Check for changed payment account details
              </label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check if payment account details in tax account information has been changed
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
        </div>
      </div>

      {/* IP Address Check */}
      <div className="-mx-6">
        <h2 className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-4 bg-gray-50 px-6 py-2 border-t-1 border-b-1 border-gray-200">IP Address & VPN Check</h2>
        <div className="px-6 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">
                Check if transaction country same with IP
              </label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check if transaction country is the same with the IP address country
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">
                Check for VPN usage
              </label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check if VPN was used
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Check */}
      <div className="-mx-6">
        <h2 className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-4 bg-gray-50 px-6 py-2 border-t-1 border-b-1 border-gray-200">Transaction details check</h2>
        <div className="px-6 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Is international transaction</label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check if the transaction is outside of the store country.
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">
                Transaction to high risk country
              </label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check if the transaction is from some high risk country
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Select high risk countries</label>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm">
                  Åland Islands
                  <button className="text-gray-500 hover:text-gray-700">×</button>
                </span>
                <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm">
                  Albania
                  <button className="text-gray-500 hover:text-gray-700">×</button>
                </span>
                <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm">
                  Algeria
                  <button className="text-gray-500 hover:text-gray-700">×</button>
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Select the countries that you want to set as high risk countries
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Check User Country From</label>
            </div>
            <div className="flex-1">
              <select className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent bg-white">
                <option>Shipping Country</option>
                <option>Billing Country</option>
                <option>IP Country</option>
              </select>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">
                Check if transaction amount greater
              </label>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">
                  Check if the transaction amount is greater than the specified value
                </span>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Maximum transaction amount</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5000"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">
                Transaction amount limit, total maximum transaction amount accepted
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-64 flex-shrink-0">
              <label className="font-medium text-gray-700 text-sm">Rule Weight</label>
            </div>
            <div className="flex-1">
              <input
                type="text"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">(min = 0) (max = 10 )</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
