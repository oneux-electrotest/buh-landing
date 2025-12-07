
//Валидация и отправка формы
$(document).ready(function () {
    $('[data-submit]').on('click', function (e) {
        e.preventDefault();   //отменяет стандартную функцию кнопки
        $(this).parent('form').submit();
    })
    $.validator.addMethod(
        "regex",
        function (value, element, regexp) {
            var re = new RegExp(regexp);
            return this.optional(element) || re.test(value);
        },
        "Поле должно быть заполненным"
    );

    // Функция валидации и вывода сообщений
    function valEl(el) {
        el.validate({
            rules: {
                tel: {
                    required: true,
                    regex: '^([\+]+)*[0-9\x20\x28\x29\-]{5,20}$'
                },
                name: {
                    required: true
                }
            },
            messages: {
                tel: {
                    required: 'Поле обязательно для заполнения',
                    regex: 'Телефон может содержать символы + - ()'
                },
                tel1: {
                    required: 'Поле обязательно для заполнения',
                    regex: 'Телефон может содержать символы + - ()'
                },
                tel2: {
                    required: 'Поле обязательно для заполнения',
                    regex: 'Телефон может содержать символы + - ()'
                },
                tel3: {
                    required: 'Поле обязательно для заполнения',
                    regex: 'Телефон может содержать символы + - ()'
                },
                tel4: {
                    required: 'Поле обязательно для заполнения',
                    regex: 'Телефон может содержать символы + - ()'
                },
                tel5: {
                    required: 'Поле обязательно для заполнения',
                    regex: 'Телефон может содержать символы + - ()'
                },
                name: {
                    required: 'Поле обязательно для заполнения',
                },
                name1: {
                    required: 'Поле обязательно для заполнения',
                },
                name2: {
                    required: 'Поле обязательно для заполнения',
                },
                name3: {
                    required: 'Поле обязательно для заполнения',
                },
                name4: {
                    required: 'Поле обязательно для заполнения',
                },
                name5: {
                    required: 'Поле обязательно для заполнения',
                }
            },


            submitHandler: function (form) {

                let $form = $(form);
                let $formId = $(form).attr('id');
                switch ($formId) {
                    case 'form-consultation':
                        $.ajax({
                            type: 'POST',
                            url: $form.attr('action'),
                            data: $form.serialize()
                        })
                            .done(function () {
                                console.log('Success1');
                                setTimeout(function () {
                                    $("#wrap-thanks").addClass("active");
                                    $(".content").addClass("blur");
                                    $("body").addClass("noscroll");
                                    $form.trigger('reset');
                                }, 1000);
                                setTimeout(function () {
                                    $("#wrap-thanks").removeClass("active");
                                    $(".content").removeClass("blur");
                                    $("body").removeClass("noscroll");
                                }, 5000);
                            })
                            .fail(function () {
                                console.log('Fail');
                            })
                        break;
                    case 'form-callback':
                        $.ajax({
                            type: 'POST',
                            url: $form.attr('action'),
                            data: $form.serialize()
                        })
                            .done(function () {
                                console.log('Success2');
                                setTimeout(function () {
                                    $form.trigger('reset');
                                    $("#wrap-call").removeClass("active");
                                }, 1000);
                                setTimeout(function () {
                                    $("#wrap-thanks").addClass("active");
                                }, 1200);
                                setTimeout(function () {
                                    $("#wrap-thanks").removeClass("active");
                                    $(".content").removeClass("blur");
                                    $("body").removeClass("noscroll");
                                }, 5000);
                            })
                            .fail(function () {
                                console.log('Fail');
                            })
                        break;
                    case 'form-tariff1':
                        $.ajax({
                            type: 'POST',
                            url: $form.attr('action'),
                            data: $form.serialize()
                        })
                            .done(function () {
                                console.log('Success3');
                                setTimeout(function () {
                                    $form.trigger('reset');
                                    $(".wrap-tariff").removeClass("active");
                                }, 1000);
                                setTimeout(function () {
                                    $("#wrap-thanks").addClass("active");
                                }, 1200);
                                setTimeout(function () {
                                    $("#wrap-thanks").removeClass("active");
                                    $(".content").removeClass("blur");
                                    $("body").removeClass("noscroll");
                                }, 5000);
                            })
                            .fail(function () {
                                console.log('Fail');
                            })
                        break;
                    case 'form-tariff2':
                        $.ajax({
                            type: 'POST',
                            url: $form.attr('action'),
                            data: $form.serialize()
                        })
                            .done(function () {
                                console.log('Success4');
                                setTimeout(function () {
                                    $form.trigger('reset');
                                    $(".wrap-tariff").removeClass("active");
                                }, 1000);
                                setTimeout(function () {
                                    $("#wrap-thanks").addClass("active");
                                }, 1200);
                                setTimeout(function () {
                                    $("#wrap-thanks").removeClass("active");
                                    $(".content").removeClass("blur");
                                    $("body").removeClass("noscroll");
                                }, 5000);
                            })
                            .fail(function () {
                                console.log('Fail');
                            })
                        break;
                    case 'form-tariff3':
                        $.ajax({
                            type: 'POST',
                            url: $form.attr('action'),
                            data: $form.serialize()
                        })
                            .done(function () {
                                console.log('Success5');
                                setTimeout(function () {
                                    $form.trigger('reset');
                                    $(".wrap-tariff").removeClass("active");
                                }, 1000);
                                setTimeout(function () {
                                    $("#wrap-thanks").addClass("active");
                                }, 1200);
                                setTimeout(function () {
                                    $("#wrap-thanks").removeClass("active");
                                    $(".content").removeClass("blur");
                                    $("body").removeClass("noscroll");
                                }, 5000);
                            })
                            .fail(function () {
                                console.log('Fail');
                            })
                        break;
                    case 'form-tariff4':
                        $.ajax({
                            type: 'POST',
                            url: $form.attr('action'),
                            data: $form.serialize()
                        })
                            .done(function () {
                                console.log('Success6');
                                setTimeout(function () {
                                    $form.trigger('reset');
                                    $(".wrap-tariff").removeClass("active");
                                }, 1000);
                                setTimeout(function () {
                                    $("#wrap-thanks").addClass("active");
                                }, 1200);
                                setTimeout(function () {
                                    $("#wrap-thanks").removeClass("active");
                                    $(".content").removeClass("blur");
                                    $("body").removeClass("noscroll");
                                }, 5000);
                            })
                            .fail(function () {
                                console.log('Fail');
                            })
                        break;

                }
                return false;
            }
        })
    }

    // Запускаем механизм валидации форм, если у них есть класс .js-form
    $('.js-form').each(function () {
        valEl($(this));
    });

});