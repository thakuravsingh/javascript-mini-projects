const comment = document.getElementById('comment');
const text = document.getElementById('text');
const word = document.getElementById('word');

comment.addEventListener('input', () => {
    const content = comment.value;
    const actual = content.trim();

    text.textContent = `Text Count : ${actual.length}`;

    const wordCount = actual === "" ? 0 : actual.split(/\s+/).length;
    word.textContent = `Word Count : ${wordCount}`;
});