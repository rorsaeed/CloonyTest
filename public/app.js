document.addEventListener('DOMContentLoaded', () => {
  // 1. Mock Terminal Animation
  const terminalBody = document.getElementById('terminal-body');
  
  const terminalSteps = [
    { text: 'connecting to host.docker.internal...', delay: 600, color: '#9ca3af' },
    { text: 'remote server authentication: SUCCESS', delay: 400, color: '#34d399' },
    { text: 'pulling repository: mhmiyazi/Movies-Website:main', delay: 800, color: '#38bdf8' },
    { text: 'fetching latest commits... 4 new commits found', delay: 500, color: '#9ca3af' },
    { text: 'running builder: Nixpacks build suite v1.2', delay: 700, color: '#c084fc' },
    { text: '-> installing dependencies (npm install)...', delay: 1500, color: '#e2e8f0' },
    { text: '-> building production bundle (npm run build)...', delay: 2000, color: '#e2e8f0' },
    { text: '-> containerizing application...', delay: 800, color: '#e2e8f0' },
    { text: 'uploading docker image to local registry... [124.5 MB]', delay: 1200, color: '#9ca3af' },
    { text: 'deploying container to localhost...', delay: 900, color: '#fb7185' },
    { text: 'checking health status: http://localhost:3000/health... SUCCESS (200 OK)', delay: 1000, color: '#34d399' },
    { text: '\n✦ DEPLOYMENT COMPLETE! ✦', delay: 400, color: '#f59e0b', bold: true },
    { text: 'URL: http://movies-website.167.233.169.126.sslip.io', delay: 200, color: '#06b6d4', link: true }
  ];

  let currentStep = 0;

  function runNextTerminalStep() {
    if (currentStep >= terminalSteps.length) {
      // Keep static or restart loop after 10s
      setTimeout(() => {
        terminalBody.innerHTML = `<div class="term-line"><span class="prompt">$</span> cloony deploy --project movies-website</div>
<div class="term-line loading">Connecting to remote servers...</div>`;
        currentStep = 0;
        runNextTerminalStep();
      }, 15000);
      return;
    }

    const step = terminalSteps[currentStep];
    setTimeout(() => {
      // Remove loading indicator if present
      const loadingEl = terminalBody.querySelector('.loading');
      if (loadingEl) {
        loadingEl.classList.remove('loading');
        loadingEl.style.display = 'none';
      }

      // Add line
      const lineEl = document.createElement('div');
      lineEl.className = 'term-line';
      if (step.color) {
        lineEl.style.color = step.color;
      }
      if (step.bold) {
        lineEl.style.fontWeight = 'bold';
      }
      
      if (step.link) {
        lineEl.innerHTML = `URL: <a href="http://movies-website.167.233.169.126.sslip.io" target="_blank" style="color: inherit; text-decoration: underline;">http://movies-website.167.233.169.126.sslip.io</a>`;
      } else {
        lineEl.textContent = step.text;
      }

      terminalBody.appendChild(lineEl);
      
      // Auto scroll
      terminalBody.scrollTop = terminalBody.scrollHeight;

      currentStep++;
      runNextTerminalStep();
    }, step.delay);
  }

  // Start terminal animation
  runNextTerminalStep();

  // 2. Newsletter Form Submission
  const subscribeForm = document.getElementById('subscribe-form');
  const emailInput = document.getElementById('email-input');
  const formMessage = document.getElementById('form-message');

  subscribeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    formMessage.textContent = 'Submitting request...';
    formMessage.className = 'form-message';

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      const result = await response.json();

      if (response.ok) {
        formMessage.textContent = result.message;
        formMessage.className = 'form-message success';
        emailInput.value = '';
      } else {
        formMessage.textContent = result.error || 'An error occurred. Please try again.';
        formMessage.className = 'form-message error';
      }
    } catch (err) {
      formMessage.textContent = 'Connection error. Please try again later.';
      formMessage.className = 'form-message error';
    }
  });
});
