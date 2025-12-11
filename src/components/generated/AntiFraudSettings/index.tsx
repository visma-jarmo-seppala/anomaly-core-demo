import React, { useState } from 'react';
import { RulesSettingsForm } from './RulesSettingsForm';
import { BlacklistSettingsForm } from './BlacklistSettingsForm';

interface AntiFraudSettingsProps {
  blacklistedCountries: string[];
  onBlacklistedCountriesChange: (countries: string[]) => void;
}

export const AntiFraudSettings: React.FC<AntiFraudSettingsProps> = ({
  blacklistedCountries,
  onBlacklistedCountriesChange
}) => {
  const [fraudSettingsTab, setFraudSettingsTab] = useState<'rules' | 'blacklist'>('rules');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  return (
    <div className="px-4 pb-8">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-semibold text-gray-900">Anti fraud settings</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded shadow-sm max-w-4xl">
        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="flex gap-0">
            <button
              onClick={() => setFraudSettingsTab('rules')}
              className={`px-8 py-1 font-normal border border-gray-300 transition-colors ${
                fraudSettingsTab === 'rules'
                  ? 'bg-[#0089d9] text-xs text-white rounded-tl-lg border-b-0 border-t'
                  : 'bg-[#E8E8E8] text-xs text-gray-800 hover:bg-gray-300 rounded-tl-lg'
              }`}
              style={{
                borderTopLeftRadius: '4px',
                borderBottomLeftRadius: '4px',
                borderTopRightRadius: fraudSettingsTab === 'rules' ? '0' : '0px',
                borderRight: fraudSettingsTab === 'rules' ? '1px solid #0089d9' : '0px',
                borderTop: fraudSettingsTab === 'rules' ? '2px solid #0079c0' : undefined
              }}
            >
              Rules setting
            </button>
            <button
              onClick={() => setFraudSettingsTab('blacklist')}
              className={`px-8 py-1 font-normal border border-gray-300 transition-colors ${
                fraudSettingsTab === 'blacklist'
                  ? 'bg-[#0089d9] text-xs text-white rounded-tr-lg border-b-0'
                  : 'bg-[#E8E8E8] text-xs text-gray-800 hover:bg-gray-300 rounded-tr-lg'
              }`}
              style={{
                borderTopRightRadius: '4px',
                borderBottomRightRadius: '4px',
                borderLeft: fraudSettingsTab === 'blacklist' ? '1px solid #0089d9' : '0px',
                borderTop: fraudSettingsTab === 'blacklist' ? '2px solid #0079c0' : undefined
              }}
            >
              Blacklist settings
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="px-6 py-6 space-y-6">
          {fraudSettingsTab === 'rules' && <RulesSettingsForm />}

          {fraudSettingsTab === 'blacklist' && (
            <BlacklistSettingsForm
              blacklistedCountries={blacklistedCountries}
              onBlacklistedCountriesChange={onBlacklistedCountriesChange}
              showCountryDropdown={showCountryDropdown}
              onToggleCountryDropdown={setShowCountryDropdown}
            />
          )}
        </div>

        {/* Footer with Save Button */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <button className="bg-[#0089d9] hover:bg-[#0078c3] text-white px-6 py-2 rounded text-sm font-semibold transition-colors">
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
};
