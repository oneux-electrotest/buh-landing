//слайдер услуг
var swiperService = new Swiper(".service-swiper", {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 30,
    // slidesPerGroup: 3,
    navigation: {
        nextEl: ".service-swiper-next",
        prevEl: ".service-swiper-prev",
    },
    pagination: {
        el: ".service-swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        320: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        1200: {
            slidesPerView: 3
        }
    }
});

//слайдер отзывов
var swiperService = new Swiper(".feedback-swiper", {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 30,
    initialSlide: 1,
    navigation: {
        nextEl: ".feedback-swiper-next",
        prevEl: ".feedback-swiper-prev",
    },
    pagination: {
        el: ".feedback-swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        320: {
            slidesPerView: 1
            
        },
        768: {
            slidesPerView: 1
        },
        992: {
            slidesPerView: 2,
            centeredSlides: true
        },
        1820: {
            slidesPerView: 3
        },
    }
});

//upgrade-select
function selPlaceholder(block) {
    var placeholder = block.find('.upgrade-select__placeholder'),
        select = block.find('select');
    placeholder.text(placeholder.attr('data-text') + select.find('option:selected').text());
}

$('.contact-form__upgrade-select').each(function () {
    selPlaceholder($(this));
});

$('.contact-form__upgrade-select select').on('change', function () {
    selPlaceholder($(this).closest('.contact-form__upgrade-select'));
});

//popup заказ обратного звонка
const modalCall = document.getElementById('wrap-call');
const modalThanks = document.getElementById('wrap-thanks');
const overlayCall = document.getElementById('overlay-call');
const overlayThanks = document.getElementById('overlay-thanks');
const closeCall = document.getElementById('close-call');
const closeThanks = document.getElementById('close-thanks');
const contentBlur = document.getElementById('content');
const body = document.body;
let openCall = document.querySelectorAll('.enter-call'); 

openCall.forEach((button) => { 
  button.addEventListener('click', (e) => { 
    e.preventDefault(); 
    modalCall.classList.add('active');
    contentBlur.classList.add('blur');
    body.classList.add('noscroll');
  })
});

closeModalEnter = () => {
    modalCall.classList.remove('active');
    contentBlur.classList.remove('blur');
    body.classList.remove('noscroll');
}

overlayCall.addEventListener('click', closeModalEnter);
closeCall.addEventListener('click', closeModalEnter);



$(document).ready(function() { 
    //открытие попап service-card  
	$(".open-modal").on("click", function() {
		let tab = $(this).attr('data-tab');
		let modal = $(this).attr('data-modal');
		$('.wrap-service-more').addClass('active');
		$('.'+tab+modal).addClass('active');
		$('body').toggleClass('noscroll');
	});
	$(".modal-service-card-more__close, .overlay-service-more").on("click", function() {
		$('.wrap-service-more').removeClass('active');
		$('.modal-window-service-more').removeClass('active');
		$('body').toggleClass('noscroll');
	});

    //открытие попап заявки на тариф
	$(".open-tariff").on("click", function() {
		let tabTariff = $(this).attr('data-tab');
		let modalTariff = $(this).attr('data-modal');
		$('.wrap-tariff').addClass('active');
		$('.'+tabTariff+modalTariff).addClass('active');
		$('body').toggleClass('noscroll');
        $('.content').addClass('blur');

	});
	$(".modal-tariff__close, .overlay-tariff").on("click", function() {
		$('.wrap-tariff').removeClass('active');
		$('.modal-window-tariff').removeClass('active');
		$('body').toggleClass('noscroll');
        $('.content').removeClass('blur');
	});

    //faq
    $('.questions-wrap__accordion > .accordion__item > .accordion__body').hide();
    
    $('.questions-wrap__accordion > .accordion__item').click(function() {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active").find(".accordion__body").slideUp();
        } else {
            $(".questions-wrap__accordion > .accordion__item.active .accordion__body").slideUp();
            $(".questions-wrap__accordion > .accordion__item.active").removeClass("active");
            $(this).addClass("active").find(".accordion__body").slideDown();
        }
        return false;
    });

    //закрытие окна благодарности
    $("#overlay-thanks, #close-thanks").on("click", function() {
		$('#wrap-thanks').removeClass('active');
	});

    //маска номера телефона
    let inputs = document.querySelectorAll('input[type="tel"]');

    $(inputs).mask("+7 (999) 999-99-99");
    
    // кнопка гамбурег меню
    $(function () {
        $('#nav-icon').click(function () {
          $(this).toggleClass('open');
        });
    });

    

});


// menu-hamburger
const hamb = document.querySelector("#nav-icon");
const popup = document.querySelector("#popup");

// При клике на иконку hamb вызываем ф-ию hambHandler
hamb.addEventListener("click", hambHandler);

// Выполняем действия при клике ..
function hambHandler(e) {
  e.preventDefault();
  // Переключаем стили элементов при клике
  popup.classList.toggle("open");
  hamb.classList.toggle("active");
  body.classList.toggle("noscroll");
  renderPopup();
}

// Здесь мы рендерим элементы в наш попап
function renderPopup() {
  popup.appendChild(menu);
}

// Код для закрытия меню при нажатии на ссылку
const links = Array.from(menu.children);

// Для каждого элемента меню при клике вызываем ф-ию
links.forEach((link) => {
  link.addEventListener("click", closeOnClick);
});

// Закрытие попапа при клике на меню
function closeOnClick() {
  popup.classList.remove("open");
  hamb.classList.remove("active");
  hamb.classList.toggle("open");
  body.classList.remove("noscroll");
}

