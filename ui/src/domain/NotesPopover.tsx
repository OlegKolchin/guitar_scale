// NotePopover.tsx
import React from 'react';
import { TopMenuPanel, TopMenuItem } from './TopMenuPanel';

interface NotePopoverProps {
    anchorEl: HTMLElement | null;
    open: boolean;
    onClose: () => void;
    onNoteSelect: (note: string) => void;
    selectedNote: string;
}

const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// 4 columns by 3 rows
const NotePopover: React.FC<NotePopoverProps> = ({ anchorEl, open, onClose, onNoteSelect, selectedNote }) => {
    return (
        <TopMenuPanel anchorEl={anchorEl} open={open} onClose={onClose} columns={4} widthPx={224}>
            {notes.map((note) => (
                <TopMenuItem
                    key={note}
                    onClick={() => onNoteSelect(note)}
                    isSelected={note === selectedNote}
                >
                    {note}
                </TopMenuItem>
            ))}
        </TopMenuPanel>
    );
};

export default NotePopover;