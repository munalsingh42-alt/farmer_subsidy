function redirectToHome() {
    // Get the selected language
    const selectedLang = document.getElementById('language').value;

    

    // Check if a language is selected
         if (!selectedLang) {
        alert("Please select a language before proceeding!");
        return; // Stop the function here
    }

    // Determine the target home page
    let targetPage = 'home.html'; // Default English home page

    if (selectedLang === 'hindi') {
        targetPage = 'home_hindi.html';
    } else if (selectedLang === 'telugu') {
        targetPage = 'home_telugu.html';
    } else if (selectedLang === 'tamil') {
        targetPage = 'home_tamil.html';
    } else if (selectedLang === 'bengali') {
        targetPage = 'home_bengali.html';
    } else if (selectedLang === 'urdu') {
        targetPage = 'home_urdu.html';
    } else if (selectedLang === 'marathi') {
        targetPage = 'home_marathi.html';
    } else if (selectedLang === 'nepali') {
        targetPage = 'home_nepali.html';
    }

    // Redirect to the selected language home page
    location.href = targetPage;
}
