/**
 * Full multi-language support for login page (English, Hindi, Telugu)
 * Dynamically updates page title, headings, form labels, placeholders, and button text
 */

// Define all translations
const translations = {
    english: {
        pageTitle: "Farmer Subsidy Information & Assistance Website",
        mainHeading: "Farmer Subsidy Information & Assistance Website",
        labelPhone: "Phone Number:",
        placeholderPhone: "Enter phone number",
        labelEmail: "Email Address:",
        placeholderEmail: "Enter email address",
        labelPlace: "Your Place (Village/City):",
        placeholderPlace: "Enter place",
        labelLanguage: "Select Language:",
        loginButton: "Login"
    },
    hindi: {
        pageTitle: "किसान सब्सिडी जानकारी और सहायता वेबसाइट",
        mainHeading: "किसान सब्सिडी जानकारी और सहायता वेबसाइट",
        labelPhone: "फ़ोन नंबर:",
        placeholderPhone: "फ़ोन नंबर दर्ज करें",
        labelEmail: "ईमेल पता:",
        placeholderEmail: "ईमेल पता दर्ज करें",
        labelPlace: "आपका स्थान (गाँव/शहर):",
        placeholderPlace: "स्थान दर्ज करें",
        labelLanguage: "भाषा चुनें:",
        loginButton: "लॉग इन करें"
    },
    telugu: {
        pageTitle: "రైతు సబ్సిడీ సమాచారం & సహాయ వెబ్‌సైట్",
        mainHeading: "రైతు సబ్సిడీ సమాచారం & సహాయ వెబ్‌సైట్",
        labelPhone: "ఫోన్ నంబర్:",
        placeholderPhone: "ఫోన్ నంబర్ నమోదు చేయండి",
        labelEmail: "ఈమెయిల్ చిరునామా:",
        placeholderEmail: "ఈమెయిల్ నమోదు చేయండి",
        labelPlace: "మీ ప్రదేశం (గ్రామం/నగరం):",
        placeholderPlace: "ప్రదేశం నమోదు చేయండి",
        labelLanguage: "భాషను ఎంచుకోండి:",
        loginButton: "లాగిన్"
    }
};

/**
 * Change the visible text elements based on selected language
 * @param {string} lang - language code ('english', 'hindi', 'telugu')
 */
function changeLanguage(lang) {
    // Save selected language in localStorage to remember across pages
    localStorage.setItem('selectedLanguage', lang);

    // Get the translation object or default to English
    const currentLang = translations[lang] || translations['english'];

    // Update page elements using their IDs
    document.getElementById('pageTitle').textContent = currentLang.pageTitle;
    document.getElementById('mainHeading').textContent = currentLang.mainHeading;

    document.getElementById('labelPhone').textContent = currentLang.labelPhone;
    document.getElementById('labelEmail').textContent = currentLang.labelEmail;
    document.getElementById('labelPlace').textContent = currentLang.labelPlace;
    document.getElementById('labelLanguage').textContent = currentLang.labelLanguage;

    document.getElementById('phone').setAttribute('placeholder', currentLang.placeholderPhone);
    document.getElementById('email').setAttribute('placeholder', currentLang.placeholderEmail);
    document.getElementById('place').setAttribute('placeholder', currentLang.placeholderPlace);

    document.getElementById('loginButton').textContent = currentLang.loginButton;
}

// On page load, apply the previously selected language (or default to English)
window.onload = function() {
    const lang = localStorage.getItem('selectedLanguage') || 'english';
    changeLanguage(lang);

    // Set the dropdown to the saved language
    const languageDropdown = document.getElementById('language');
    if (languageDropdown) {
        languageDropdown.value = lang;
    }
};
