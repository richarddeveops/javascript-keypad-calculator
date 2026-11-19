let array = [];
function press(value){
    array.push(value);
    document.getElementById("input").value = array.join("");
}