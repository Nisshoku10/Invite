// Add at the beginning of your JS file
document.addEventListener('DOMContentLoaded', function() {
    // Prevent zoom on mobile when font size changes
    const viewport = document.querySelector('meta[name="viewport"]');
    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
});

let list_no_diaglogs = [
    'Are you sure?',
    'Pretty sure?',
    'Think again?',
    'Last chance?',
    'Final answer?',
    'You really don\'t want to be my valentine?',
    'Really really really sure?',
    'Okay, I give up. Be my valentine anyway? ❤️'
];

let currentIndex = 0;

function onNoButtonClick() {
    const text = document.getElementById('text');
    const yesBtn = document.getElementById('btn-yes');
    const noBtn = document.getElementById('btn-no');

    if (currentIndex < list_no_diaglogs.length - 1) {
        text.innerText = list_no_diaglogs[currentIndex];

        // get current font sizes (numbers only)
        const yesSize = parseFloat(getComputedStyle(yesBtn).fontSize);
        const noSize  = parseFloat(getComputedStyle(noBtn).fontSize);

        // scale
        yesBtn.style.fontSize = (yesSize * 1.4) + 'px';
        noBtn.style.fontSize  = (noSize * 0.9) + 'px';

        currentIndex++;
    }
    else {
        noBtn.style.display = 'none';
        const yesSize = parseFloat(getComputedStyle(yesBtn).fontSize);
        yesBtn.style.fontSize = (yesSize * 1.4) + 'px';

        text.innerText = list_no_diaglogs[list_no_diaglogs.length - 1];
        yesBtn.innerText = "Ok!";
    }
}

function onButtonClickYes() {
    window.location.href = "yes_page.html";
}

function onButtonClickNext(){
    window.location.href = "loading.html";
}