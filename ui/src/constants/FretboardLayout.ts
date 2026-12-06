// constants/fretboardLayout.ts

/**
 * Layout constants for guitar fretboard positioning and sizing.
 * Every number that positions or sizes a fretboard element lives here (DESIGN.md, "Fretboard").
 */

// ============================================================================
// FRETBOARD LAYOUT
// ============================================================================

export const FRETBOARD_LAYOUT = {
    /**
     * Height of one string's row. The board is numberOfStrings rows high and each string runs
     * through the middle of its row.
     */
    ROW_HEIGHT_PX: 46,

    /**
     * The board fills the page up to this width, centered
     */
    MAX_WIDTH_PX: 1280,

    /**
     * The board never gets narrower than this; below it the board's container scrolls horizontally
     */
    MIN_WIDTH_PX: 900,

    /**
     * Left margin before the first fret bar, inside the board
     */
    INITIAL_LEFT_MARGIN_PX: 9.5,

    /**
     * Default number of frets to display on the fretboard
     */
    DEFAULT_NUMBER_OF_FRETS: 15,
} as const;

// ============================================================================
// FRET MARKERS
// ============================================================================

/**
 * Fret positions where numbers should be displayed
 */
export const STANDARD_FRET_MARKERS = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
] as const;

// ============================================================================
// OPEN-STRING LABELS AND FRET NUMBERS
// ============================================================================

export const FRET_LABELS = {
    /** Circle size of the open-string labels to the left of the board */
    OPEN_STRING_SIZE_PX: 28,

    /** Gap between an open-string label and the board's left edge */
    OPEN_STRING_GAP_PX: 10,

    /** Circle size of the fret numbers under the board */
    FRET_NUMBER_SIZE_PX: 26,

    /** Gap between the board's bottom edge and the fret numbers */
    FRET_NUMBER_GAP_PX: 12,

    BACKGROUND_COLOR: '#147A6C',
    TEXT_COLOR: 'white',
    FONT_SIZE_PX: 12,
    BORDER: '1px solid rgba(255, 255, 255, 0.2)',
    BOX_SHADOW: '0 4px 8px rgba(0, 0, 0, 0.3), 0 6px 20px rgba(0, 0, 0, 0.19)',
} as const;

// ============================================================================
// MUSIC NOTE DISPLAY
// ============================================================================

export const NOTE_DISPLAY = {
    /**
     * The note is a pill: fixed height, at least as wide as it is high, wider for long labels
     * such as G#5♭
     */
    HEIGHT_PX: 32,
    MIN_WIDTH_PX: 32,
    BORDER_RADIUS_PX: 16,
    PADDING_X_PX: 3,
    FONT_SIZE_PX: 12,

    /**
     * The degree after the note name is smaller, so "G#5♭" does not read as an octave number
     */
    DEGREE_FONT_SIZE_PX: 10,
    DEGREE_GAP_PX: 1,

    /**
     * Smallest click target around a note. An invisible element of at least this size carries the
     * note's click handlers; the pill sits in its middle.
     */
    MIN_TARGET_PX: 44,

    BORDER: '1px solid rgba(255, 255, 255, 0.4)',
    BOX_SHADOW: '0 3px 6px rgba(0, 0, 0, 0.3)',
} as const;

// ============================================================================
// FRET STYLING
// ============================================================================

export const FRET_STYLING = {
    /**
     * Width of fret bars in pixels
     * Represents the metal fret bar thickness
     */
    FRET_WIDTH_PX: 7,

    /**
     * Border radius for fret bars
     * Creates smooth, rounded edges
     */
    FRET_BORDER_RADIUS_PX: 16,
} as const;

// ============================================================================
// STRING STYLING
// ============================================================================

export const STRING_STYLING = {
    /**
     * Thickness of guitar strings in pixels
     */
    STRING_THICKNESS_PX: 2,

    /**
     * Width of strings as percentage of fretboard
     * 99% leaves small margin on edges
     */
    STRING_WIDTH_PERCENT: 99,

    /**
     * Border radius for string ends
     */
    STRING_BORDER_RADIUS_PX: 16,

    /**
     * Shadow beneath strings for depth effect
     */
    STRING_BOX_SHADOW: '0px 2px 4px rgba(0, 0, 0, 0.3)',
} as const;

// ============================================================================
// GUITAR NECK STYLING
// ============================================================================

export const GUITAR_NECK = {
    /**
     * Border radius for rounded neck corners
     */
    BORDER_RADIUS_PX: 8,

    /**
     * Shadow for neck depth effect
     */
    BOX_SHADOW: '0px 4px 8px rgba(0, 0, 0, 0.2)',

    /**
     * Distance from the top buttons to the board
     */
    TOP_MARGIN_PX: 100,

    /**
     * Background color (wood texture can be enabled later)
     */
    BACKGROUND_COLOR: 'salmon',

    /**
     * Padding of the scroll container around the board. It holds what is drawn outside the board
     * (open-string labels on the left, fret numbers below, the board's shadow), because a
     * container that scrolls horizontally also clips vertically.
     */
    CONTAINER_PADDING_TOP_PX: 8,
    CONTAINER_PADDING_SIDE_PX: FRET_LABELS.OPEN_STRING_SIZE_PX + FRET_LABELS.OPEN_STRING_GAP_PX + 2,
    CONTAINER_PADDING_BOTTOM_PX: FRET_LABELS.FRET_NUMBER_GAP_PX + FRET_LABELS.FRET_NUMBER_SIZE_PX + 4,
} as const;

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Guitar neck height in pixels for the given number of strings
 */
export const calculateNeckHeight = (numberOfStrings: number): string => {
    return `${numberOfStrings * FRETBOARD_LAYOUT.ROW_HEIGHT_PX}px`;
};