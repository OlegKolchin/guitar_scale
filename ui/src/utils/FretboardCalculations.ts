import { FRETBOARD_LAYOUT, FRET_LABELS, FRET_STYLING } from "../constants/FretboardLayout";

/**
 * Calculates the vertical centre (top) of a string: the middle of its row
 *
 * @param stringIndex - Zero-based string index (0 = first string)
 * @returns CSS length for the top position
 *
 * @example
 * calculateStringPosition(0) // "23px"
 * calculateStringPosition(2) // "115px"
 */
export const calculateStringPosition = (stringIndex: number): string => {
    return `${(stringIndex + 0.5) * FRETBOARD_LAYOUT.ROW_HEIGHT_PX}px`;
};

/**
 * Calculates the horizontal centre (left) of a fret: halfway between its two fret bars.
 *
 * The fret bars are laid out by flexbox with `space-between`: a spacer of
 * INITIAL_LEFT_MARGIN_PX, then numberOfFrets bars of 2 * FRET_WIDTH_PX each, the last one at the
 * board's right edge. Bar k (k = 0 is the spacer) is centred at
 * margin - barWidth / 2 + k * (100% - margin) / numberOfFrets, so fret n is centred at
 * margin - barWidth / 2 + (n - 0.5) * (100% - margin) / numberOfFrets.
 *
 * @param fretNo - Fret number (1-based, 1 = first fret)
 * @param numberOfFrets - Total number of frets displayed
 * @returns CSS calc string for the left position
 *
 * @example
 * calculateFretPosition(1, 15) // "calc(2.5px + (100% - 9.5px) * 0.03333)"
 */
export const calculateFretPosition = (
    fretNo: number,
    numberOfFrets: number
): string => {
    const margin = FRETBOARD_LAYOUT.INITIAL_LEFT_MARGIN_PX;
    const barWidth = 2 * FRET_STYLING.FRET_WIDTH_PX;
    const share = ((fretNo - 0.5) / numberOfFrets).toFixed(5);
    return `calc(${margin - barWidth / 2}px + (100% - ${margin}px) * ${share})`;
};

/**
 * Calculates the centre of a note on the fretboard grid: on its string, in its fret
 *
 * @param stringNo - String number (1-based)
 * @param fretNo - Fret number (1-based)
 * @param numberOfFrets - Total number of frets
 * @returns Object with top and left CSS strings; the element is centred on them
 */
export const calculateNotePosition = (
    stringNo: number,
    fretNo: number,
    numberOfFrets: number
): { top: string; left: string } => {
    return {
        top: calculateStringPosition(stringNo - 1),
        left: calculateFretPosition(fretNo, numberOfFrets),
    };
};

/**
 * Calculates the position of a fret number under the board
 *
 * @param fretNo - Fret number (1-based)
 * @param numberOfFrets - Total number of frets
 * @returns Object with top (the circle's top edge) and left (its horizontal centre)
 *
 * @example
 * calculateFretDotPosition(3, 15) // { top: "calc(100% + 12px)", left: "calc(2.5px + (100% - 9.5px) * 0.16667)" }
 */
export const calculateFretDotPosition = (
    fretNo: number,
    numberOfFrets: number
): { top: string; left: string } => {
    return {
        top: `calc(100% + ${FRET_LABELS.FRET_NUMBER_GAP_PX}px)`,
        left: calculateFretPosition(fretNo, numberOfFrets),
    };
};

/**
 * Calculates the position of an open-string label to the left of the board
 *
 * @param stringIndex - Zero-based string index
 * @returns Object with top (the label's vertical centre) and left (its left edge)
 *
 * @example
 * calculateOpenStringPosition(0) // { top: "23px", left: "-38px" }
 */
export const calculateOpenStringPosition = (
    stringIndex: number
): { top: string; left: string } => {
    return {
        top: calculateStringPosition(stringIndex),
        left: `-${FRET_LABELS.OPEN_STRING_SIZE_PX + FRET_LABELS.OPEN_STRING_GAP_PX}px`,
    };
};