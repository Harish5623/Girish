// Wait for the webpage to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // This object acts as our "database" for this simple example.
    // In a real app, this data would come from a server.
    const cropData = {
        tomato: {
            name: "Tomato",
            harvestTime: "70-90 days after planting.",
            weather: "Warm weather. Ideal temperatures are 21-27°C (70-80°F).",
            soil: "Well-drained, sandy loam soil. Prefers slightly acidic pH (6.0-6.8).",
            fertilizer: "Rich in phosphorus and potassium. Use a balanced (10-10-10) fertilizer at planting and switch to high-potassium once fruit appears.",
            imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/640px-Tomato_je.jpg"
        },
        wheat: {
            name: "Wheat",
            harvestTime: "100-120 days after planting. Harvest when the stalks and heads have turned from green to yellow/golden brown.",
            weather: "Cool, dry weather. It's a temperate crop, typically grown in winter and harvested in spring.",
            soil: "Clay loam or loam soils with good drainage. Tolerates a pH range of 5.5 to 7.5.",
            fertilizer: "Nitrogen is key for leaf growth. Apply phosphorus and potassium at sowing based on soil tests.",
            imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Wheat-field.jpg/640px-Wheat-field.jpg"
        },
        rice: {
            name: "Rice",
            harvestTime: "90-150 days, depending on the variety. Harvest when grains are 80-85% straw-colored.",
            weather: "Hot and humid climate. Requires significant water (either rain or irrigation) and temperatures of 21-37°C (70-100°F).",
            soil: "Clayey loam or heavy clay soils that can hold water (puddle). Thrives in flooded conditions.",
            fertilizer: "High need for nitrogen. Apply in split doses (at planting, tillering, and panicle initiation). Zinc and phosphorus are also important.",
            imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Basmati_rice.jpg/640px-Basmati_rice.jpg"
        },
        potato: {
            name: "Potato",
            harvestTime: "70-120 days. Harvest when the vines have yellowed and died back. Allow skins to 'set' for a few days before digging.",
            weather: "Cool weather. Ideal growing temperatures are 15-20°C (60-70°F). Frost can damage plants.",
            soil: "Loose, well-drained, sandy loam soil. Acidic soil (pH 4.8-6.0) is preferred to prevent potato scab.",
            fertilizer: "Needs a good supply of potassium. Use a fertilizer with an N-P-K ratio like 5-10-10 or 8-24-24.",
            imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Patates.jpg/640px-Patates.jpg"
        }
    };

    // Get references to our HTML elements
    const cropSelect = document.getElementById('crop-select');
    const infoContainer = document.getElementById('crop-info-container');

    // Add an event listener to the dropdown menu.
    // This function will run every time the user selects a new crop.
    cropSelect.addEventListener('change', () => {
        // Get the value of the selected option (e.g., "tomato", "wheat")
        const selectedCropKey = cropSelect.value;

        // Check if the user selected a real crop (not the default "-- Select --")
        if (selectedCropKey) {
            // Get the data for the selected crop from our 'database'
            const data = cropData[selectedCropKey];

            // Create the HTML to display the data
            // We use backticks (`) for a template literal,
            // which makes it easy to insert variables with ${...}
            infoContainer.innerHTML = `
                <div class="crop-card">
                    <img src="${data.imageUrl}" alt="Image of ${data.name}">
                    <div class="info-section">
                        <h2>${data.name}</h2>
                        <p><strong>🌱 Harvest Time:</strong> ${data.harvestTime}</p>
                        <p><strong>☀ Weather:</strong> ${data.weather}</p>
                        <p><strong>🟫 Soil Type:</strong> ${data.soil}</p>
                        <p><strong>🧪 Fertilizer & Minerals:</strong> ${data.fertilizer}</p>
                    </div>
                </div>
            `;
        } else {
            // If the user selects the default "-- Select --" option, clear the info box
            infoContainer.innerHTML = '';
        }
    });
// ========== CHATBOT LOGIC START ==========

    // Get references to all the new HTML elements
    const chatToggleButton = document.getElementById('chat-toggle-button');
    const chatContainer = document.getElementById('chat-container');
    const chatCloseButton = document.getElementById('chat-close-button');
    const chatInput = document.getElementById('chat-input');
    const chatSendButton = document.getElementById('chat-send-button');
    const chatBody = document.getElementById('chat-body');

    // Show the chat window when the toggle button is clicked
    chatToggleButton.addEventListener('click', () => {
        chatContainer.style.display = 'flex'; // Use 'flex' to match our CSS
        chatToggleButton.style.display = 'none';
    });

    // Hide the chat window when the close button is clicked
    chatCloseButton.addEventListener('click', () => {
        chatContainer.style.display = 'none';
        chatToggleButton.style.display = 'block';
    });

    // Send a message when the 'Send' button is clicked
    chatSendButton.addEventListener('click', () => {
        handleUserMessage();
    });

    // Send a message when the 'Enter' key is pressed
    chatInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleUserMessage();
        }
    });

    function handleUserMessage() {
        const userInput = chatInput.value.trim();
        if (userInput === "") return; // Don't send empty messages

        // Display the user's message in the chat body
        displayMessage(userInput, 'user');

        // Clear the input field
        chatInput.value = '';

        // Get and display the bot's response
        // Use a timeout to make it feel like the bot is "thinking"
        setTimeout(() => {
            const botResponse = getBotResponse(userInput);
            displayMessage(botResponse, 'bot');
        }, 500);
    }

    function displayMessage(message, sender) {
        // Create a new message paragraph
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', `${sender}-message`);
        
        const messageParagraph = document.createElement('p');
        messageParagraph.innerText = message;
        messageElement.appendChild(messageParagraph);

        // Add the message to the chat body
        chatBody.appendChild(messageElement);

        // Scroll to the bottom of the chat
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    // This is the "brain" of the chatbot
    // You can add as many rules as you want here!
    function getBotResponse(userInput) {
        const input = userInput.toLowerCase();

        // --- Add your custom rules here ---
        if (input.includes("hello") || input.includes("hi")) {
            return "Hello! How can I help you with vegetables today?";
        }

        if (input.includes("tomato") && input.includes("soil")) {
            return "Tomatoes prefer well-drained, sandy loam soil with a pH of 6.0-6.8.";
        }
        
        if (input.includes("potato") && input.includes("harvest")) {
            return "Harvest potatoes 70-120 days after planting, when the vines have yellowed and died back.";
        }

        if (input.includes("brinjal") || input.includes("eggplant")) {
            return "Brinjal (Eggplant) is a warm-season crop. It requires temperatures between 25-32°C.";
        }

        if (input.includes("spinach") && input.includes("weather")) {
            return "Spinach is a cool-season crop. It grows best at 15-20°C. Hot weather will make it 'bolt' (go to seed).";
        }
        
        if (input.includes("fertilizer") && input.includes("carrot")) {
            return "Carrots need low nitrogen but high potassium and phosphate. A 5-15-15 fertilizer is good. Too much nitrogen causes hairy roots!";
        }

        if (input.includes("thanks") || input.includes("thank you")) {
            return "You're welcome! Happy farming!";
        }
        
        // Default response if no keywords match
        return "I'm sorry, I don't have that information. You can select a vegetable from the dropdown list for full details.";
    }

    // ========== CHATBOT LOGIC END ==========
});
            
           