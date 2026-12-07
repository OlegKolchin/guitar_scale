import React from 'react';
import { Popover, Button, styled } from '@mui/material';

// The menu panel of the three top buttons (root note, scale, tuning), values from DESIGN.md
// "Top buttons and their menus". The panel opens centered under the clicked button, anchored with
// the MUI anchorEl; the only offset is the gap below the button.
const TOP_MENU = {
    GAP_BELOW_BUTTON_PX: 12,
    MAX_WIDTH: '86vw',
    BACKGROUND_COLOR: '#E0E0E0',
    BORDER_RADIUS_PX: 8,
    PADDING_PX: 12,
    BOX_SHADOW: '0 8px 24px rgba(0, 0, 0, 0.25)',
    GRID_GAP_PX: 6,
    ITEM_HEIGHT_PX: 44,
    ITEM_BORDER_RADIUS_PX: 6,
    ITEM_FONT_SIZE_PX: 14,
    ITEM_FONT_WEIGHT: 600,
    ITEM_TEXT_COLOR: '#0D4FA0',
    SELECTED_BACKGROUND_COLOR: '#147A6C',
    SELECTED_TEXT_COLOR: 'white',
    FOCUS_RING: '2px solid #147A6C',
    FOCUS_RING_OFFSET_PX: 2,
} as const;

interface TopMenuPanelProps {
    anchorEl: HTMLElement | null;
    open: boolean;
    onClose: () => void;
    columns: number;
    widthPx: number;
    children: React.ReactNode;
}

export const TopMenuPanel: React.FC<TopMenuPanelProps> = ({ anchorEl, open, onClose, columns, widthPx, children }) => (
    <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
        slotProps={{
            paper: {
                sx: {
                    marginTop: `${TOP_MENU.GAP_BELOW_BUTTON_PX}px`,
                    boxSizing: 'border-box',
                    width: `${widthPx}px`,
                    maxWidth: TOP_MENU.MAX_WIDTH,
                    backgroundColor: TOP_MENU.BACKGROUND_COLOR,
                    borderRadius: `${TOP_MENU.BORDER_RADIUS_PX}px`,
                    padding: `${TOP_MENU.PADDING_PX}px`,
                    boxShadow: TOP_MENU.BOX_SHADOW,
                    display: 'grid',
                    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                    gap: `${TOP_MENU.GRID_GAP_PX}px`,
                },
            },
        }}
    >
        {children}
    </Popover>
);

// One item of a top menu. The selected item carries aria-pressed="true".
const StyledItem = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'isSelected',
})<{ isSelected: boolean }>(({ theme, isSelected }) => ({
    height: `${TOP_MENU.ITEM_HEIGHT_PX}px`,
    minWidth: 0,
    padding: '0 4px',
    borderRadius: `${TOP_MENU.ITEM_BORDER_RADIUS_PX}px`,
    fontSize: `${TOP_MENU.ITEM_FONT_SIZE_PX}px`,
    fontWeight: TOP_MENU.ITEM_FONT_WEIGHT,
    // a long name on a narrow screen wraps onto a second line inside the 44px; a single word
    // longer than the item (Миксолидийский below about 375px) breaks instead of sticking out
    lineHeight: 1.2,
    overflowWrap: 'anywhere',
    textTransform: 'uppercase',
    backgroundColor: isSelected ? TOP_MENU.SELECTED_BACKGROUND_COLOR : undefined,
    color: isSelected ? TOP_MENU.SELECTED_TEXT_COLOR : TOP_MENU.ITEM_TEXT_COLOR,
    '&.Mui-focusVisible': {
        outline: TOP_MENU.FOCUS_RING,
        outlineOffset: `${TOP_MENU.FOCUS_RING_OFFSET_PX}px`,
    },
    '&:hover': {
        backgroundColor: isSelected ? TOP_MENU.SELECTED_BACKGROUND_COLOR : theme.palette.grey[300],
    },
}));

interface TopMenuItemProps {
    isSelected: boolean;
    onClick: () => void;
    children: React.ReactNode;
}

export const TopMenuItem: React.FC<TopMenuItemProps> = ({ isSelected, onClick, children }) => (
    <StyledItem isSelected={isSelected} aria-pressed={isSelected} onClick={onClick}>
        {children}
    </StyledItem>
);