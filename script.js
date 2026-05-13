const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next')

const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dot')

const numberIndicator = document.querySelector('.numbers')

let active = 0
const total = items.length

let timer

// FUNÇÃO UPDATE
function update(direction) {

    // REMOVE ACTIVE
    document.querySelector('.item.active')
        .classList.remove('active')

    document.querySelector('.dot.active')
        .classList.remove('active')

    // NEXT
    if (direction > 0) {

        active++

        if (active >= total) {
            active = 0
        }

    }

    // PREV
    else if (direction < 0) {

        active--

        if (active < 0) {
            active = total - 1
        }

    }

    // ADD ACTIVE
    items[active].classList.add('active')
    dots[active].classList.add('active')

    // UPDATE NUMBER
    numberIndicator.textContent =
        String(active + 1).padStart(2, '0')
}

// AUTOPLAY
function startTimer() {

    clearInterval(timer)

    timer = setInterval(() => {
        update(1)
    }, 5000)

}

// START
startTimer()

// BOTÃO PREV
prevButton.addEventListener('click', () => {

    update(-1)

    startTimer()

})

// BOTÃO NEXT
nextButton.addEventListener('click', () => {

    update(1)

    startTimer()

})