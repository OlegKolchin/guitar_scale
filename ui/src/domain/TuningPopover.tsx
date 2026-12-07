import React from 'react';
import { TuningItem } from '../interface/TuningItem';
import { TopMenuPanel, TopMenuItem } from './TopMenuPanel';

interface TuningPopoverProps {
    anchorEl: HTMLElement | null;
    open: boolean;
    onClose: () => void;
    onTuningSelect: (tuning: string) => void;
    selectedTuning: string;
    tunings: string[]
}

const NOTE_ORDER = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const pitch = (item: TuningItem): number => item.octave * 12 + NOTE_ORDER.indexOf(item.noteName);

/**
 * Tuning names in menu order, derived from the strings and not from the names (DESIGN.md):
 * by number of strings, then standard tunings before drop tunings, then from higher to lower pitch.
 * A drop tuning has a fifth (7 semitones) between its two lowest strings; a standard tuning has a
 * fourth there. Pitch is compared on the lowest string, then on the highest.
 */
export const orderTuningNames = (tunings: { [tuningName: string]: TuningItem[] } | null): string[] => {
    if (!tunings) {
        return [];
    }
    const key = (name: string) => {
        // string 1 is the highest string
        const strings = [...tunings[name]].sort((a, b) => a.stringNo - b.stringNo);
        const lowest = strings[strings.length - 1];
        const nextToLowest = strings[strings.length - 2];
        return {
            count: strings.length,
            drop: pitch(nextToLowest) - pitch(lowest) === 7 ? 1 : 0,
            low: pitch(lowest),
            high: pitch(strings[0]),
        };
    };
    return Object.keys(tunings).sort((a, b) => {
        const x = key(a);
        const y = key(b);
        return x.count - y.count || x.drop - y.drop || y.low - x.low || y.high - x.high || a.localeCompare(b);
    });
};

const TuningPopover: React.FC<TuningPopoverProps> = ({ anchorEl, open, onClose, onTuningSelect, selectedTuning, tunings }) => {
    return (
        <TopMenuPanel anchorEl={anchorEl} open={open} onClose={onClose} columns={2} widthPx={400}>
            {tunings.map((tuning) => (
                <TopMenuItem
                    key={tuning}
                    onClick={() => onTuningSelect(tuning)}
                    isSelected={tuning === selectedTuning}
                >
                    {tuning}
                </TopMenuItem>
            ))}
        </TopMenuPanel>
    );
};

export default TuningPopover;