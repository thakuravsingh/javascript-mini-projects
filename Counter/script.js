const inc = document.getElementById('inc');
const dec = document.getElementById('dec');
const reset = document.getElementById('reset');
const ele = document.getElementById('count');

let count = 0;
inc.addEventListener('click',()=>{
    count++;
    ele.textContent = `Count is : ${count}`;
});


dec.addEventListener('click',()=>{
    count--;
    if(count < 0){
        count = 0;
        return;
    }
    ele.textContent = `Count is : ${count}`;
});

reset.addEventListener('click',()=>{
    count = 0;
    ele.textContent = `Count is : ${count}`;
});