console.log("hiii");
const showalert = document.querySelector("[show-alert]");
if(showalert){
    //console.log(showalert)
    const timeleft = parseInt(showalert.getAttribute("data-timeset"));
    //console.log(timeleft)
    setTimeout(() => {
        showalert.classList.add("alert-hidden");
    }, timeleft);
}