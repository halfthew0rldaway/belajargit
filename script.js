// Update footer year automatically
document.getElementById('year').textContent = new Date().getFullYear();

// Handle button click interaction
const actionBtn = document.getElementById('actionBtn');
const actionMsg = document.getElementById('actionMsg');

if (actionBtn && actionMsg) {
  actionBtn.addEventListener('click', () => {
    const now = new Date();
    actionMsg.textContent = `You clicked at ${now.toLocaleTimeString()}`;

    // Small animation effect
    actionMsg.style.opacity = 0;
    setTimeout(() => {
      actionMsg.style.transition = 'opacity 0.5s';
      actionMsg.style.opacity = 1;
    }, 50);
  });
}