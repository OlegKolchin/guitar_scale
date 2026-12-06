import * as React from "react";
import {Avatar} from "@mui/material";
import {styled} from "@mui/material/styles";
import { FRET_LABELS } from "../constants/FretboardLayout";

// Fret number: a circle under the board, centred on its fret
const StyledAvatar = styled(Avatar) ({
    backgroundColor: FRET_LABELS.BACKGROUND_COLOR,
    color: FRET_LABELS.TEXT_COLOR,
    width: `${FRET_LABELS.FRET_NUMBER_SIZE_PX}px`,
    height: `${FRET_LABELS.FRET_NUMBER_SIZE_PX}px`,
    boxSizing: 'border-box',
    fontSize: `${FRET_LABELS.FONT_SIZE_PX}px`,
    fontWeight: 'bold',
    border: FRET_LABELS.BORDER,
    boxShadow: FRET_LABELS.BOX_SHADOW,
})

interface FretDotProps {
    left: string;
    top: string;
    digit: number
}

export const FretDot: React.FC<FretDotProps> = ({ left, top, digit }) => {
    return (
        <StyledAvatar
            style={{
                position: 'absolute',
                transform: 'translateX(-50%)',
                left,
                top,
            }}
        >
            {digit}
        </StyledAvatar>
    );
};