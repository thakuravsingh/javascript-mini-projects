const op = document.getElementById('operations');
const res = document.getElementById('res');
const first = document.getElementById("first");
const second = document.getElementById("second");
op.addEventListener('click',(e)=>{
    const val1 = Number(first.value);
    const val2 = Number(second.value);
    if(e.target.id == "add") res.textContent = `Result is : ${val1+val2}`;
    else if(e.target.id == "minus") res.textContent = `Result is : ${val1-val2}`;
    else if(e.target.id == "multiply") res.textContent = `Result is : ${val1*val2}`;
    else if(e.target.id == "divide") res.textContent = `Result is : ${val1/val2}`;
    
})