<?php
    // Получение данных с формы:
    $name3 = htmlspecialchars($_POST['name3']);
    $tel3 = htmlspecialchars($_POST['tel3']);

    // Параметры для функции mail:
    $source = getenv('HTTP_REFERER');
    $subject = 'Заявка с сайта на тариф “Стандарт”';
    $message = "Здравствуйте. Мой выбор - тариф “Стандарт”. Прошу связаться для уточнения деталей.
        
        Имя: $name3
        Телефон: $tel3

        Заявка с сайта: $source
    ";
    $headers = 'From: leotoleo@yandex.ru' . "\r\n" .
    'Reply-To: leotoleo@yandex.ru' . "\r\n" .
    'X-Mailer: PHP/' . phpversion();

    // Отправка данных на почту:
    $success = mail("leotoleo@yandex.ru", $subject, $message, $headers);
    
?>