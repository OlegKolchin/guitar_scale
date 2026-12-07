// NotePopover.tsx
import React from 'react';
import { useDefaultSettings } from '../context/DefaultSettingsContext';
import { getScaleDisplayName } from '../constants/Translations';
import { TopMenuPanel, TopMenuItem } from './TopMenuPanel';

interface PatternPopoverProps {
    anchorEl: HTMLElement | null;
    open: boolean;
    onClose: () => void;
    onPatternSelect: (pattern: string) => void;
    selectedPattern: string;
}

const patterns = ['Minor', 'Major', 'Dorian', 'Phrygian', 'Mixolydian', 'Locrian', 'Harmonic Minor', 'Melodic Minor', 'Pentatonic Major', 'Pentatonic Minor', 'Blues'];

const PatternPopover: React.FC<PatternPopoverProps> = ({ anchorEl, open, onClose, onPatternSelect, selectedPattern }) => {
    const { language } = useDefaultSettings();

    return (
        <TopMenuPanel anchorEl={anchorEl} open={open} onClose={onClose} columns={2} widthPx={520}>
            {patterns.map((pattern) => (
                <TopMenuItem
                    key={pattern}
                    onClick={() => onPatternSelect(pattern)}
                    isSelected={pattern === selectedPattern}
                >
                    {getScaleDisplayName(pattern, language)}
                </TopMenuItem>
            ))}
        </TopMenuPanel>
    );
};

export default PatternPopover;