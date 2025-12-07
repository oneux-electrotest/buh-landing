<?php
    // Получение данных с формы:
    $name = htmlspecialchars($_POST['name']);
    $tel = htmlspecialchars($_POST['tel']);
    $val = htmlspecialchars($_POST['val']);

    // Параметры для функции mail:
    $source = getenv('HTTP_REFERER');
    $subject = 'Первичная консультация';
    $message = "Здравствуйте. Нужна первичная консультация.
        
        Имя: $name
        Средство связи: $val
        Телефон: $tel

        Заявка с сайта: $source
    ";
    $headers = 'From: leotoleo@yandex.ru' . "\r\n" .
    'Reply-To: leotoleo@yandex.ru' . "\r\n" .
    'X-Mailer: PHP/' . phpversion();

    // Отправка данных на почту:
    $success = mail("leotoleo@yandex.ru", $subject, $message, $headers);
    
?>