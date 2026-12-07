const root = document.getElementById('root');
const body = document.getElementById('grand');
root.addEventListener('click',(e)=>{
    body.style.backgroundColor = e.target.id;
});