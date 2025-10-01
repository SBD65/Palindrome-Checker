const textInput = document.getElementById('text-input');
const checkBtn = document.getElementById('check-btn');
const resultDiv = document.getElementById('result');


const checkForPalindrome = () => {
    
    const originalText = textInput.value;

    
    if (originalText.trim() === "") {
        
        alert("Please input a value");
        return;
    }

  
    const displayOriginalText = originalText;
    
   
    const cleanedText = displayOriginalText
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');

    
    const reversedText = cleanedText.split('').reverse().join('');

    let message;
    
   
    if (cleanedText === reversedText) {
        
        message = `<span class="yes">${displayOriginalText} is a palindrome.</span>`;
    } else {
        
        message = `<span class="no">${displayOriginalText} is not a palindrome.</span>`;
    }

    resultDiv.innerHTML = message;
};


checkBtn.addEventListener('click', checkForPalindrome);

textInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        checkForPalindrome();
    }
});
