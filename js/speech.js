// Reads Swedish aloud with a voice installed on the device.

const SPEED = 0.8; // 1 is normal speed

/** Another way to speak. It returns true if it handled the text. */
let otherVoice = null;

/** text is one string, or a list of { text, voice } for several speakers. */
async function speak(text) {
  if (otherVoice && (await otherVoice(text, SPEED))) return;
  const synth = window.speechSynthesis;
  const voices = (synth?.getVoices() || []).filter((voice) => /^sv/i.test(voice.lang));
  const voice = voices.find((v) => v.localService) || voices[0];
  if (!voice) throw new Error("No Swedish voice");
  synth.cancel();
  for (const part of Array.isArray(text) ? text.map((line) => line.text) : [text]) {
    const utterance = new SpeechSynthesisUtterance(part);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = SPEED;
    synth.speak(utterance);
  }
}

window.speechSynthesis?.getVoices(); // some browsers load the list only when first asked
