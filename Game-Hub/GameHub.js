let a = document.getElementById("inputBar");
a.addEventListener("keyup",function(e){
    if(e.key==="Enter"){
        let query = a.value.toLowerCase();
        if(query.includes("game 1" || "game1")){
            document.getElementById("game1").scrollIntoView({behavior:"smooth"});
        }
        else if(query.includes("game 2" || "game2")){
             document.getElementById("game2").scrollIntoView({behavior:"smooth"});
         }
         else if(query.includes("game 3" || "game3")){
             document.getElementById("game3").scrollIntoView({behavior:"smooth"});
         }
         else if(query.includes("game 4" || "game4")){
             document.getElementById("game4").scrollIntoView({behavior:"smooth"});
         }else if(query.includes("game 5" || "game5")){
             document.getElementById("game5").scrollIntoView({behavior:"smooth"});
         }
         else{
             alert("Game not found");
         }

    }
});

// jab koi play link pe click karega to section ID save karo 
function saveAndGo(sectionId){
    sessionStorage.setItem("returnTo",sectionId);
}

// jab page dobara load ho (game se wapas aaye). to wapas scroll karo 
window.addEventListener("DOMContentLoaded",function(){
    let backTo = 
    sessionStorage.getItem("returnTo");
    if(backTo){
        document.getElementById(backTo).scrollIntoView({behavior:"smooth"});

        this.sessionStorage.removeItem("returnTo"); // ek baar ke baad clear 
    }
});

