var poducts = document.querySelectorAll("#products li")
var showCost =document.querySelector("#showCost")
var showProducts = document.querySelector("#showProducts")
var showButton = document.querySelector("#show")
var price = 0

poducts.forEach(function(item){
    item.onclick = function(){
    price += parseInt(item.getAttribute("price"))

    if(showProducts.innerHTML!=""){
        showButton.style.display = "block"
        showButton.style.width = "200px"
        showButton.style.hight = "40px"
        showButton.style.backgroundColor = "green"
        showButton.style.color ="white"
        showButton.style.fontSize = "18px"
    }
    

     showProducts.innerHTML+= item.textContent+" "
    }

})
showButton.onclick =function addPrice(){
    showCost.innerHTML = price
}



