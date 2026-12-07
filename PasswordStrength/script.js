const form = document.getElementById('form');
const span = document.getElementById('verdict');

form.addEventListener('submit', (e) => e.preventDefault());

form.addEventListener('input', (e) => {
    const val = e.target.value;

    if (val.length < 8 || val.includes(' ')) {
        span.textContent = "WEAK";
        span.style.color = "red";
        return;
    }

    let hasCap = false;
    let hasSmall = false;
    let hasNumber = false;
    let hasSpecial = false;

    for (let i = 0; i < val.length; i++) {
        const ele = val[i];
        if (ele >= 'A' && ele <= 'Z') hasCap = true;
        else if (ele >= 'a' && ele <= 'z') hasSmall = true;
        else if (ele >= '0' && ele <= '9') hasNumber = true;
        else hasSpecial = true;
    }

    if (hasCap && hasSmall && hasNumber && hasSpecial) {
        span.textContent = "STRONG";
        span.style.color = "green";
    } else {
        span.textContent = "WEAK";
        span.style.color = "red";
    }
});