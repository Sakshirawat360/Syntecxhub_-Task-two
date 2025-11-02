const faqitems = document.querySelectorAll('.faq-item');
const searchInput = document.getElementById('search-1');

faqitems.forEach(item=>{
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', ()=>{
        item.classList.toggle('active');
    });
});

searchInput.addEventListener('input',  e=>{
const query = e.target.value.toLowerCase();
faqitems.forEach(item=>{
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(query) ? 'block' : 'none';
});
});








