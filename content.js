function createToggleButton(isActive) {
    if (document.getElementById('sarvam-dark-toggle')) return;

    const btn = document.createElement('button');
    btn.id = 'sarvam-dark-toggle';
    
    btn.innerText = isActive ? 'LIGHT MODE' : 'DARK MODE';
    
    btn.addEventListener('click', () => {
        const isNowDark = document.documentElement.classList.toggle('sarvam-dark-mode');
        btn.innerText = isNowDark ? 'LIGHT MODE' : 'DARK MODE';
        chrome.storage.local.set({ darkMode: isNowDark });
    });

    document.documentElement.appendChild(btn);
}

function init() {
    chrome.storage.local.get(['darkMode'], (result) => {
        if (result.darkMode) {
            document.documentElement.classList.add('sarvam-dark-mode');
        }
        createToggleButton(result.darkMode);
    });
}

init();
window.addEventListener('load', init);