import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COUNTRIES } from '../constants/countries';
import { ToggleSwitch } from '../ToggleSwitch';

interface BlacklistSettingsFormProps {
  blacklistedCountries: string[];
  onBlacklistedCountriesChange: (countries: string[]) => void;
  showCountryDropdown: boolean;
  onToggleCountryDropdown: (show: boolean) => void;
}

export const BlacklistSettingsForm: React.FC<BlacklistSettingsFormProps> = ({
  blacklistedCountries,
  onBlacklistedCountriesChange,
  showCountryDropdown,
  onToggleCountryDropdown
}) => {
  const [blacklistingEnabled, setBlacklistingEnabled] = useState(true);
  const handleRemoveCountry = (country: string) => {
    onBlacklistedCountriesChange(blacklistedCountries.filter((c) => c !== country));
  };

  const handleAddCountry = (country: string) => {
    onBlacklistedCountriesChange([...blacklistedCountries, country]);
    onToggleCountryDropdown(false);
  };

  return (
    <>
      {/* Enable Blacklisting */}
      <div className="flex items-start gap-4">
        <div className="w-64 flex-shrink-0">
          <label className="font-medium text-gray-700 text-sm">Enable blacklisting</label>
        </div>
        <div className="flex-1 flex justify-end">
          <ToggleSwitch
            enabled={blacklistingEnabled}
            onToggle={setBlacklistingEnabled}
            enabledLabel="Allowed"
            disabledLabel="Not allowed"
          />
        </div>
      </div>

      {/* Block Orders From Specific IP Address */}
      <div className="flex items-start gap-4">
        <div className="w-64 flex-shrink-0">
          <label className="font-medium text-gray-900 text-sm">
            Block transactions from specific IP address
          </label>
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm">
              12.12.12.12
              <button className="text-gray-500 hover:text-gray-700">×</button>
            </span>
            <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm">
              12.34.3.89
              <button className="text-gray-500 hover:text-gray-700">×</button>
            </span>
          </div>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-2">
            Add comma (,) separated IP addresses for which you want to block orders. (leave blank to
            disable
          </p>
        </div>
      </div>

      {/* Block Orders From Specific IP Address Country */}
      <div className="flex items-start gap-4">
        <div className="w-64 flex-shrink-0">
          <label className="font-semibold text-gray-900 text-sm">
            Block transactions from specific IP address country
          </label>
        </div>
        <div className="flex-1">
          {blacklistedCountries.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {blacklistedCountries.map((country) => (
                <span
                  key={country}
                  className="inline-flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm"
                >
                  {country}
                  <button
                    onClick={() => handleRemoveCountry(country)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
          <div className="relative">
            <button
              type="button"
              onClick={() => onToggleCountryDropdown(!showCountryDropdown)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent bg-white hover:bg-gray-50 transition-colors"
            >
              <span className="text-gray-500">Select specific countries(s)</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
            {showCountryDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => onToggleCountryDropdown(false)}
                />
                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-60 overflow-y-auto">
                  {COUNTRIES.filter((country) => !blacklistedCountries.includes(country)).map(
                    (country) => (
                      <button
                        key={country}
                        type="button"
                        onClick={() => handleAddCountry(country)}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                      >
                        {country}
                      </button>
                    )
                  )}
                  {COUNTRIES.filter((country) => !blacklistedCountries.includes(country)).length ===
                    0 && (
                    <div className="px-3 py-2 text-sm text-gray-500 text-center">
                      All countries are blacklisted
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Select countries for which you want to block transactions. (leave blank to disable)
          </p>
        </div>
      </div>

      {/* Block Orders Message */}
      <div className="flex items-start gap-4">
        <div className="w-64 flex-shrink-0">
          <label className="font-semibold text-gray-900 text-sm">Block transactions message</label>
        </div>
        <div className="flex-1">
          <textarea
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0089d9] focus:border-transparent"
            defaultValue="Something went wrong. Your payment could not be processed. If you believe this is an error, please contact our support team for assistance."
          />
          <p className="text-xs text-gray-500 mt-2">
            Message displayed to the customer when they are restricted from making a transaction.
          </p>
        </div>
      </div>
    </>
  );
};
