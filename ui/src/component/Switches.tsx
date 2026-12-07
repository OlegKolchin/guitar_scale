import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch, { SwitchProps } from '@mui/material/Switch';
import {
    IconMusic,
    IconFocus2,
    IconList,
    IconPointer,
    IconFilter,
    IconAdjustmentsHorizontal,
} from '@tabler/icons-react';
import { getUIText } from '../constants/Translations';
import { UI_FONT_FAMILY } from '../constants/Typography';
import { useDefaultSettings } from "../context/DefaultSettingsContext";

const ACCENT = '#199383';

/**
 * Settings card (DESIGN.md, "Cards"). It is one card of the cards row in App.css; the card grows
 * from 380px up to 500px and shrinks below 380px on narrow screens.
 */
const SETTINGS_CARD = {
    FLEX: '1 1 380px',
    MAX_WIDTH_PX: 500,
    BORDER: '1px solid #E4E7EB',
    BORDER_RADIUS_PX: 14,
    PADDING_X_PX: 22,
    TEXT_COLOR: '#2C3E50',
    SECONDARY_TEXT_COLOR: '#51606E',

    /** Header band: 72px high with its bottom border */
    BAND_MIN_HEIGHT_PX: 72,
    BAND_PADDING: '14px 22px',
    BAND_BACKGROUND_COLOR: '#F3F4F6',
    BAND_GAP_PX: 12,
    BAND_CIRCLE_SIZE_PX: 40,
    BAND_ICON_SIZE_PX: 20,
    TITLE_FONT_SIZE_PX: 16,
    TITLE_LINE_HEIGHT_PX: 22,
    TITLE_FONT_WEIGHT: 600,
    SUBTITLE_FONT_SIZE_PX: 13,
    SUBTITLE_LINE_HEIGHT_PX: 18,
    SUBTITLE_FONT_WEIGHT: 500,

    /** Off state of a row: icon and switch track */
    OFF_ICON_COLOR: '#8E97A3',
    OFF_TRACK_COLOR: '#C3C9D2',
} as const;

const IOSSwitch = styled((props: SwitchProps) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
    width: 38,
    height: 22,
    padding: 0,
    '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
            transform: 'translateX(16px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
                backgroundColor: theme.palette.mode === 'dark' ? '#2ECA45' : ACCENT,
                opacity: 1,
                border: 0,
            },
            '&.Mui-disabled + .MuiSwitch-track': {
                opacity: 0.5,
            },
        },
        '&.Mui-focusVisible .MuiSwitch-thumb': {
            color: '#33cf4d',
            border: '6px solid #fff',
        },
        '&.Mui-disabled .MuiSwitch-thumb': {
            color:
                theme.palette.mode === 'light'
                    ? theme.palette.grey[100]
                    : theme.palette.grey[600],
        },
        '&.Mui-disabled + .MuiSwitch-track': {
            opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
        },
    },
    '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 18,
        height: 18,
    },
    '& .MuiSwitch-track': {
        borderRadius: 22 / 2,
        backgroundColor: theme.palette.mode === 'light' ? SETTINGS_CARD.OFF_TRACK_COLOR : '#39393D',
        opacity: 1,
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
    },
}));

interface SwitchRowProps {
    icon: React.ReactNode;
    label: string;
    checked: boolean;
    onChange: () => void;
    disabled?: boolean;
    divider?: boolean;
}

function SwitchRow({ icon, label, checked, onChange, disabled = false, divider = true }: SwitchRowProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                boxSizing: 'border-box',
                minHeight: '46px',
                py: 1.1,
                borderBottom: divider ? '1px solid #f2f3f5' : 'none',
                opacity: disabled ? 0.4 : 1,
                transition: 'opacity 200ms ease',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flex: 'none',
                    width: 20,
                    justifyContent: 'center',
                    color: checked && !disabled ? ACCENT : SETTINGS_CARD.OFF_ICON_COLOR,
                    transition: 'color 200ms ease',
                }}
            >
                {icon}
            </Box>
            <FormControlLabel
                control={<IOSSwitch checked={checked} disabled={disabled} />}
                label={label}
                onChange={onChange}
                labelPlacement="start"
                sx={{
                    flex: 1,
                    justifyContent: 'space-between',
                    ml: 0,
                    mr: 0,
                    gap: 2,
                    '& .MuiFormControlLabel-label': {
                        fontFamily: UI_FONT_FAMILY,
                        fontWeight: 500,
                        letterSpacing: '0.3px',
                        fontSize: '14px',
                        color: '#2c3e50',
                        // left-aligned also when the label wraps onto a second line
                        textAlign: 'left',
                    },
                }}
            />
        </Box>
    );
}

export default function CustomizedSwitches() {
    const {
        toggleShowScalePosition,
        toggleHideEmptyScaleNotes,
        toggleHighlightCoreNote,
        toggleShowChordSequence,
        showScalePosition,
        hideEmptyScaleNotes,
        highlightCoreNote,
        showChordSequence,
        language,
        showOnlyScaleSuitable,
        toggleShowOnlyScaleSuitable,
    } = useDefaultSettings();

    const iconProps = { size: 18, stroke: 1.75 };

    return (
        <Paper
            component="section"
            aria-labelledby="settings-card-title"
            elevation={0}
            sx={{
                flex: SETTINGS_CARD.FLEX,
                maxWidth: `${SETTINGS_CARD.MAX_WIDTH_PX}px`,
                minWidth: 0,
                boxSizing: 'border-box',
                // the header band's top corners follow the card's rounded corners
                overflow: 'hidden',
                textAlign: 'left',
                borderRadius: `${SETTINGS_CARD.BORDER_RADIUS_PX}px`,
                border: SETTINGS_CARD.BORDER,
                backgroundColor: '#fff',
                boxShadow: 'none',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: `${SETTINGS_CARD.BAND_GAP_PX}px`,
                    boxSizing: 'border-box',
                    minHeight: `${SETTINGS_CARD.BAND_MIN_HEIGHT_PX}px`,
                    padding: SETTINGS_CARD.BAND_PADDING,
                    backgroundColor: SETTINGS_CARD.BAND_BACKGROUND_COLOR,
                    borderBottom: SETTINGS_CARD.BORDER,
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        flex: 'none',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxSizing: 'border-box',
                        width: `${SETTINGS_CARD.BAND_CIRCLE_SIZE_PX}px`,
                        height: `${SETTINGS_CARD.BAND_CIRCLE_SIZE_PX}px`,
                        borderRadius: '50%',
                        border: SETTINGS_CARD.BORDER,
                        backgroundColor: '#fff',
                        color: SETTINGS_CARD.SECONDARY_TEXT_COLOR,
                    }}
                >
                    <IconAdjustmentsHorizontal size={SETTINGS_CARD.BAND_ICON_SIZE_PX} stroke={1.75} aria-hidden />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                    <Box
                        component="h2"
                        id="settings-card-title"
                        sx={{
                            margin: 0,
                            fontFamily: UI_FONT_FAMILY,
                            fontSize: `${SETTINGS_CARD.TITLE_FONT_SIZE_PX}px`,
                            lineHeight: `${SETTINGS_CARD.TITLE_LINE_HEIGHT_PX}px`,
                            fontWeight: SETTINGS_CARD.TITLE_FONT_WEIGHT,
                            color: SETTINGS_CARD.TEXT_COLOR,
                        }}
                    >
                        {getUIText('settings_card', 'title', language)}
                    </Box>
                    <Box
                        sx={{
                            fontFamily: UI_FONT_FAMILY,
                            fontSize: `${SETTINGS_CARD.SUBTITLE_FONT_SIZE_PX}px`,
                            lineHeight: `${SETTINGS_CARD.SUBTITLE_LINE_HEIGHT_PX}px`,
                            fontWeight: SETTINGS_CARD.SUBTITLE_FONT_WEIGHT,
                            color: SETTINGS_CARD.SECONDARY_TEXT_COLOR,
                        }}
                    >
                        {getUIText('settings_card', 'subtitle', language)}
                    </Box>
                </Box>
            </Box>
            <FormGroup sx={{ px: `${SETTINGS_CARD.PADDING_X_PX}px`, py: 0.5 }}>
                <SwitchRow
                    icon={<IconMusic {...iconProps} />}
                    label={getUIText('switches', 'show_scale_notes', language)}
                    checked={hideEmptyScaleNotes}
                    onChange={toggleHideEmptyScaleNotes}
                />
                <SwitchRow
                    icon={<IconFocus2 {...iconProps} />}
                    label={getUIText('switches', 'highlight_tonic', language)}
                    checked={highlightCoreNote}
                    onChange={toggleHighlightCoreNote}
                />
                <SwitchRow
                    icon={<IconList {...iconProps} />}
                    label={getUIText('switches', 'show_scale_degrees', language)}
                    checked={showScalePosition}
                    onChange={toggleShowScalePosition}
                />
                <SwitchRow
                    icon={<IconPointer {...iconProps} />}
                    label={getUIText('switches', 'chord_mode', language)}
                    checked={showChordSequence}
                    onChange={toggleShowChordSequence}
                    disabled={!showScalePosition}
                />
                <SwitchRow
                    icon={<IconFilter {...iconProps} />}
                    label={getUIText('switches', 'show_only_scale_suitable', language)}
                    checked={showOnlyScaleSuitable}
                    onChange={toggleShowOnlyScaleSuitable}
                    divider={false}
                />
            </FormGroup>
        </Paper>
    );
}
