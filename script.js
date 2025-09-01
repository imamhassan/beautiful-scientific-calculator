let currentInput = '';
let history = [];

function insert(num) {
    const result = document.getElementById('result');
    result.value += num;
    currentInput = result.value;
}

function insertFunction(func) {
    const result = document.getElementById('result');
    result.value += func;
    currentInput = result.value;
}

function insertConstant(constant) {
    const result = document.getElementById('result');
    result.value += constant;
    currentInput = result.value;
}

function insertPower() {
    const result = document.getElementById('result');
    result.value += '^2';
    currentInput = result.value;
}

function clearScreen() {
    document.getElementById('result').value = '';
    document.getElementById('history').textContent = '';
    currentInput = '';
}

function deleteLast() {
    let result = document.getElementById('result').value;
    document.getElementById('result').value = result.slice(0, -1);
    currentInput = document.getElementById('result').value;
}

function updateHistory(expression, result) {
    const historyElement = document.getElementById('history');
    historyElement.textContent = `${expression} = ${result}`;
    history.push({ expression, result });
    
    // Keep only last 5 calculations in memory
    if (history.length > 5) {
        history.shift();
    }
}

function calculate() {
    try {
        let expression = document.getElementById('result').value;
        if (!expression) return;
        
        // Store original expression for history
        const originalExpression = expression;
        
        // Replace mathematical functions and constants
        expression = expression
            .replace(/sin\(/g, 'Math.sin(')
            .replace(/cos\(/g, 'Math.cos(')
            .replace(/tan\(/g, 'Math.tan(')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(')
            .replace(/sqrt\(/g, 'Math.sqrt(')
            .replace(/pow\(/g, 'Math.pow(')
            .replace(/\^2/g, '**2')
            .replace(/\^/g, '**')
            .replace(/×/g, '*')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E');
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Handle special cases
        if (isNaN(result)) {
            throw new Error('Invalid calculation');
        }
        
        if (!isFinite(result)) {
            throw new Error('Result is infinite');
        }
        
        // Round to avoid floating point precision issues
        result = Math.round(result * 1000000000000) / 1000000000000;
        
        // Update display and history
        document.getElementById('result').value = result;
        updateHistory(originalExpression, result);
        currentInput = result.toString();
        
    } catch (e) {
        // Show error in a more elegant way
        document.getElementById('result').value = 'Error';
        document.getElementById('history').textContent = 'Invalid expression';
        
        // Clear error after 2 seconds
        setTimeout(() => {
            if (document.getElementById('result').value === 'Error') {
                clearScreen();
            }
        }, 2000);
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Prevent default behavior for calculator keys
    if ('0123456789+-*/.=()'.includes(key) || key === 'Enter' || key === 'Backspace' || key === 'Delete' || key === 'Escape') {
        event.preventDefault();
    }
    
    // Handle number and operator keys
    if ('0123456789'.includes(key)) {
        insert(key);
    } else if ('+-*/'.includes(key)) {
        insert(key);
    } else if (key === '.') {
        insert('.');
    } else if (key === '(' || key === ')') {
        insert(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Delete' || key === 'Escape') {
        clearScreen();
    }
});

// Add resize functionality
let isResizing = false;

document.addEventListener('DOMContentLoaded', function() {
    const calculator = document.getElementById('calculator');
    const resizeHandle = document.querySelector('.resize-handle');
    
    if (resizeHandle) {
        resizeHandle.addEventListener('mousedown', function(e) {
            isResizing = true;
            document.addEventListener('mousemove', handleResize);
            document.addEventListener('mouseup', stopResize);
            e.preventDefault();
        });
    }
    
    function handleResize(e) {
        if (!isResizing) return;
        
        const rect = calculator.getBoundingClientRect();
        const newWidth = e.clientX - rect.left;
        const newHeight = e.clientY - rect.top;
        
        // Set minimum and maximum dimensions
        const minWidth = 400;
        const maxWidth = 800;
        const minHeight = 600;
        const maxHeight = 1000;
        
        if (newWidth >= minWidth && newWidth <= maxWidth) {
            calculator.style.width = newWidth + 'px';
        }
        
        if (newHeight >= minHeight && newHeight <= maxHeight) {
            calculator.style.height = newHeight + 'px';
        }
    }
    
    function stopResize() {
        isResizing = false;
        document.removeEventListener('mousemove', handleResize);
        document.removeEventListener('mouseup', stopResize);
    }
});

// Add some visual feedback for button presses
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(1px) scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});

// Add some easter eggs and advanced features
function showAbout() {
    alert('Scientific Calculator v2.0\nFeatures: Basic arithmetic, trigonometric functions, logarithms, constants, and more!\nKeyboard shortcuts supported.');
}

// Add double-click on display to show calculation history
document.getElementById('result').addEventListener('dblclick', function() {
    if (history.length > 0) {
        let historyText = 'Recent Calculations:\n\n';
        history.forEach((calc, index) => {
            historyText += `${index + 1}. ${calc.expression} = ${calc.result}\n`;
        });
        alert(historyText);
    } else {
        alert('No calculation history available.');
    }
});

// Initialize calculator
document.addEventListener('DOMContentLoaded', function() {
    // Focus on the result input for immediate keyboard input
    document.getElementById('result').focus();
    
    // Add welcome message
    console.log('🧮 Scientific Calculator loaded successfully!');
    console.log('💡 Tip: You can use keyboard shortcuts and double-click the display for history!');
});