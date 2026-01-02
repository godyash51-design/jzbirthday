let current = 1;
function next(){
 document.getElementById("p"+current).classList.remove("active");
 current++;
 document.getElementById("p"+current).classList.add("active");
}
