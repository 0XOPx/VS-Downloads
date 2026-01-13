document.getElementById('year').textContent = new Date().getFullYear();
let partyStarted = false;

function filterButtons() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let buttons = document.querySelectorAll('.button');
    let title = document.querySelector('h1');
    
    let isEasterEgg = input === 'oxop' || input === 'xd' || input === '67' || input === '55' || input === 'visual studio';

    if (isEasterEgg) {
        document.body.classList.add('rainbow-mode');
        title.textContent = "PARTY MODE ACTIVATED!";
        
        if (!partyStarted) {
            buttons.forEach((btn, index) => {
                setTimeout(() => {
                    btn.style.transform = "rotate(360deg)";
                }, index * 20);
            });
            partyStarted = true;
        }
    } 
    else {
        document.body.classList.remove('rainbow-mode');
        title.textContent = "Visual Studio Downloads (Includes 2010–2026; updates may be irregular)";
        
        if (partyStarted) {
            buttons.forEach(btn => {
                btn.style.transform = "rotate(0deg)";
            });
            partyStarted = false;
        }
    }

    buttons.forEach(btn => {
        if (input === "" || isEasterEgg) {
            btn.style.display = "inline-block";
        } 
        else if (btn.innerText.toLowerCase().includes(input)) {
            btn.style.display = "inline-block";
        } 
        else {
            btn.style.display = "none";
        }
    });
}