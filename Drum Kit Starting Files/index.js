/* document.querySelector("button .w").addEventListener("click", function handleClick() {
    alert("I got clicked");
}
);
*/

var numberOfDrumButtons = document.querySelectorAll("button .drum").length;

for ( i = 0; i < numberOfDrumButtons; i++) {
document.querySelector("button .drum")[i].addEventListener("click", function() {
    alert("I got clicked");
});

};





