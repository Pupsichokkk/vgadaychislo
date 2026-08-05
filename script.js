console.clear()
let x = Math.floor(Math.random()*10)
let k=3
let btn = document.querySelector("button")
btn.addEventListener("click", function (){
    let n = + document.querySelector("input").value
    k--
    if (x==n){
      alert("ВИ ПЕРЕМОГЛИ")
      
    }
    else if (x>n){
      if(k==0){
        alert("ВИ ПРОГРАЛИ",x)
      }
      else{
      alert("ЗАГАДАНЕ ЧИСЛО БІЛЬШЕ")
      }
    }
    else if(x<n){
      if(k==0){
        alert("ВИ ПРОГРАЛИ",x)
      }
      else{
        alert("ЗАГАДАНЕ ЧИСЛО МЕНШЕ")}
      
    }
})