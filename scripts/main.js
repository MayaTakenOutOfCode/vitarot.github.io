let cardMeanings = {};
// Load meanings from JSON file
fetch('../assets/card-meanings.json')
    .then(response => response.json())
    .then(data => { cardMeanings = data; })
    .catch(() => { cardMeanings = {}; });

const allCards = [
  "00-TheFool.png", "01-TheMagician.png", "02-TheHighPriestess.png", "03-TheEmpress.png", "04-TheEmperor.png", "05-TheHierophant.png", "06-TheLovers.png", "07-TheChariot.png", "08-Strength.png", "09-TheHermit.png", "10-WheelOfFortune.png", "11-Justice.png", "12-TheHangedMan.png", "13-Death.png", "14-Temperance.png", "15-TheDevil.png", "16-TheTower.png", "17-TheStar.png", "18-TheMoon.png", "19-TheSun.png", "20-Judgement.png", "21-TheWorld.png",
  "Cups01.png", "Cups02.png", "Cups03.png", "Cups04.png", "Cups05.png", "Cups06.png", "Cups07.png", "Cups08.png", "Cups09.png", "Cups10.png", "Cups11.png", "Cups12.png", "Cups13.png", "Cups14.png",
  "Pentacles01.png", "Pentacles02.png", "Pentacles03.png", "Pentacles04.png", "Pentacles05.png", "Pentacles06.png", "Pentacles07.png", "Pentacles08.png", "Pentacles09.png", "Pentacles10.png", "Pentacles11.png", "Pentacles12.png", "Pentacles13.png", "Pentacles14.png",
  "Swords01.png", "Swords02.png", "Swords03.png", "Swords04.png", "Swords05.png", "Swords06.png", "Swords07.png", "Swords08.png", "Swords09.png", "Swords10.png", "Swords11.png", "Swords12.png", "Swords13.png", "Swords14.png",
  "Wands01.png", "Wands02.png", "Wands03.png", "Wands04.png", "Wands05.png", "Wands06.png", "Wands07.png", "Wands08.png", "Wands09.png", "Wands10.png", "Wands11.png", "Wands12.png", "Wands13.png", "Wands14.png"
];


function getRandomCard(exclude = []) {
    // Exclude already drawn cards if needed
    let available = allCards.filter(card => !exclude.includes(card));
    if (available.length === 0) available = allCards;
    const idx = Math.floor(Math.random() * available.length);
    return available[idx];
}

function drawCards(count, append = false) {
    const cardsContainer = document.getElementById("cardsContainer");
    let drawn = [];
    if (!append) {
        cardsContainer.innerHTML = "";
    } else {
        // Get already drawn cards
        drawn = Array.from(cardsContainer.querySelectorAll("img")).map(img => img.getAttribute("data-card"));
    }
    let newDrawn = [];
    for (let i = 0; i < count; i++) {
        let card;
        do {
            card = getRandomCard([...drawn, ...newDrawn]);
        } while ([...drawn, ...newDrawn].includes(card) && newDrawn.length < allCards.length);
        newDrawn.push(card);
        const img = document.createElement("img");
        img.src = "../assets/Cards-png/" + card;
        img.alt = card;
        img.setAttribute("data-card", card);
        img.classList.add("tarot-card-img");
        img.addEventListener("click", function() {
            showCardModal(card);
        });
        cardsContainer.appendChild(img);
    }
}
function showCardModal(cardFile) {
    const modal = document.getElementById("cardModal");
    const title = document.getElementById("modalCardTitle");
    const meaning = document.getElementById("modalCardMeaning");
    const cardInfo = cardMeanings[cardFile] || { title: cardFile.replace(/\.png$/, ""), meaning: "No context available for this card.", timing: "", manifestation: "" };
    title.textContent = cardInfo.title;
    let html = '';
    if (cardInfo.meaning) html += `<b>Meaning:</b> ${cardInfo.meaning}<br>`;
    if (cardInfo.timing) html += `<b>Timing:</b> ${cardInfo.timing}<br>`;
    if (cardInfo.manifestation) html += `<b>Manifestation:</b> ${cardInfo.manifestation}`;
    meaning.innerHTML = html;
    modal.style.display = "flex";
}




document.addEventListener("DOMContentLoaded", function() {
    // Animate question input width and stack controls if needed
    const $questionInput = $("#questionInput");
    const $formRow = $("#formRow");
    function updateInputWidth() {
        // Calculate width based on content length (min 220px, max 100% of parent)
        const len = $questionInput.val().length;
        let newWidth = 220 + len * 8;
        if (newWidth > 420) newWidth = 420;
        $questionInput.css("width", newWidth + "px");
        // Stack controls if input is wide
        if (newWidth >= 380) {
            $formRow.addClass("stacked");
        } else {
            $formRow.removeClass("stacked");
        }
    }
    $questionInput.on("input", updateInputWidth);
    updateInputWidth();
    // Set footer year
    const footerYear = document.getElementById("footerYear");
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
    const resetBtn = document.getElementById("resetBtn");
    const readingsHistory = document.getElementById("readingsHistory");
    let readings = [];
    // Restore readings from localStorage
    if (window.localStorage) {
        try {
            const stored = localStorage.getItem('tarot_readings');
            if (stored) {
                readings = JSON.parse(stored);
                renderReadingsHistory();
            }
        } catch (e) { readings = []; }
    }

    const modal = document.getElementById("cardModal");
    const closeModal = document.getElementById("closeModal");
    closeModal.addEventListener("click", function() {
        modal.style.display = "none";
    });
    modal.addEventListener("click", function(e) {
        if (e.target === modal) modal.style.display = "none";
    });

    const drawBtn = document.getElementById("drawBtn");
    const drawMoreBtn = document.getElementById("drawMoreBtn");
    const howMuchToDraw = document.getElementById("howMuchToDraw");
    const questionInput = document.getElementById("questionInput");
    const questionDisplay = document.getElementById("questionDisplay");


    function setDrawMoreDisabled(flag) {
        drawMoreBtn.disabled = flag;
        if (flag) {
            drawMoreBtn.classList.add('draw-more-btn-disabled');
        } else {
            drawMoreBtn.classList.remove('draw-more-btn-disabled');
        }
    }
    setDrawMoreDisabled(true);


    drawBtn.addEventListener("click", function() {
        const count = Math.max(1, Math.min(10, parseInt(howMuchToDraw.value) || 1));
        drawCards(count, false);
        const question = questionInput.value.trim();
        questionDisplay.textContent = question ? `Question: ${question}` : "";
        setDrawMoreDisabled(false);
    });

    drawMoreBtn.addEventListener("click", function() {
        drawCards(1, true);
    });

    resetBtn.addEventListener("click", function() {
        // Save current reading if any
        const cardsContainer = document.getElementById("cardsContainer");
        const cardImgs = Array.from(cardsContainer.querySelectorAll("img"));
        if (cardImgs.length > 0) {
            const cards = cardImgs.map(img => img.getAttribute("data-card"));
            const question = questionInput.value.trim();
            const date = new Date().toLocaleString();
            readings.unshift({ date, question, cards });
            renderReadingsHistory();
        }
        // Reset UI
        cardsContainer.innerHTML = "";
        questionInput.value = "";
        questionDisplay.textContent = "";
        setDrawMoreDisabled(true);
    });

    function renderReadingsHistory() {
        if (readings.length === 0) {
            readingsHistory.style.display = 'none';
            readingsHistory.innerHTML = "";
            return;
        }
        let html = '<h2>Previous Readings</h2><ul>';
        readings.forEach(r => {
            html += `<li><span class=\"reading-date\">${r.date}</span>`;
            if (r.question) html += `<span class=\"reading-question\">Q: ${r.question}</span>`;
            html += `<span class=\"reading-cards\">Cards: ${r.cards.map(c => c.replace('.png','')).join(', ')}</span></li>`;
        });
        html += '</ul>';
        readingsHistory.innerHTML = html;
        readingsHistory.style.display = '';
        // Save readings to localStorage
        if (window.localStorage) {
            try {
                localStorage.setItem('tarot_readings', JSON.stringify(readings));
            } catch (e) {}
        }
    }
});

