//Contact Form
const form = document.querySelector("form");
const fullName = document.querySelector("#name");
const email = document.querySelector('#email');
const message = document.querySelector('#message');


// Opens the visitor's own mail app with the message filled in, so no password is needed here
function sendEmail() {
    const subject = `Message from ${fullName.value}`;
    const body = `${message.value}\n\n${fullName.value}\n${email.value}`;
    window.location.href = `mailto:robwilsoncaldoza@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendEmail();
})


// on a phone only one side of the open book fits, so the book slides between them
const wrapper = document.querySelector('.wrapper');

function showSide(side) {
    wrapper.dataset.side = side;
}

document.querySelectorAll('.nextprev-btn.peek').forEach((el) => {
    el.onclick = () => showSide(el.dataset.side);
})


// turn pages when click next or prev button
const pageTurnBtn = document.querySelectorAll('.nextprev-btn:not(.peek)');

pageTurnBtn.forEach((el, index) => {
    el.onclick = () => {
        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId)

        if (pageTurn.classList.contains('turn')) {
            pageTurn.classList.remove('turn');
            showSide('right');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 - index;
            }, 500)
        } else {
            pageTurn.classList.add('turn');
            showSide('left');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 + index;
            }, 500)
        }
    }
})


// contact me button when click
const pages = document.querySelectorAll('.book-page.page-right');
const contactMeBtn = document.querySelector('.btn.contact-me');

contactMeBtn.onclick = (e) => {
    e.preventDefault();
    pages.forEach((page, index) => {
        setTimeout(() => {
            page.classList.add('turn');

            setTimeout(() => {
                page.style.zIndex = 20 + index;
            }, 500)
        }, (index + 1) * 200 + 100)
    })
}


// create reverse index function
let totalPages = pages.length;

let pageNumber = 0;

function reverseIndex() {
    pageNumber--;
    if (pageNumber < 0) {
        pageNumber = totalPages - 1;
    }
}

// back profile button when click

const backProfileBtn = document.querySelector('.back-profile');

backProfileBtn.onclick = (e) => {
    e.preventDefault();
    showSide('left');
    pages.forEach((_, index) => {
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].classList.remove('turn');
            setTimeout(() => {
                reverseIndex();
                pages[pageNumber].style.zIndex = 10 + index;
            }, 500)
        }, (index + 1) * 200 + 100)
    })
}


// opening animation
const coverRight = document.querySelector('.cover.cover-right');
const pageLeft = document.querySelector('.book-page.page-left');

//opening animation (cover right animation)
setTimeout(() => {
    coverRight.classList.add('turn');
    showSide('left');
}, 2100)

setTimeout(() => {
        coverRight.style.zIndex = -1;
    }, 2800)
    // opening animation (page left  or profile page animation)
setTimeout(() => {

    pageLeft.style.zIndex = 20;
}, 3200)

// opening animation (all page right animation)

pages.forEach((_, index) => {
    setTimeout(() => {
        reverseIndex();
        pages[pageNumber].classList.remove('turn');
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].style.zIndex = 10 + index;
        }, 500)
    }, (index + 1) * 200 + 2100)
})


// the arrows also work with the keyboard
document.querySelectorAll('.nextprev-btn').forEach((el) => {
    const back = el.classList.contains('back');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', back ? 'Previous page' : 'Next page');
    el.tabIndex = 0;
    el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            el.click();
        }
    });
})
