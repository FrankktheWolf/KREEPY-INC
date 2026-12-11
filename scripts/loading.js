var timer;

function loadPage(){
    if (sessionStorage.getItem("loaderShown")){
        revealPage();
        return;
    }

    sessionStorage.setItem("loaderShown", "true");
    timer = setTimeout(revealPage, 3000); //showpage in 1000ms (1s)
    //window.addEventListener("load",revealPage);
}

function revealPage() {
    document.getElementById('loading-screen').style.display = "none";
    document.getElementById('page').style.display = "block";
   
}