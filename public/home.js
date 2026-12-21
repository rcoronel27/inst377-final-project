function emojiRandom() {
    const emojis = ["👩🏻‍🎓","👩🏼‍🎓","👩🏽‍🎓","👩🏾‍🎓","👩🏿‍🎓","🧑🏻‍🎓","🧑🏼‍🎓","🧑🏽‍🎓","🧑🏾‍🎓","🧑🏿‍🎓","👨🏻‍🎓","👨🏼‍🎓","👨🏽‍🎓","👨🏾‍🎓","👨🏿‍🎓","🎓"];
    const index = Math.floor(Math.random() * emojis.length);
    const emoji = emojis[index];

    document.getElementById("emoji").textContent = emoji;
}
const intervalId = setInterval(emojiRandom, 1250);
window.onload = emojiRandom();
