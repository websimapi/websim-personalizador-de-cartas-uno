class UNOCardCustomizer {
    constructor() {
        this.initializeEventListeners();
        this.customCards = []; // Store custom cards data
    }

    initializeEventListeners() {
        // Color Selection
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectColor(btn));
        });

        // Type Selection
        document.querySelectorAll('.type-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectType(btn));
        });

        // Number Input
        document.querySelector('.number-selector').addEventListener('change', (e) => this.updatePreview());

        // Action Input
        document.querySelector('.action-selector').addEventListener('change', (e) => this.updatePreview());

        // Wild Input
        document.querySelector('.wild-selector').addEventListener('change', (e) => this.updatePreview());

        // Create Card Button
        document.getElementById('create-card').addEventListener('click', () => this.createCard());

        // Reset Card Button
        document.getElementById('reset-card').addEventListener('click', () => this.resetCard());

        // Print Cards Button
        document.getElementById('print-cards').addEventListener('click', () => this.printCards());
    }

    selectColor(btn) {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.updatePreview();
    }

    selectType(btn) {
        document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');

        // Hide all input sections
        document.querySelector('.number-input').style.display = 'none';
        document.querySelector('.action-input').style.display = 'none';
        document.querySelector('.wild-input').style.display = 'none';

        // Show appropriate input based on type
        switch(btn.dataset.type) {
            case 'number':
                document.querySelector('.number-input').style.display = 'block';
                break;
            case 'action':
                document.querySelector('.action-input').style.display = 'block';
                break;
            case 'wild':
                document.querySelector('.wild-input').style.display = 'block';
                break;
        }

        this.updatePreview();
    }

    updatePreview() {
        const selectedColor = document.querySelector('.color-btn.selected');
        const selectedType = document.querySelector('.type-btn.selected');
        const cardPreview = document.querySelector('.card-inner');

        if (!selectedColor || !selectedType) {
            // Reset preview if no color or type is selected
            cardPreview.style.backgroundColor = 'white';
            cardPreview.style.color = 'black';
            document.querySelector('.card-content').textContent = '';
            this.removeCornerElements(cardPreview);
            return;
        }

        const color = selectedColor.dataset.color;
        const type = selectedType.dataset.type;

        cardPreview.style.backgroundColor = this.getColorValue(color);
        cardPreview.style.color = 'white'; // Always set text color to white

        let content = '';
        switch(type) {
            case 'number':
                content = document.querySelector('.number-selector').value;
                break;
            case 'action':
                const actionValue = document.querySelector('.action-selector').value;
                const actionMap = {
                    'skip': '⛔',
                    'reverse': '🔄',
                    'draw2': '+2'
                };
                content = actionValue; // Store original value for data, display symbol
                break;
            case 'wild':
                const wildValue = document.querySelector('.wild-selector').value;
                const wildMap = {
                    'wild': '🃏',
                    'draw4': '+4'
                };
                content = wildValue; // Store original value for data, display symbol
                break;
        }

        const cardContent = document.querySelector('.card-content');
        cardContent.textContent = content;

        // Add corner elements
        this.addCornerElements(cardPreview, content);
    }

    createCard() {
        const selectedColorBtn = document.querySelector('.color-btn.selected');
        const selectedTypeBtn = document.querySelector('.type-btn.selected');

        if (!selectedColorBtn || !selectedTypeBtn) {
            alert('Por favor, selecciona un color y un tipo de carta.');
            return;
        }

        const color = selectedColorBtn.dataset.color;
        const type = selectedTypeBtn.dataset.type;
        let content = '';
        let displayContent = ''; // Content to display on the card

        switch(type) {
            case 'number':
                content = document.querySelector('.number-selector').value;
                displayContent = content;
                break;
            case 'action':
                const actionValue = document.querySelector('.action-selector').value;
                const actionMap = {
                    'skip': '⛔',
                    'reverse': '🔄',
                    'draw2': '+2'
                };
                content = actionValue; // Store original value for data, display symbol
                displayContent = actionMap[actionValue];
                break;
            case 'wild':
                const wildValue = document.querySelector('.wild-selector').value;
                const wildMap = {
                    'wild': '🃏',
                    'draw4': '+4'
                };
                content = wildValue; // Store original value for data, display symbol
                displayContent = wildMap[wildValue];
                break;
        }

        const cardContainer = document.getElementById('custom-cards-container');
        const newCard = document.createElement('div');
        newCard.classList.add('custom-card');
        newCard.style.backgroundColor = this.getColorValue(color);
        newCard.style.color = 'white';
        newCard.textContent = displayContent; // Use displayContent for main text

        // Add corner elements to custom card
        this.addCornerElements(newCard, displayContent); // Use displayContent for corners

        cardContainer.appendChild(newCard);

        // Store card data for potential printing
        this.customCards.push({ color, type, content: displayContent });

        // Celebratory confetti using global function
        if (window.confetti) {
            window.confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }

        this.resetCard();
    }

    addCornerElements(cardElement, content) {
        // Remove existing corner elements
        this.removeCornerElements(cardElement);

        // Create top-left corner
        const cornerTopLeft = document.createElement('div');
        cornerTopLeft.classList.add('corner-top-left');
        cornerTopLeft.textContent = content;

        // Create bottom-right corner
        const cornerBottomRight = document.createElement('div');
        cornerBottomRight.classList.add('corner-bottom-right');
        cornerBottomRight.textContent = content;

        // Append corners to card
        cardElement.appendChild(cornerTopLeft);
        cardElement.appendChild(cornerBottomRight);
    }

    removeCornerElements(cardElement) {
        const existingCorners = cardElement.querySelectorAll('.corner-top-left, .corner-bottom-right');
        existingCorners.forEach(corner => corner.remove());
    }

    resetCard() {
        // Unselect all buttons
        document.querySelectorAll('.color-btn, .type-btn').forEach(btn => btn.classList.remove('selected'));

        // Hide all input sections
        document.querySelector('.number-input').style.display = 'none';
        document.querySelector('.action-input').style.display = 'none';
        document.querySelector('.wild-input').style.display = 'none';

        // Reset inputs
        document.querySelector('.number-selector').value = '';
        document.querySelector('.action-selector').selectedIndex = 0;
        document.querySelector('.wild-selector').selectedIndex = 0;

        // Clear preview
        const cardPreview = document.querySelector('.card-inner');
        cardPreview.style.backgroundColor = 'white';
        cardPreview.style.color = 'black'; // Always set text color to black when resetting
        document.querySelector('.card-content').textContent = '';

        // Clear corner elements
        this.removeCornerElements(cardPreview);
    }

    getColorValue(color) {
        const colorMap = {
            'red': '#D72600',
            'blue': '#4ecdc4', // Swapped with green
            'green': '#45b7d1', // Swapped with blue
            'yellow': '#fdcb6e',
            'black': '#2c3e50'
        };
        return colorMap[color];
    }

    printCards() {
        const customCardsContainer = document.getElementById('custom-cards-container');
        if (customCardsContainer.children.length === 0) {
            alert('No hay cartas para imprimir.');
            return;
        }

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Imprimir Cartas UNO</title>
                <link rel="stylesheet" href="styles.css">
                <style>
                    body {
                        background-color: white; /* Ensure white background for print */
                        padding: 0;
                        margin: 0;
                        display: block; /* Override flex for print */
                        font-family: 'Helvetica Narrow', 'Arial', sans-serif;
                    }
                    .custom-deck {
                        margin-top: 0;
                        text-align: center;
                        padding: 20px;
                    }
                    #custom-cards-container {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 15px; /* Slightly larger gap for print */
                        justify-content: center;
                        page-break-inside: avoid; /* Prevent breaking cards */
                    }
                    .custom-card {
                        width: 100px;
                        height: 150px;
                        border: 1px solid #333;
                        border-radius: 5px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 2rem;
                        color: white;
                        position: relative;
                        box-sizing: border-box; /* Include padding and border in element's total width and height */
                        page-break-inside: avoid; /* Ensure card stays on one page */
                    }
                    .custom-card .corner-top-left, 
                    .custom-card .corner-bottom-right {
                        position: absolute;
                        font-size: 1rem;  
                        font-weight: bold;
                        text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
                        -webkit-text-stroke: 0.5px black;
                    }
                    .custom-card .corner-top-left {
                        top: 5px;
                        left: 5px;
                    }
                    .custom-card .corner-bottom-right {
                        bottom: 5px;
                        right: 5px;
                        transform: rotate(180deg);
                    }
                    /* Hide other elements that are not cards */
                    .container > *:not(#custom-cards-container):not(.custom-deck) {
                        display: none !important;
                    }
                    @page {
                        margin: 1cm;
                    }
                </style>
            </head>
            <body>
                <div id="custom-cards-container-print"></div>
                <script>
                    const originalCards = window.opener.document.getElementById('custom-cards-container');
                    const printContainer = document.getElementById('custom-cards-container-print');
                    // Clone each child to avoid issues with node ownership
                    Array.from(originalCards.children).forEach(card => {
                        printContainer.appendChild(card.cloneNode(true));
                    });
                    
                    window.onload = () => {
                        window.print();
                        window.close();
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    }
}

// Initialize the UNO Card Customizer
document.addEventListener('DOMContentLoaded', () => {
    new UNOCardCustomizer();
});