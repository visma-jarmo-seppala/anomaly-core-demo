import React from 'react';

interface ToggleSwitchProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  enabledLabel?: string;
  disabledLabel?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  enabled,
  onToggle,
  enabledLabel = 'Allowed',
  disabledLabel = 'Not allowed'
}) => {
  return (
    <button
      type="button"
      onClick={() => onToggle(!enabled)}
      className={`relative inline-flex items-center justify-center rounded border border-gray-300 transition-all duration-200 overflow-hidden ${
        enabled ? 'bg-[#0089d9]' : 'bg-gray-200'
      }`}
      style={{ width: '120px', height: '32px' }}
    >
      {/* Enabled text - slides in from right, out to left */}
      <span
        className="absolute text-xs font-base text-white transition-all duration-200"
        style={{
          left: enabled ? '24px' : '-80px'
        }}
      >
        {enabledLabel}
      </span>

      {/* Disabled text - slides in from right, out to left */}
      <span
        className="absolute text-xs font-base text-gray-700 transition-all duration-200"
        style={{
          left: enabled ? '140px' : '36px'
        }}
      >
        {disabledLabel}
      </span>

      {/* Sliding white knob without text */}
      <div
        className="absolute top-0 left-0 bg-white rounded shadow-sm transition-all duration-200 ease-in-out"
        style={{
          width: '24px',
          height: '100%',
          transform: enabled ? 'translateX(94px)' : 'translateX(0px)'
        }}
      />
    </button>
  );
};
