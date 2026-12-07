import React, { useEffect } from 'react';
import { Button } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';
import { useDefaultSettings } from '../context/DefaultSettingsContext';
import { UI_FONT_FAMILY } from '../constants/Typography';

const LanguageToggle: React.FC = () => {
    const { language, toggleLanguage } = useDefaultSettings();

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    return (
        <Button
            onClick={toggleLanguage}
            variant="contained"
            startIcon={<LanguageIcon />}
            sx={{
                // In the flow of the top row, at its right edge (App.css, .App-top-row)
                height: '44px',
                minWidth: '80px',
                fontWeight: 'bold',
                backgroundColor: '#4169E1',
                fontFamily: UI_FONT_FAMILY,
                letterSpacing: '0.5px',
                '&:hover': {
                    backgroundColor: '#1E90FF',
                },
            }}
        >
            {language === 'en' ? 'RU' : 'EN'}
        </Button>
    );
};

export default LanguageToggle;