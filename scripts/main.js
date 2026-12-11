const themeButton = document.getElementById('thm-bttn');
const body = document.body;
const scrGuiCont = document.getElementById('scroll-guide-container')
const scrllGuide = document.getElementById('scroll-guide');
const scrllPntr = document.querySelectorAll('[id="scroll-pointer"]');

//---------------------page menu toggling---------------------------
function menuOpen(){
    const pageMenu = document.getElementById('page-menu');
    const pMenuList = document.getElementById('page-menu-list');
    const pMenuBtn = document.getElementById('page-menu-btn');

    pageMenu.style.width = "100%";
    pMenuList.style.display = "";
    pMenuList.style.right = "0";
    pMenuBtn.style.width = "56vw";
}

function menuClose(){
    const pageMenu = document.getElementById('page-menu');
    const pMenuList = document.getElementById('page-menu-list');
    const pMenuBtn = document.getElementById('page-menu-btn');

    pageMenu.style.width = "";
    pMenuList.style.display = "";
    pMenuList.style.right = "";
    pMenuBtn.style.width = "";
}

//-----------------------dark-Mode-----------------------------
if (localStorage.getItem('themeButton') === 'dark') {
    body.classList.add('dark-mode');
}

themeButton.addEventListener('click', () =>{
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')){
        localStorage.setItem('themeButton', 'dark')
    } else {
        localStorage.setItem('themeButton', 'light')
    }
});

//--------------------activate-page-jumper------------------
window.addEventListener('scroll', () => {
    scrllPntr.forEach(scrllPntr => {
        if (window.scrollY > 100) {
            scrGuiCont.style.pointerEvents = 'auto';
            scrllGuide.classList.add('turned-jumper');
            scrllPntr.classList.add('turned-jumper');

        } else {
            scrGuiCont.style.pointerEvents = '';
            scrllGuide.classList.remove('turned-jumper');
            scrllPntr.classList.remove('turned-jumper');            
        }
    });
    
}, {passive: true});