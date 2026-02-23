/**
 * BusGo Accessibility Features
 * Handles theme toggling, font scaling, and text-to-speech.
 */

document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const accessTrigger = document.getElementById('access-trigger');
    const accessPanel = document.getElementById('access-panel');

    // --- State Management ---
    let currentTheme = localStorage.getItem('access-theme') || 'default';
    let currentFontScale = parseFloat(localStorage.getItem('access-font-scale')) || 1;

    // Apply saved state
    applyTheme(currentTheme);
    applyFontScale(currentFontScale);

    // --- Menu Toggle ---
    if (accessTrigger && accessPanel) {
        accessTrigger.addEventListener('click', () => {
            const isActive = accessPanel.classList.toggle('active');
            accessTrigger.setAttribute('aria-expanded', isActive);
            if (isActive) {
                accessPanel.querySelector('button').focus();
            }
        });

        // Close on ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && accessPanel.classList.contains('active')) {
                accessPanel.classList.remove('active');
                accessTrigger.focus();
            }
        });
    }

    // --- Theme Control ---
    window.setTheme = (theme) => {
        currentTheme = theme;
        applyTheme(theme);
        localStorage.setItem('access-theme', theme);
    };

    function applyTheme(theme) {
        body.classList.remove('dark-mode', 'high-contrast');
        if (theme === 'dark') body.classList.add('dark-mode');
        if (theme === 'contrast') body.classList.add('high-contrast');
    }

    // --- Font Scaling ---
    window.changeFontSize = (delta) => {
        if (delta === 0) {
            currentFontScale = 1;
        } else {
            currentFontScale = Math.min(Math.max(currentFontScale + delta, 0.8), 1.5);
        }
        applyFontScale(currentFontScale);
        localStorage.setItem('access-font-scale', currentFontScale);
    };

    function applyFontScale(scale) {
        body.style.setProperty('--font-scale', scale);
    }

    // --- Text-To-Speech (TTS) ---
    let speechInstance = null;
    const synth = window.speechSynthesis;

    window.toggleTTS = () => {
        if (synth.speaking) {
            synth.cancel();
            return;
        }

        const mainContent = document.querySelector('main') || body;
        const text = mainContent.innerText;

        speechInstance = new SpeechSynthesisUtterance(text);
        speechInstance.lang = 'pt-BR';

        // Visual indicator (optional, could add a class to body)
        speechInstance.onend = () => {
            console.log('TTS Finished');
        };

        synth.speak(speechInstance);
    };

    window.stopTTS = () => {
        synth.cancel();
    };
});
