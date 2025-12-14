let clicks = 0;
let perClick = 1;
let upgradeCost = 10;
const REQUIRED_CLICKS = 15;

const clickDisplay = document.getElementById("clicks");
const clickBtn = document.getElementById("clickBtn");
const upgradeBtn = document.getElementById("upgradeBtn");
const costDisplay = document.getElementById("cost");
const nextPageBtn = document.getElementById("nextPageBtn");

clickBtn.addEventListener("click", () => {
    clicks += perClick;
    clickDisplay.textContent = clicks;

    if (clicks >= REQUIRED_CLICKS) {
        nextPageBtn.disabled = false;
    }
});

upgradeBtn.addEventListener("click", () => {
    if (clicks >= upgradeCost) {
        clicks -= upgradeCost;
        perClick++;
        upgradeCost = Math.floor(upgradeCost * 1.5);

        clickDisplay.textContent = clicks;
        costDisplay.textContent = upgradeCost;
    }
});

nextPageBtn.addEventListener("click", () => {
    if (clicks >= REQUIRED_CLICKS) {
        window.location.href = "cave2.html";
    }
});