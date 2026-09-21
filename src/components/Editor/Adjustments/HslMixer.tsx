import React, { useState } from 'react';
import { HslMixer, HslChannelColor } from '../../../types';
import { RotateCcw } from 'lucide-react';
import { DEFAULT_HSL_MIXER } from '../../../data/lightroomPresets';

interface HslMixerProps {
  mixer?: HslMixer;
  value?: HslMixer;
  onChange: (mixer: HslMixer) => void;
  language: 'ar' | 'en';
}

const CHANNELS: { id: HslChannelColor; nameAr: string; nameEn: string; color: string }[] = [
  { id: 'red', nameAr: 'أحمر', nameEn: 'Red', color: '#ef4444' },
  { id: 'orange', nameAr: 'برتقالي', nameEn: 'Orange', color: '#f97316' },
  { id: 'yellow', nameAr: 'أصفر', nameEn: 'Yellow', color: '#eab308' },
  { id: 'green', nameAr: 'أخضر', nameEn: 'Green', color: '#22c55e' },
  { id: 'aqua', nameAr: 'سماوي', nameEn: 'Aqua', color: '#06b6d4' },
  { id: 'blue', nameAr: 'أزرق', nameEn: 'Blue', color: '#3b82f6' },
  { id: 'purple', nameAr: 'بنفسجي', nameEn: 'Purple', color: '#a855f7' },
  { id: 'magenta', nameAr: 'ماجنتا', nameEn: 'Magenta', color: '#ec4899' },
];

export const HslMixerEditor: React.FC<HslMixerProps> = ({
  mixer,
  value,
  onChange,
  language,
}) => {
  const isAr = language === 'ar';
  const actualMixer = mixer || value || DEFAULT_HSL_MIXER;
  const [selectedChannel, setSelectedChannel] = useState<HslChannelColor>('red');

  const currentValues = actualMixer[selectedChannel] || { hue: 0, saturation: 0, luminance: 0 };

  const updateCurrentChannel = (key: 'hue' | 'saturation' | 'luminance', val: number) => {
    onChange({
      ...actualMixer,
      [selectedChannel]: {
        ...currentValues,
        [key]: val,
      },
    });
  };

  const handleResetChannel = () => {
    onChange({
      ...actualMixer,
      [selectedChannel]: { hue: 0, saturation: 0, luminance: 0 },
    });
  };

  const handleResetAllHsl = () => {
    onChange(DEFAULT_HSL_MIXER);
  };

  const selectedChannelInfo = CHANNELS.find((c) => c.id === selectedChannel)!;

  return (
    <div className="space-y-3.5 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-white flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-full inline-block"
            style={{ backgroundColor: selectedChannelInfo.color }}
          />
          <span>{isAr ? 'مازج الألوان (Color Mixer - HSL)' : 'Color Mixer (HSL)'}</span>
        </span>
        <button
          type="button"
          onClick={handleResetAllHsl}
          className="text-[10px] font-bold text-[#6C4DFF] dark:text-[#2DD4BF] hover:underline flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{isAr ? 'إعادة ضبط الكل' : 'Reset All'}</span>
        </button>
      </div>

      {/* 8 Color Selection Chips */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
        {CHANNELS.map((ch) => {
          const isSelected = selectedChannel === ch.id;
          const hasChanges =
            mixer[ch.id] &&
            (mixer[ch.id].hue !== 0 ||
              mixer[ch.id].saturation !== 0 ||
              mixer[ch.id].luminance !== 0);

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelectedChannel(ch.id)}
              className={`p-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                isSelected
                  ? 'border-white bg-slate-800 scale-105 shadow-md'
                  : 'border-slate-800 bg-slate-950/60 hover:bg-slate-800/60'
              }`}
            >
              <div
                className="w-4 h-4 rounded-full shadow-inner relative"
                style={{ backgroundColor: ch.color }}
              >
                {hasChanges && (
                  <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-white ring-1 ring-slate-900" />
                )}
              </div>
              <span className="text-[9px] font-bold truncate max-w-full text-slate-300">
                {isAr ? ch.nameAr : ch.nameEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sliders for Active Channel */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        {/* Hue */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-medium">
            <span className="text-slate-300">{isAr ? 'تدرج اللون (Hue)' : 'Hue'}</span>
            <span className="font-mono text-xs font-bold text-slate-100">
              {currentValues.hue > 0 ? `+${currentValues.hue}` : currentValues.hue}
            </span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={currentValues.hue}
            onChange={(e) => updateCurrentChannel('hue', Number(e.target.value))}
            className="w-full accent-[#6C4DFF]"
          />
        </div>

        {/* Saturation */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-medium">
            <span className="text-slate-300">{isAr ? 'التشبع (Saturation)' : 'Saturation'}</span>
            <span className="font-mono text-xs font-bold text-slate-100">
              {currentValues.saturation > 0 ? `+${currentValues.saturation}` : currentValues.saturation}
            </span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={currentValues.saturation}
            onChange={(e) => updateCurrentChannel('saturation', Number(e.target.value))}
            className="w-full accent-[#23B5D3]"
          />
        </div>

        {/* Luminance */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-medium">
            <span className="text-slate-300">{isAr ? 'الإضاءة والنصوع (Luminance)' : 'Luminance'}</span>
            <span className="font-mono text-xs font-bold text-slate-100">
              {currentValues.luminance > 0 ? `+${currentValues.luminance}` : currentValues.luminance}
            </span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={currentValues.luminance}
            onChange={(e) => updateCurrentChannel('luminance', Number(e.target.value))}
            className="w-full accent-[#2DD4BF]"
          />
        </div>
      </div>
    </div>
  );
};
