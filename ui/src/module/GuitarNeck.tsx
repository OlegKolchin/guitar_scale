// module/GuitarNeck.tsx

import React from 'react';
import Box from '@mui/material/Box';
import woodTexture from '../assets/material/wooden-textured-background.jpg';
import lightWoodTexture from '../assets/material/natural-wooden-background.jpg';
import { FRETBOARD_LAYOUT, GUITAR_NECK, calculateNeckHeight } from '../constants/FretboardLayout';

interface GuitarNeckProps {
    children?: React.ReactNode;
    numberOfStrings?: number;
}

const GuitarNeck: React.FC<GuitarNeckProps> = ({ children, numberOfStrings = 6 }) => {
    const heightBasedOnStrings = calculateNeckHeight(numberOfStrings);

    return (
        // Scroll container: below the board's minimum width it scrolls, the page does not
        <Box
            sx={{
                overflowX: 'auto',
                overflowY: 'hidden',
                marginTop: `${GUITAR_NECK.TOP_MARGIN_PX - GUITAR_NECK.CONTAINER_PADDING_TOP_PX}px`,
                paddingTop: `${GUITAR_NECK.CONTAINER_PADDING_TOP_PX}px`,
                paddingLeft: `${GUITAR_NECK.CONTAINER_PADDING_SIDE_PX}px`,
                paddingRight: `${GUITAR_NECK.CONTAINER_PADDING_SIDE_PX}px`,
                paddingBottom: `${GUITAR_NECK.CONTAINER_PADDING_BOTTOM_PX}px`,
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: `${FRETBOARD_LAYOUT.MAX_WIDTH_PX}px`,
                    minWidth: `${FRETBOARD_LAYOUT.MIN_WIDTH_PX}px`,
                    height: heightBasedOnStrings,
                    position: 'relative',
                    // backgroundImage: `url(${woodTexture})`,
                    // backgroundImage: `url(${lightWoodTexture})`,
                    backgroundColor: GUITAR_NECK.BACKGROUND_COLOR,
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    borderRadius: `${GUITAR_NECK.BORDER_RADIUS_PX}px`,
                    boxShadow: GUITAR_NECK.BOX_SHADOW,
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                {children}
            </Box>
        </Box>
    );
};

export default GuitarNeck;