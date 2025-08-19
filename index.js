// document.querySelectorAll("button")[0].addEventListener("click", buttonClick);
// document.querySelectorAll("button")[1].addEventListener("click", buttonClick);
// document.querySelectorAll("button")[2].addEventListener("click", buttonClick);
// document.querySelectorAll("button")[3].addEventListener("click", buttonClick);
// document.querySelectorAll("button")[4].addEventListener("click", buttonClick);
// document.querySelectorAll("button")[5].addEventListener("click", buttonClick);
// document.querySelectorAll("button")[6].addEventListener("click", buttonClick);

for (var i = 0 ; i<document.querySelectorAll(".drum").length ; i++) {
    document.querySelectorAll("button")[i].addEventListener("click", function (){
    var buttonInnerHTML = this.innerHTML;
    sound(buttonInnerHTML);
    annimation(buttonInnerHTML);
});
}


document.addEventListener("keypress", function (event){
    sound(event.key);
    annimation(event.key);
}
);


function sound(key){
    switch (key) {
        case "w":
            var crash = new Audio("sounds/crash.mp3");
            crash.play();
            break;
        case "a":
            var kick_bass = new Audio("sounds/kick-bass.mp3");
            kick_bass.play();
            break;
        case "s":
            var snare = new Audio("sounds/snare.mp3");
            snare.play();
            break;
        case "d":
            var tom1 = new Audio("sounds/tom-1.mp3");
            tom1.play();
            break;
        case "j":
            var tom2 = new Audio("sounds/tom-2.mp3");
            tom2.play();
            break;
        case "k":
            var tom3 = new Audio("sounds/tom-3.mp3");
            tom3.play();
            break;
        case "l":
            var tom4 = new Audio("sounds/tom-4.mp3");
            tom4.play();
            break;      
        default:
            console.log(key)
            break;
    }
}

function annimation(key){
    document.querySelector("."+key).classList.add("pressed");
    setTimeout(function (){
    document.querySelector("."+key).classList.remove("pressed");
    }, 100);  

}





// step 1 add event listen to all the buttons 
// document.querySelectorAll("button")[0].addEventListener("click" ,buttonClick);

//step 2: 
// couple the event lister to trigger a function
// function buttonClick(){}

//step3:
//test if all the button have event lister by using an alert function 
// function buttonClick(){
// alert("i got clicked")
// }

// step4:
// once step 3 success add a sample sound and replace the alert above to see 
// function buttonClick(){
// var audio = new Audio("sounds/tom-1.mp3");
//     audio.play();
// }

// step5:
// then we need to use this property to check the propert which was clicked
//var buttonInnerHTML = this.innerHTML;

// step6:
// then use the switch function and add associated sounds to each switch conditions as above

//step 7 
//add a key press listner to whole page and then assosiate with a sound

//step 8 
// all the sound will be moved to a new function and these will be called into two function

//step 9
//add animation function and couple it to other function