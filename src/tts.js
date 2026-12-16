import { shallowRef } from 'vue';

export const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
export const ttsVoices = shallowRef([]);

function loadVoices() {
    ttsVoices.value = window.speechSynthesis.getVoices();
}

if (ttsSupported) {
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
}

export function ttsSpeak(text, settings) {
    if (!ttsSupported) {
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = ttsVoices.value.find(x => x.name == settings.ttsVoice) ?? null;
    utterance.pitch = settings.ttsPitch / 10;
    utterance.rate = settings.ttsRate / 10;
    window.speechSynthesis.speak(utterance);
}