{\rtf1\ansi\ansicpg1254\cocoartf2865
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const textInput = document.getElementById('text-input');\
const checkBtn = document.getElementById('check-btn');\
const resultDiv = document.getElementById('result');\
\
\
const checkForPalindrome = () => \{\
    \
    const originalText = textInput.value;\
\
    \
    if (originalText.trim() === "") \{\
        \
        alert("Please input a value"); \
        return;\
    \}\
\
  \
    const displayOriginalText = originalText;\
    \
   \
    const cleanedText = displayOriginalText\
        .toLowerCase()\
        .replace(/[^a-z0-9]/g, '');\
\
    \
    const reversedText = cleanedText.split('').reverse().join('');\
\
    let message;\
    \
   \
    if (cleanedText === reversedText) \{\
        \
        message = `<span class="yes">$\{displayOriginalText\} is a palindrome.</span>`;\
    \} else \{\
        \
        message = `<span class="no">$\{displayOriginalText\} is not a palindrome.</span>`;\
    \}\
\
    resultDiv.innerHTML = message;\
\};\
\
\
checkBtn.addEventListener('click', checkForPalindrome);\
\
textInput.addEventListener('keydown', (e) => \{\
    if (e.key === 'Enter') \{\
        checkForPalindrome();\
    \}\
\});}