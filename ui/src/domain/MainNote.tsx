import * as React from "react";
import {Avatar} from "@mui/material";
import {styled} from "@mui/material/styles";
import { FRET_LABELS } from "../constants/FretboardLayout";

interface MainNoteProps {
    noteName:string,
    top:string,
    left:string
}

// Open-string label: a circle to the left of the board, centred on its string
const StyledAvatar = styled(Avatar) ({
    backgroundColor: FRET_LABELS.BACKGROUND_COLOR,
    color: FRET_LABELS.TEXT_COLOR,
    width: `${FRET_LABELS.OPEN_STRING_SIZE_PX}px`,
    height: `${FRET_LABELS.OPEN_STRING_SIZE_PX}px`,
    boxSizing: 'border-box',
    fontSize: `${FRET_LABELS.FONT_SIZE_PX}px`,
    fontWeight: 'bold',
    border: FRET_LABELS.BORDER,
    boxShadow: FRET_LABELS.BOX_SHADOW,
})

export const MainNote: React.FC<MainNoteProps> = ({noteName, top, left}) => {
    const avatarContent = noteName;

    return (<StyledAvatar
        sx={{
            position : 'absolute',
            top : top,
            left: left,
            transform: 'translateY(-50%)',
        }}
    >
        {avatarContent}
    </StyledAvatar>
    );
}