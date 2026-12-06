import React, { useState, useEffect } from "react";
import { Avatar, Grow, Menu, MenuItem, Typography, CircularProgress, Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useDefaultSettings } from "../context/DefaultSettingsContext";
import {
    getIntervalSemitones,
    getIntervalColor,
} from "../constants/MusicalIntervals";
import { getChordColor } from "../constants/ChordColors";
import { createContextMenuOptions, SubMenu } from "../constants/ContextMenuOptions";
import { NOTE_DISPLAY } from "../constants/FretboardLayout";
import {
    Language,
    convertChordsToDisplayNames,
    convertIntervalsToDisplayNames,
    getMenuLabel,
    getUIText,
} from "../constants/Translations";
import { UI_FONT_FAMILY } from "../constants/Typography";
import {filterChordsForScale, filterIntervalsForScale} from "../utils/ScaleIntervalFilter";

type MenuKey = 'intervals' | 'chords';

interface MenuOption {
    key: MenuKey;
    subOptions: SubMenu['subOptions'];
}

// Options hold canonical names, which are the English ones, and are translated only when rendered.
const CANONICAL_LANGUAGE: Language = 'en';
const [INTERVAL_MENU, CHORD_MENU] = createContextMenuOptions(CANONICAL_LANGUAGE);
const BASE_MENU_OPTIONS: MenuOption[] = [
    { key: 'intervals', subOptions: INTERVAL_MENU.subOptions },
    { key: 'chords', subOptions: CHORD_MENU.subOptions },
];

const getOptionDisplayName = (menu: MenuKey, name: string, language: Language): string => {
    const toDisplayNames = menu === 'intervals' ? convertIntervalsToDisplayNames : convertChordsToDisplayNames;
    return toDisplayNames([name], language)[0];
};

interface MusicNoteProps {
    noteName: string;
    noteScalePosition: string;
    absolutePosition: number;
    top: string;
    left: string;
    onClick: () => void;
}

// The visible note: a pill that grows sideways with its label (name and degree side by side)
const StyledAvatar = styled(Avatar)({
    backgroundColor: 'rgb(224,218,223)',
    color: 'white',
    boxSizing: 'border-box',
    width: 'auto',
    height: `${NOTE_DISPLAY.HEIGHT_PX}px`,
    minWidth: `${NOTE_DISPLAY.MIN_WIDTH_PX}px`,
    borderRadius: `${NOTE_DISPLAY.BORDER_RADIUS_PX}px`,
    padding: `0 ${NOTE_DISPLAY.PADDING_X_PX}px`,
    fontSize: `${NOTE_DISPLAY.FONT_SIZE_PX}px`,
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    border: NOTE_DISPLAY.BORDER,
    boxShadow: NOTE_DISPLAY.BOX_SHADOW,
});

// Invisible click target around the pill, at least MIN_TARGET_PX square, centred on the note's position
const NoteTarget = styled('div')({
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    minWidth: `${NOTE_DISPLAY.MIN_TARGET_PX}px`,
    height: `${NOTE_DISPLAY.MIN_TARGET_PX}px`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
});

type NoteState = 'intervalDestination' | 'chordTone' | 'selected' | 'tonic' | 'reRoot' | 'scale';

// Background (unchanged) and text colors per state, DESIGN.md "Note states"
const NOTE_STATE_COLORS: Record<NoteState, { background: string; name: string; degree: string }> = {
    intervalDestination: { background: '#3cee98', name: '#06301A', degree: '#06301A' },
    chordTone: { background: '#9dbbff', name: '#0B1F4D', degree: '#0B1F4D' },
    selected: { background: '#3ceedf', name: '#06302C', degree: '#06302C' },
    tonic: { background: '#CBCE91FF', name: '#2F3110', degree: '#2F3110' },
    reRoot: { background: '#F2EDD7FF', name: '#755139', degree: '#755139' },
    scale: { background: 'rgb(224,218,223)', name: '#111111', degree: '#0B6B0B' },
};

// Menus are portalled out of the app, so they set the UI font themselves
const StyledMenu = styled(Menu)(({ theme }) => ({
    '& .MuiPaper-root': {
        backgroundColor: '#e0e0e0',
        borderRadius: '8px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
    },
    '& .MuiMenuItem-root': {
        fontFamily: UI_FONT_FAMILY,
        fontWeight: 500,
        letterSpacing: '0.5px',
        fontSize: '15px',
        padding: '10px 16px',
        transition: 'background-color 0.2s ease',
        '&:hover': {
            backgroundColor: 'lightgray',
        },
        '&.Mui-selected': {
            backgroundColor: '#b0c4de',
            fontWeight: 600,
        },
        '&.Mui-focusVisible': {
            backgroundColor: 'transparent',
        }
    }
}));

const MusicNote: React.FC<MusicNoteProps> = ({
                                                 noteName,
                                                 noteScalePosition,
                                                 absolutePosition,
                                                 top,
                                                 left,
                                                 onClick
                                             }) => {
    const {
        showScalePosition,
        hideEmptyScaleNotes,
        defaultSettings,
        highlightCoreNote,
        chordRootNote,
        intervalDestinationPos,
        selectedChordNotes,
        toggleIntervalDestinationPos,
        intervalRootPos,
        toggleIntervalRootPos,
        toggleChordSelection,
        language,
        showOnlyScaleSuitable
    } = useDefaultSettings();

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [subMenuAnchorEl, setSubMenuAnchorEl] = React.useState<null | HTMLElement>(null);
    const [currentSubOptions, setCurrentSubOptions] = React.useState<string[]>([]);
    const [activeMainOption, setActiveMainOption] = React.useState<MenuKey | null>(null);
    const open = Boolean(anchorEl);

    const [filteredMenuOptions, setFilteredMenuOptions] = useState<MenuOption[]>([]);
    const [isFilteringIntervals, setIsFilteringIntervals] = useState(false);

    useEffect(() => {
        if (!open) {
            return;
        }

        const filterMenu = async () => {
            // If filter is OFF, use base options
            if (!showOnlyScaleSuitable) {
                setFilteredMenuOptions(BASE_MENU_OPTIONS);
                return;
            }

            setIsFilteringIntervals(true);

            try {
                const intervalOptions = INTERVAL_MENU.subOptions; // All intervals

                // Filter intervals (parallel API calls for speed)
                const [filteredIntervals, filteredChords] = await Promise.all([
                    filterIntervalsForScale(
                        defaultSettings.coreNoteName,
                        defaultSettings.patternName,
                        noteName,
                        intervalOptions,
                        CANONICAL_LANGUAGE
                    ),
                    filterChordsForScale(
                        defaultSettings.coreNoteName,
                        defaultSettings.patternName,
                        noteName,
                        CANONICAL_LANGUAGE
                    )
                ]);

                // Create filtered menu with BOTH intervals and chords filtered
                const filtered: MenuOption[] = [
                    {
                        key: 'intervals',
                        subOptions: filteredIntervals     // Filtered intervals
                    },
                    {
                        key: 'chords',
                        subOptions: filteredChords        // Filtered chords
                    }
                ];

                setFilteredMenuOptions(filtered);
            } catch (error) {
                console.error('Error filtering menu:', error);
                setFilteredMenuOptions(BASE_MENU_OPTIONS);
            } finally {
                setIsFilteringIntervals(false);
            }
        };

        filterMenu();
    }, [open, showOnlyScaleSuitable, noteName, defaultSettings.coreNoteName, defaultSettings.patternName]);

    const handleRightClick = (event: React.MouseEvent<HTMLElement>) => {
        event.preventDefault();
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setSubMenuAnchorEl(null);
        setActiveMainOption(null);
    };

    const handleMainMenuClick = (event: React.MouseEvent<HTMLElement>, option: MenuOption) => {
        if (activeMainOption === option.key) {
            setSubMenuAnchorEl(null);
            setActiveMainOption(null);
        } else {
            setSubMenuAnchorEl(anchorEl);
            setCurrentSubOptions(option.subOptions);
            setActiveMainOption(option.key);
        }
    };

    const handleSubMenuClick = (subOption: string) => {
        if (activeMainOption === 'intervals') {
            handleIntervalSelection(subOption);
        } else if (activeMainOption === 'chords') {
            handleChordSelection(absolutePosition, subOption);
        }

        handleClose();
    };

    const handleIntervalSelection = (intervalName: string) => {
        const semitones = getIntervalSemitones(intervalName);

        if (semitones !== undefined) {
            toggleIntervalRootPos(absolutePosition);
            toggleIntervalDestinationPos(absolutePosition + semitones);
        } else {
            console.warn(`Unknown interval: ${intervalName}`);
        }
    };

    const handleChordSelection = (absoluteNotePosition: number, chordName: string) => {
        toggleChordSelection(absoluteNotePosition, chordName);
    };

    const isNoteInChord = (absolutePosition: number): boolean => {
        for (const num of selectedChordNotes) {
            if (num === absolutePosition) return true;
        }
        return false;
    };

    if (hideEmptyScaleNotes && noteScalePosition === '') {
        return null;
    }

    // First match wins; this is the order the backgrounds have always used
    const noteState: NoteState =
        absolutePosition === intervalDestinationPos
            ? 'intervalDestination'
            : isNoteInChord(absolutePosition)
                ? 'chordTone'
                : absolutePosition === intervalRootPos
                    ? 'selected'
                    : highlightCoreNote && noteName === defaultSettings.coreNoteName
                        ? 'tonic'
                        : noteName === chordRootNote
                            ? 'reRoot'
                            : 'scale';

    const stateColors = NOTE_STATE_COLORS[noteState];
    const noteColor = stateColors.background;
    const noteNameStyle = { color: stateColors.name, fontWeight: 'bold' };
    const noteScalePositionStyle = {
        color: stateColors.degree,
        fontWeight: 'bold',
        fontSize: `${NOTE_DISPLAY.DEGREE_FONT_SIZE_PX}px`,
        marginLeft: `${NOTE_DISPLAY.DEGREE_GAP_PX}px`,
    };

    const avatarContent = showScalePosition ? (
        <React.Fragment>
            <span style={noteNameStyle}>{noteName}</span>
            <span style={noteScalePositionStyle}>{noteScalePosition}</span>
        </React.Fragment>
    ) : (
        <span style={noteNameStyle}>{noteName}</span>
    );

    return (
        <React.Fragment>
            <NoteTarget
                style={{ top: top, left: left }}
                onClick={onClick}
                onContextMenu={handleRightClick}
            >
                <StyledAvatar sx={{ backgroundColor: noteColor }}>
                    {avatarContent}
                </StyledAvatar>
            </NoteTarget>

            <StyledMenu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                    'aria-labelledby': 'basic-button',
                }}
                TransitionComponent={Grow}
            >
                {isFilteringIntervals ? (
                    <MenuItem disabled>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CircularProgress size={16} />
                            <Typography variant="inherit">{getUIText('note_menu', 'loading', language)}</Typography>
                        </Box>
                    </MenuItem>
                ) : (
                    filteredMenuOptions.map((option) => (
                        <MenuItem
                            key={option.key}
                            onClick={(event) => handleMainMenuClick(event, option)}
                            selected={activeMainOption === option.key}
                            aria-haspopup="true"
                            aria-controls="simple-menu-submenu"
                        >
                            <Typography variant="inherit">{getMenuLabel(option.key, language)}</Typography>
                            <StyledMenu
                                id="simple-menu-submenu"
                                anchorEl={subMenuAnchorEl}
                                open={Boolean(subMenuAnchorEl) && currentSubOptions === option.subOptions}
                                onClose={handleClose}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'left',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'left',
                                }}
                                MenuListProps={{
                                    'aria-labelledby': 'submenu-button',
                                }}
                            >
                                {currentSubOptions.map((subOption) => (
                                    <MenuItem
                                        key={subOption}
                                        onClick={() => handleSubMenuClick(subOption)}
                                        sx={{
                                            backgroundColor: option.key === 'intervals'
                                                ? getIntervalColor(subOption)
                                                : getChordColor(subOption)
                                        }}
                                    >
                                        <Typography variant="inherit">{getOptionDisplayName(option.key, subOption, language)}</Typography>
                                    </MenuItem>
                                ))}
                            </StyledMenu>
                        </MenuItem>
                    ))
                )}
            </StyledMenu>
        </React.Fragment>
    );
};

export default MusicNote;