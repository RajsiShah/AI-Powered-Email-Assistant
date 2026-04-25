console.log("Email Writer");

function getEmailContent() {
  const selectors = [
    '.h7',
    '.a3s.aiL',
    '.gmail_quote',
    '[role="presentation"]'
  ];

  for (const selector of selectors) {
    const content = document.querySelector(selector);
    if (content) {
      return content.innerText.trim();
    }
  }
  return '';
}

function findComposeToolbar() {
  const selectors = ['.btC', '.aDh', '[role="dialog"]', '.gU.Up'];

  for (const selector of selectors) {
    const toolbar = document.querySelector(selector);
    if (toolbar) {
      return toolbar;
    }
  }
  return null;
}

function createAIButton() {
  const button = document.createElement('div');

  button.className = 'T-I J-J5-Ji hG T-I-atl L3 ai-reply-button';
  button.style.marginRight = '8px';
  button.innerText = 'AI Reply';

  button.setAttribute('role', 'button');
  button.setAttribute('data-tooltip', 'Generate AI Reply');

  return button;
}

function injectButton() {
  const existingButton = document.querySelector('.ai-reply-button');
  if (existingButton) return;

  const toolbar = findComposeToolbar();
  if (!toolbar) {
    console.log("Toolbar not found");
    return;
  }

  console.log("Toolbar found");

  const button = createAIButton();

  button.addEventListener('click', async () => {
    try {
      button.innerText = 'Generating...';
      button.style.pointerEvents = 'none';

      const emailContent = getEmailContent();

      const response = await fetch('http://localhost:8080/api/email/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          emailContent: emailContent,
          tone: 'professional'
        })
      });

      if (!response.ok) {
        throw new Error('API REQUEST FAILED');
      }

      const generatedReply = await response.text();

      const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');

      if (composeBox) {
        composeBox.focus();
        document.execCommand('insertText', false, generatedReply);
      }

      button.innerText = 'AI Reply';
      button.style.pointerEvents = 'auto';

    } catch (error) {
      console.error('Error generating reply:', error);
      button.innerText = 'AI Reply';
      button.style.pointerEvents = 'auto';
    }
  });

  toolbar.insertBefore(button, toolbar.firstChild);
}

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    const addedNodes = Array.from(mutation.addedNodes);

    const hasComposeElements = addedNodes.some((node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return false;

      return (
        node.matches('.btC, .aDh, [role="dialog"]') ||
        (node.querySelector &&
          node.querySelector('.btC, .aDh, [role="dialog"]'))
      );
    });

    if (hasComposeElements) {
      console.log("Compose window detected");
      setTimeout(injectButton, 1000);
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });