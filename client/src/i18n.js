import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          "welcome": "Welcome to VotePath",
          "guide": "Election Guide",
          "map": "Polling Booths",
          "chat": "AI Assistant",
          "login": "Login",
          "signup": "Sign Up",
          "next": "Next",
          "prev": "Previous",
          "step": "Step",
          "voice_help": "How can I help you today?",
          "find_booth": "Find your polling booth",
          "get_directions": "Get Directions"
        }
      },
      hi: {
        translation: {
          "welcome": "वोटपाथ में आपका स्वागत है",
          "guide": "चुनाव मार्गदर्शिका",
          "map": "मतदान केंद्र",
          "chat": "एआई सहायक",
          "login": "लॉगिन",
          "signup": "साइन अप",
          "next": "अगला",
          "prev": "पिछला",
          "step": "चरण",
          "voice_help": "मैं आज आपकी कैसे मदद कर सकता हूँ?",
          "find_booth": "अपना मतदान केंद्र खोजें",
          "get_directions": "दिशा-निर्देश प्राप्त करें"
        }
      }
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
