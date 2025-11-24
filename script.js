const letterImage = document.getElementById('letterImage');
const letterTransition = document.getElementById('letterTransition');
const letterContent = document.getElementById('letterContent');
const closeBtn = document.getElementById('closeBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentPageSpan = document.getElementById('currentPage');
const totalPagesSpan = document.getElementById('totalPages');

let currentPage = 1;
const totalPages = 6;

totalPagesSpan.textContent = totalPages;

function showPage(pageNumber) {
    const pages = document.querySelectorAll('.letter-page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.querySelector(`.letter-page[data-page="${pageNumber}"]`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    currentPage = pageNumber;
    currentPageSpan.textContent = currentPage;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        showPage(currentPage + 1);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        showPage(currentPage - 1);
    }
});

letterImage.addEventListener('click', () => {
    letterImage.classList.add('clicked');
    
    const kuromiStamp = document.querySelector('.kuromi-stamp');
    if (kuromiStamp) {
        kuromiStamp.style.animation = 'stampFade 0.5s ease forwards';
    }
    
    setTimeout(() => {
        letterImage.style.display = 'none';
        letterTransition.style.display = 'block';
        letterTransition.classList.add('letter-transition');
    }, 500);
    
    setTimeout(() => {
        letterTransition.style.display = 'none';
        letterContent.style.display = '';
        letterContent.classList.add('show');
        showPage(1);
    }, 1100);
});

closeBtn.addEventListener('click', () => {
    letterContent.classList.remove('show');
    
    setTimeout(() => {
        letterImage.style.display = 'block';
        letterImage.classList.remove('clicked');
        letterTransition.style.display = 'none';
        letterTransition.classList.remove('letter-transition');
        letterContent.style.display = 'none';
        const kuromiStamp = document.querySelector('.kuromi-stamp');
        if (kuromiStamp) {
            kuromiStamp.style.animation = 'none';
            kuromiStamp.style.opacity = '1';
            kuromiStamp.style.transform = 'rotate(-15deg)';
        }
        showPage(1);
    }, 500);
});

letterContent.addEventListener('click', (e) => {
    if (e.target === letterContent) {
        closeBtn.click();
    }
});

document.addEventListener('keydown', (e) => {
    if (letterContent.classList.contains('show')) {
        if (e.key === 'Escape') {
            closeBtn.click();
        } else if (e.key === 'ArrowLeft' && currentPage > 1) {
            showPage(currentPage - 1);
        } else if (e.key === 'ArrowRight' && currentPage < totalPages) {
            showPage(currentPage + 1);
        }
    }
});

