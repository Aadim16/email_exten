console.log("Email Writer Extension - Content Script Loaded");

function createAIButton() {
    const button = document.createElement('div');
    // Copy Gmail send button classes
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-generator';
    button.style.marginRight = '8px';
    button.style.userSelect = 'none';
    button.style.cursor = 'pointer';
    button.innerText = 'AI Reply';
    
    // Accessibility attributes like Gmail buttons
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    
    return button;
}

function findComposetoolBar() {
    const selectors = ['.btC', '.aDh', '[role="toolbar"]', '.gU.Up'];
    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) return content; // return element
    }
    return null;
}

function getEmailContent() {
    const selectors = ['.h7', '.a3s.aiL', '.gmail_quote', '[role="presentation"]'];
    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) return content;
    }
    return null;
}


function injectButton() {
    const existingButton = document.querySelector('.ai-reply-generator');
    if (existingButton) existingButton.remove();

    const toolBar = findComposetoolBar();
    if (!toolBar) {
        console.log("toolBar not found");
        return;
    }

    console.log("toolBar found, Crating AI Button");

    const button = createAIButton();
    button.classList.add('Ai-reply-button');

    button.addEventListener('click', async () => {
        try {
            button.innerHTML = 'Ruko zara sabar kro ...';
            button.disabled = true;

            const emailcontent = getEmailContent();

            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ emailcontent: emailcontent, tone: "professional" })
            });

            if (!response.ok) {
                throw new error('API Request Failed');
            }

            const generatedreply = await response.text();
            const ComposeBox = document.querySelector('[role="textbox"][g_editable="true"]');

            if (ComposeBox) {
                ComposeBox.focus();
                document.execCommand('insertText', false, generatedreply);
            } else {
                console.log("compose Box not found");
            }
        } catch (error) {
            console.log(error);
            console.log("Failed to generate reply");
        } finally {
            button.innerHTML = 'AI Reply';
            button.disabled = false;
        }
    });

    toolBar.insertBefore(button, toolBar.firstChild);
}

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hascomposeelements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]') ||
                node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if (hascomposeelements) {
            console.log("Compose Window Detected");
            setTimeout(injectButton, 500);
        }
    }
});

observer.observe(document.body, { childList: true, subtree: true });
