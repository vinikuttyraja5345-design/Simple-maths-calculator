

function addition()
{
  
    let t1 =Number( document.getElementById('t1').value)
    let t2 =Number(document.getElementById('t2').value)
    document.getElementById('t3').value= t1+t2

}

function subtraction()
{
  
    let t1 =Number(document.getElementById('t1').value)
    let t2 = Number(document.getElementById('t2').value)
    document.getElementById('t3').value= t1-t2

}

function mult()
{
  
    let t1 = Number(document.getElementById('t1').value)
    let t2 = Number(document.getElementById('t2').value)
    document.getElementById('t3').value= t1*t2

}
function div()
{
  
    let t1 =Number(document.getElementById('t1').value)
    let t2 =Number(document.getElementById('t2').value)
    document.getElementById('t3').value= t1/t2

}
function reset(){
    
    document.getElementById('t1').value = "";
     document.getElementById('t2').value = "";
      document.getElementById('t3').value = "";



}
