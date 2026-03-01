var ul = document.getElementById("list-container");
var input = document.getElementById("input");
var check=document.getElementById("check")

function add()
{
    if (input.value === ""){
        alert("Enter the text");
        return;
    }
    var listitem = document.createElement("li");
    listitem.innerHTML = input.value + "<button class='del' onclick='deleteitem(event)'>Delete</button>";
    ul.append(listitem);
    input.value = "";
}

function deleteitem(event)
{
    event.target.parentElement.remove()
}
