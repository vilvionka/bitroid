const swiper = new Swiper('.swiper-keys', {
  slidesPerView: "auto",
  centeredSlides: false,
  loop: true,
  spaceBetween: 16,
  pagination: {
    el: '.swiper-pagination-keys',
    clickable: true,
  },
  navigation: {
    nextEl: ".keys__arrow-right--k",
    prevEl: ".keys__arrow-left--k",
  },

  // Добавляем адаптив:
  breakpoints: {
    900: {
      slidesPerView: 3,
      centeredSlides: true,
      loop: true,
      spaceBetween: 20,
    },
    525:{
      slidesPerView: 2,
      centeredSlides: false,
      spaceBetween: 16,
    }
  }
});


document.querySelectorAll('.faq-accordion__item-head').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.closest('.faq-accordion__item');
    item.classList.toggle('open');

    const content = item.querySelector('.faq-accordion__item-body');

    if (item.classList.contains('open')) {
      content.style.maxHeight = content.scrollHeight + "px";
    } else {
      content.style.maxHeight = null;
    }
  });
});

const firstItem = document.querySelector('.faq-accordion__item');
if (firstItem) {
  firstItem.classList.add('open');
  const firstBody = firstItem.querySelector('.faq-accordion__item-body');
  firstBody.style.maxHeight = firstBody.scrollHeight + "px";
}

const phoneInputs = document.querySelectorAll('input[data-tel-input]');

phoneInputs.forEach(input => {
    input.addEventListener('input', (e) => {
        let value = input.value.replace(/\D/g, ''); // Удаляем всё, кроме цифр
        let formattedValue = "";

        if (!value) return input.value = "";

        // Если первая цифра 7 или 8, начинаем с +7
        if (["7", "8", "9"].indexOf(value[0]) > -1) {
            if (value[0] === "9") value = "7" + value;
            let firstSymbols = (value[0] === "8") ? "8" : "+7";
            formattedValue = firstSymbols + " ";
            
            if (value.length > 1) {
                formattedValue += "(" + value.substring(1, 4);
            }
            if (value.length >= 5) {
                formattedValue += ") " + value.substring(4, 7);
            }
            if (value.length >= 8) {
                formattedValue += "-" + value.substring(7, 9);
            }
            if (value.length >= 10) {
                formattedValue += "-" + value.substring(9, 11);
            }
        } else {
            // Для иностранных номеров просто разрешаем ввод до 15 цифр
            formattedValue = "+" + value.substring(0, 16);
        }
        input.value = formattedValue;
    });

    // Удаление первого символа
    input.addEventListener('keydown', (e) => {
        if (e.keyCode === 8 && input.value.replace(/\D/g, '').length === 1) {
            input.value = "";
        }
    });
});


