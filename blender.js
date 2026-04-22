
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
});


function setupEventListeners() {
    const blendBtn = document.getElementById('blend-btn');
    const colorBtn = document.getElementById('color-btn');
    const fontSizeSlider = document.getElementById('font-size-slider');
    const letterSpacingSlider = document.getElementById('letter-spacing-slider');
    const textColorPicker = document.getElementById('text-color-picker');
    const displaySizeSlider = document.getElementById('display-size-slider');
    
    if (blendBtn) {
        blendBtn.addEventListener('click', blendSurname);
    }
    
    if (colorBtn) {
        colorBtn.addEventListener('click', applyCustomization);
    }
    
    if (fontSizeSlider) {
        fontSizeSlider.addEventListener('input', applyCustomization);
    }
    
    if (letterSpacingSlider) {
        letterSpacingSlider.addEventListener('input', applyCustomization);
    }
    
    if (textColorPicker) {
        textColorPicker.addEventListener('change', applyCustomization);
    }
    
    if (displaySizeSlider) {
        displaySizeSlider.addEventListener('input', updateDisplaySize);
    }
}


function blendSurname() {
    const surnameInput = document.getElementById('surname');
    const outputDiv = document.getElementById('output');
    const fontSelect = document.getElementById('font');
    const positionRadios = document.getElementsByName('pos');
    
    const surname = surnameInput.value.trim();
    
    if (!surname) {
        alert('Please enter a surname');
        return;
    }
    
    
    
    const selectedFont = fontSelect.value;
    
  
    let positionType = 'seq';
    for (let i = 0; i < positionRadios.length; i++) {
        if (positionRadios[i].checked) {
            positionType = positionRadios[i].value;
            break;
        }
    }
    
    for (let i = 0; i < surname.length; i++) {
        const char = surname[i];
        const charDiv = document.createElement('div');
        charDiv.textContent = char;
        charDiv.className = 'char';
        charDiv.style.fontFamily = selectedFont;
        charDiv.style.position = 'absolute';
       
        let x, y;
        
        if (positionType === 'seq') {
        
            x = (i + 1) * 15;
            y = (i + 1) * 15;
        } else if (positionType === 'rev') {
  
            const reversedIndex = surname.length - i - 1;
            x = (reversedIndex + 1) * 15;
            y = (reversedIndex + 1) * 15;
        } else if (positionType === 'rand') {
           
            x = Math.floor(Math.random() * 300);
            y = Math.floor(Math.random() * 100);
        }
        
        charDiv.style.left = x + 'px';
        charDiv.style.top = y + 'px';
        
        
        applyCharCustomization(charDiv);
        
        outputDiv.appendChild(charDiv);
    }
}


function applyCharCustomization(charDiv) {
    const fontSizeInput = document.getElementById('font-size');
    const colorSelect = document.getElementById('color-select');
    const letterSpacingSlider = document.getElementById('letter-spacing-slider');
    const textColorPicker = document.getElementById('text-color-picker');
    const fontSizeSlider = document.getElementById('font-size-slider');
    
    // Apply font size
    const fontSize = fontSizeSlider ? fontSizeSlider.value : (fontSizeInput ? fontSizeInput.value : 16);
    charDiv.style.fontSize = fontSize + 'px';
    
    
    if (colorSelect && colorSelect.value) {
        charDiv.style.color = colorSelect.value;
    } else if (textColorPicker) {
        charDiv.style.color = textColorPicker.value;
    } else {
        charDiv.style.color = 'black';
    }
    
    if (letterSpacingSlider) {
        const spacing = letterSpacingSlider.value;
        charDiv.style.marginRight = spacing + 'px';
        charDiv.style.marginBottom = spacing + 'px';
    }
}

function applyCustomization() {
    const chars = document.querySelectorAll('.char');
    chars.forEach(charDiv => {
        applyCharCustomization(charDiv);
    });
}


function updateDisplaySize() {
    const displaySizeSlider = document.getElementById('display-size-slider');
    const outputDiv = document.getElementById('output');
    
    if (displaySizeSlider && outputDiv) {
        const size = displaySizeSlider.value;
        outputDiv.style.width = size + 'px';
        outputDiv.style.height = (size * 0.6) + 'px';
    }
}


function getColorCode(colorName) {
    const colors = {
        'Black': '#000000',
        'Red': '#FF0000',
        'Blue': '#0000FF',
        'Green': '#00AA00'
    };
    return colors[colorName] || '#000000';
}