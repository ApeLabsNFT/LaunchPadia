export interface Language {
  id: string;
  label: string;
  nativeLabel: string;
  script: string;
  isCodeMix?: boolean;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { id: "english", label: "English", nativeLabel: "English", script: "Latin" },
  { id: "hindi", label: "Hindi", nativeLabel: "हिंदी", script: "Devanagari" },
  { id: "hinglish", label: "Hinglish", nativeLabel: "Hinglish", script: "Latin", isCodeMix: true },
  { id: "marathi", label: "Marathi", nativeLabel: "मराठी", script: "Devanagari" },
  { id: "bengali", label: "Bengali", nativeLabel: "বাংলা", script: "Bengali" },
  { id: "tamil", label: "Tamil", nativeLabel: "தமிழ்", script: "Tamil" },
  { id: "telugu", label: "Telugu", nativeLabel: "తెలుగు", script: "Telugu" },
  { id: "gujarati", label: "Gujarati", nativeLabel: "ગુજરાતી", script: "Gujarati" },
  { id: "kannada", label: "Kannada", nativeLabel: "ಕನ್ನಡ", script: "Kannada" },
  { id: "malayalam", label: "Malayalam", nativeLabel: "മലയാളം", script: "Malayalam" },
  { id: "punjabi", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", script: "Gurmukhi" },
  { id: "odia", label: "Odia", nativeLabel: "ଓଡ଼ିଆ", script: "Odia" },
  { id: "assamese", label: "Assamese", nativeLabel: "অসমীয়া", script: "Assamese" },
  { id: "urdu", label: "Urdu", nativeLabel: "اردو", script: "Perso-Arabic" },
  { id: "bhojpuri", label: "Bhojpuri", nativeLabel: "भोजपुरी", script: "Devanagari" },
  { id: "rajasthani", label: "Rajasthani", nativeLabel: "राजस्थानी", script: "Devanagari" },
  { id: "maithili", label: "Maithili", nativeLabel: "मैथिली", script: "Devanagari" },
  { id: "konkani", label: "Konkani", nativeLabel: "कोंकणी", script: "Devanagari" },
];

export const getLanguageById = (id: string): Language | undefined => {
  return SUPPORTED_LANGUAGES.find(lang => lang.id.toLowerCase() === id.toLowerCase());
};

export const getLanguageLabel = (id: string): string => {
  const lang = getLanguageById(id);
  return lang ? lang.label : id;
};

export const LANGUAGE_OPTIONS = SUPPORTED_LANGUAGES.map(lang => ({
  value: lang.id,
  label: `${lang.label} (${lang.nativeLabel})`,
}));

export const DEFAULT_LANGUAGES = ["english", "hindi", "hinglish"];
