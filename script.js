
// Лабораторная работа № 10
// Тема: Работа с библиотекой jQuery

// Ожидаем готовности DOM перед выполнением кода
$(document).ready(function () {


    // =========================================
    // ЗАДАНИЕ 1. СЕЛЕКТОРЫ И МАНИПУЛЯЦИИ
    // =========================================

    $("#changeListBtn").click(function () {

        // Изменяем текст заголовка H1.
        // Заголовок вкладки браузера (title) не изменяется.
        $("#pageTitle").text("Работа с библиотекой jQuery");


        // :even выбирает элементы с индексами 0, 2, 4...
        // :odd выбирает элементы с индексами 1, 3, 5...
        // Индексация jQuery начинается с нуля.
        // Поэтому первый элемент имеет индекс 0 и считается чётным.

        // Удаляем старые классы
        $("#taskList li").removeClass("even-row odd-row");

        // Чётные элементы окрашиваем в серый цвет
        $("#taskList li:even").addClass("even-row");

        // Нечётные элементы оставляем белыми
        $("#taskList li:odd").addClass("odd-row");


        // Проверяем, добавлен ли уже новый пункт
        if ($("#taskList li").filter(function () {
            return $(this).text() === "Изучить jQuery";
        }).length === 0) {

            // Добавляем новый пункт в конец списка
            $("#taskList").append(
                $("<li>").text("Изучить jQuery")
            );

        }


        // Повторно распределяем цвета с учётом нового элемента
        $("#taskList li").removeClass("even-row odd-row");

        $("#taskList li:even").addClass("even-row");
        $("#taskList li:odd").addClass("odd-row");

    });



    // =========================================
    // ЗАДАНИЕ 2. СОБЫТИЯ И ФОРМЫ
    // =========================================


    // Событие blur — потеря фокуса полем имени
    $("#name").blur(function () {

        // Получаем имя и удаляем лишние пробелы
        let name = $(this).val().trim();

        if (name === "") {

            // Если имя пустое — добавляем красную рамку
            $(this).addClass("error");

        } else {

            // Если имя заполнено — убираем красную рамку
            $(this).removeClass("error");

        }

    });



    // Обработка отправки формы
    $("#userForm").submit(function (event) {

        // Отменяем стандартную отправку формы
        // и перезагрузку страницы
        event.preventDefault();

        // Получаем введённое имя
        let name = $("#name").val().trim();

        // Удаляем предыдущее сообщение
        $("#result")
            .stop(true, true)
            .hide()
            .removeClass("success-message error-message");


        if (name === "") {

            // Подсвечиваем поле красной рамкой
            $("#name").addClass("error");

            // Выводим сообщение об ошибке
            $("#result")
                .addClass("error-message")
                .text("Ошибка: пожалуйста, введите ваше имя.")
                .fadeIn(300);

        } else {

            // Убираем подсветку ошибки
            $("#name").removeClass("error");

            // Выводим приветствие
            $("#result")
                .addClass("success-message")
                .text("Привет, " + name + "!")
                .fadeIn(300);

        }

    });

});
