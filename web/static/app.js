// ==================================================
// TRANSLATION SYSTEM - STATIC VERSION
// ==================================================

let currentDirection = 'en-ar';

function updateTextDirection() {
    const directionSelect = document.getElementById('directionSelect');
    const inputText = document.getElementById('inputText');
    const inputLanguageLabel = document.getElementById('inputLanguageLabel');
    const validation = document.getElementById('inputValidation');
    
    if (!directionSelect || !inputText) return;
    
    currentDirection = directionSelect.value;
    
    // Clear input and validation
    inputText.value = '';
    if (validation) {
        validation.textContent = '';
        validation.className = 'validation-message';
    }
    
    // Update direction and styling
    if (currentDirection === 'ar-en') {
        // Arabic to English
        inputText.classList.add('rtl');
        inputText.placeholder = 'أدخل النص العربي هنا...';
        if (inputLanguageLabel) inputLanguageLabel.textContent = 'العربية';
    } else {
        // English to Arabic
        inputText.classList.remove('rtl');
        inputText.placeholder = 'Enter English text here...';
        if (inputLanguageLabel) inputLanguageLabel.textContent = 'English';
    }
}

function enforceLanguageInput(event) {
    const input = event.target;
    const value = input.value;
    const validation = document.getElementById('inputValidation');
    
    // Clear previous validation
    if (validation) {
        validation.textContent = '';
        validation.className = 'validation-message';
    }
    
    if (currentDirection === 'ar-en') {
        // Arabic input validation
        const arabicPattern = /^[\u0600-\u06FF\s\.\,\!\?\;\:\(\)\[\]\{\}\-\+\=\*\/\\\d]*$/;
        if (!arabicPattern.test(value)) {
            input.value = value.replace(/[^\u0600-\u06FF\s\.\,\!\?\;\:\(\)\[\]\{\}\-\+\=\*\/\\\d]/g, '');
            if (validation) {
                validation.textContent = 'Please use Arabic characters only for Arabic to English translation.';
                validation.className = 'validation-message error';
            }
        }
    } else {
        // English input validation
        const englishPattern = /^[A-Za-z\s\.\,\!\?\;\:\(\)\[\]\{\}\-\+\=\*\/\\\d]*$/;
        if (!englishPattern.test(value)) {
            input.value = value.replace(/[^A-Za-z\s\.\,\!\?\;\:\(\)\[\]\{\}\-\+\=\*\/\\\d]/g, '');
            if (validation) {
                validation.textContent = 'Please use English characters only for English to Arabic translation.';
                validation.className = 'validation-message error';
            }
        }
    }
}

async function translateText() {
    const inputText = document.getElementById('inputText');
    const resultBox = document.getElementById('result');
    const loading = document.getElementById('loading');
    const translateBtn = document.getElementById('translateBtn');
    const validation = document.getElementById('inputValidation');
    
    if (!inputText || !resultBox) return;
    
    const text = inputText.value.trim();
    
    if (!text) {
        if (validation) {
            validation.textContent = 'Please enter text to translate.';
            validation.className = 'validation-message error';
        }
        inputText.focus();
        return;
    }
    
    // Show loading state
    if (loading) loading.style.display = 'flex';
    if (translateBtn) {
        translateBtn.disabled = true;
        translateBtn.textContent = 'Processing...';
    }
    
    try {
        const response = await fetch('/translate', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text: text,
                direction: currentDirection
            })
        });
        
        const data = await response.json();
        
        if (data.translation) {
            // Update result styling based on direction
            if (currentDirection === 'en-ar') {
                resultBox.className = 'result-content rtl';
            } else {
                resultBox.className = 'result-content';
            }

            if (currentDirection === 'en-ar') {
                const correctedText = data.corrected_text || text;
                resultBox.innerHTML = `
                    <div class="result-label">Translation Result</div>
                    <div class="result-block">
                        <div class="result-subtitle">Corrected English</div>
                        <p>${correctedText}</p>
                    </div>
                    <div class="result-block">
                        <div class="result-subtitle">Arabic</div>
                        <p>${data.translation}</p>
                    </div>
                    <div class="message-time">Translated at ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                `;
            } else {
                resultBox.innerHTML = `
                    <div class="result-label">Translation Result</div>
                    <p>${data.translation}</p>
                    <div class="message-time">Translated at ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                `;
            }
        } else {
            resultBox.innerHTML = `
                <div class="result-label">Error</div>
                <p>Translation service returned no result. Please try again.</p>
            `;
        }
        
    } catch (error) {
        console.error('Translation error:', error);
        resultBox.innerHTML = `
            <div class="result-label">System Error</div>
            <p>Unable to process translation request. Please try again later.</p>
        `;
    } finally {
        // Reset loading state
        if (loading) loading.style.display = 'none';
        if (translateBtn) {
            translateBtn.disabled = false;
            translateBtn.textContent = 'Translate Text';
        }
    }
}

// ==================================================
// ENHANCED CHATBOT SYSTEM - PROFESSIONAL VERSION
// ==================================================

let chatSessionId = 'session_' + Date.now();
let conversationHistory = [];

// Typing indicator management
function showTypingIndicator() {
    const chatBox = document.getElementById('chatBox');
    if (!chatBox) return null;
    
    const typingId = 'typing-' + Date.now();
    const typingDiv = document.createElement('div');
    typingDiv.id = typingId;
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = `
        <div class="message-bubble">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatBox.appendChild(typingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return typingId;
}

function removeTypingIndicator(typingId) {
    if (!typingId) return;
    const element = document.getElementById(typingId);
    if (element) {
        element.remove();
    }
}

async function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.querySelector('.btn-send');
    
    if (!chatInput || !sendBtn) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add to conversation history
    conversationHistory.push({
        role: 'user',
        content: message,
        timestamp: new Date().toISOString()
    });
    
    // Add user message to UI
    addMessage(message, 'user');
    chatInput.value = '';
    sendBtn.disabled = true;
    
    // Show typing indicator
    const typingId = showTypingIndicator();
    
    try {
        const response = await fetch('/chatbot_api', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ 
                message: message,
                session_id: chatSessionId
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Remove typing indicator
        removeTypingIndicator(typingId);
        
        // Add to conversation history
        conversationHistory.push({
            role: 'bot',
            content: data.reply,
            intent: data.intent,
            confidence: data.confidence,
            timestamp: new Date().toISOString()
        });
        
        // Format bot reply
        let formattedReply = formatBotResponse(data.reply);
        
        if (data.redirect) {
            formattedReply += `<br><br><a href="${data.redirect}" class="btn-link">
                <span>View Details →</span>
            </a>`;
        }
        
        // Add follow-up suggestions if available
        if (data.suggested_followups && data.suggested_followups.length > 0) {
            formattedReply += `<br><br><div class="follow-up-suggestions">
                <span style="font-size: 13px; color: var(--gray-600);">Suggested follow-ups:</span><br>`;
            
            data.suggested_followups.forEach(topic => {
                const displayTopic = topic.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
                formattedReply += `<span class="follow-up-chip" onclick="askFollowUp('${topic}')">${displayTopic}</span>`;
            });
            
            formattedReply += `</div>`;
        }
        
        addMessage(formattedReply, 'bot');
        
        // Update system status if needed
        if (data.intent === 'status') {
            updateSystemStatus(data.reply);
        }
        
    } catch (error) {
        console.error('Chatbot error:', error);
        removeTypingIndicator(typingId);
        
        const errorMessage = `
            <div style="color: var(--error);">
                <strong>System Error</strong><br>
                Unable to process request. Please try again or check system status.
            </div>
        `;
        addMessage(errorMessage, 'bot');
    } finally {
        sendBtn.disabled = false;
        chatInput.focus();
    }
}

function formatBotResponse(text) {
    if (!text) return '';

    // Convert markdown-like formatting to HTML
    let formatted = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');

    return formatted;
}


function askFollowUp(topic) {
    const questions = {
        'project_info': 'Tell me more about the project',
        'dataset': 'What dataset was used?',
        'model': 'What models are implemented?',
        'accuracy': 'What is the translation accuracy?',
        'languages': 'What languages are supported?',
        'limitations': 'What are the system limitations?',
        'updates': 'What future updates are planned?',
        'statistics': 'What are the usage statistics?',
        'status': 'What is the current system status?',
        'support': 'How can I get technical support?'
    };
    
    const question = questions[topic];
    const chatInput = document.getElementById('chatInput');
    
    if (question && chatInput) {
        chatInput.value = question;
        sendMessage();
    }
}

function updateSystemStatus(statusText) {
    const statusIndicator = document.getElementById('systemStatus');
    if (statusIndicator) {
        const isOnline = statusText && statusText.includes('Online');
        statusIndicator.innerHTML = isOnline ? 
            '<span class="status-online">● System Online</span>' : 
            '<span class="status-offline">● System Offline</span>';
    }
}

function addMessage(content, sender) {
    const chatBox = document.getElementById('chatBox');
    if (!chatBox) return;
    
    const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `
        <div class="message-bubble">
            ${content}
            <div class="message-time">${time}</div>
        </div>
    `;
    
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function exportConversation() {
    if (conversationHistory.length === 0) {
        alert('No conversation to export.');
        return;
    }
    
    const exportData = {
        session_id: chatSessionId,
        timestamp: new Date().toISOString(),
        conversation: conversationHistory
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat_transcript_${chatSessionId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

async function clearConversation() {
    if (conversationHistory.length === 0) {
        alert('No conversation to clear.');
        return;
    }
    
    if (confirm('Clear conversation history? This cannot be undone.')) {
        conversationHistory = [];
        const chatBox = document.getElementById('chatBox');
        if (chatBox) {
            chatBox.innerHTML = '';
            // Add initial welcome message if we're on chatbot page
            if (document.getElementById('chatInput')) {
                initializeWelcomeMessage();
            }
        }
        
        // Clear server session
        try {
            await fetch('/chatbot_clear_session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ session_id: chatSessionId })
            });
        } catch (error) {
            console.error('Error clearing session:', error);
        }
        
        chatSessionId = 'session_' + Date.now();
        updateSessionDisplay();
    }
}

function updateSessionDisplay() {
    const sessionIdElement = document.getElementById('sessionId');
    if (sessionIdElement) {
        sessionIdElement.textContent = chatSessionId.substring(0, 8) + '...';
    }
}

function initializeWelcomeMessage() {
    const chatBox = document.getElementById('chatBox');
    if (!chatBox || chatBox.children.length > 0) return;
    
    const currentTime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    const currentDate = new Date().toLocaleDateString();
    
    chatBox.innerHTML = `
        <div class="message bot-message">
            <div class="message-bubble">
                <div class="message-meta">
                    <div class="chat-avatar">AI</div>
                    <div>
                        <strong>System Assistant</strong><br>
                        <span class="muted">Translation Platform</span>
                    </div>
                </div>
                
                <p>Welcome to the Machine Translation System assistant.</p>
                
                <div class="system-info">
                    <strong>System Status:</strong> All services operational<br>
                    <strong>Last Updated:</strong> ${currentDate} ${currentTime}<br>
                    <strong>Support Level:</strong> Enterprise
                </div>
                
                <p><strong>I can assist you with:</strong></p>
                <ul>
                    <li>Technical specifications and architecture</li>
                    <li>Translation accuracy and performance metrics</li>
                    <li>System usage and best practices</li>
                    <li>Integration and API documentation</li>
                    <li>Support and troubleshooting</li>
                </ul>
                
                <div class="quick-start">
                    <strong>Quick Start Questions:</strong>
                    <div class="suggested-questions">
                        <span class="suggestion-chip" onclick="askQuestion('System status check')">System Status</span>
                        <span class="suggestion-chip" onclick="askQuestion('Translation accuracy metrics')">Accuracy Metrics</span>
                        <span class="suggestion-chip" onclick="askQuestion('Supported languages')">Languages</span>
                        <span class="suggestion-chip" onclick="askQuestion('Technical architecture')">Architecture</span>
                        <span class="suggestion-chip" onclick="askQuestion('System limitations')">Limitations</span>
                    </div>
                </div>
                
                <div class="message-time">${currentTime}</div>
            </div>
        </div>
    `;
}

function askQuestion(question) {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.value = question;
        sendMessage();
    }
}

// ==================================================
// INITIALIZATION & EVENT LISTENERS
// ==================================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize text direction if on translator page
    if (document.getElementById('directionSelect')) {
        updateTextDirection();
        
        // Translation input enter key support
        const inputText = document.getElementById('inputText');
        if (inputText) {
            inputText.addEventListener('keydown', function(e) {
                if (e.ctrlKey && e.key === 'Enter') {
                    e.preventDefault();
                    translateText();
                }
            });
        }
    }
    
    // Initialize chatbot if on chatbot page
    if (document.getElementById('chatInput')) {
        // Initialize welcome message
        initializeWelcomeMessage();
        
        // Set session ID display
        updateSessionDisplay();
        
        // Chat input enter key support
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                }
            });
        }
        
        // Initialize system status
        updateSystemStatus('Online');
    }
});

// Utility functions for global access
window.sendMessage = sendMessage;
window.translateText = translateText;
window.updateTextDirection = updateTextDirection;
window.enforceLanguageInput = enforceLanguageInput;
window.exportConversation = exportConversation;
window.clearConversation = clearConversation;
window.askQuestion = askQuestion;
window.askFollowUp = askFollowUp;
