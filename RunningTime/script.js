const real = document.getElementById('realTime');
setInterval(()=>{
    let tot = new Date();
    let now = tot.toLocaleString();
    real.textContent = now;
},1000)