let array = [];
function press(value){
    array.push(value);
    document.getElementById("input").value = array.join("");
}

function calculate(){
    eval(array.join(""))
    array[String (eval(array.join("")))]
    document.getElementById('input').value = eval(array.join(""));
    document.getElementById('input') = '';
}
function clearInput(){
    array = [];
    document.getElementById("input").value = "";
}
function backspace(){
    array.pop();
    document.getElementById("input").value = array.join("");
}

    function clearInput(){
        array = [];
        document.getElementById("input").value = "";
    }