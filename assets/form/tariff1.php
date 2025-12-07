<?php
    // Получение данных с формы:
    $name2 = htmlspecialchars($_POST['name2']);
    $tel2 = htmlspecialchars($_POST['tel2']);

    // Параметры для функции mail:
    $source = getenv('HTTP_REFERER');
    $subject = 'Заявка с сайта на тариф “Начальный”';
    $message = "Здравствуйте. Мой выбор - тариф “Начальный”. Прошу связаться для уточнения деталей.
        
        Имя: $name2
        Телефон: $tel2

        Заявка с сайта: $source
    ";
    $headers = 'From: leotoleo@yandex.ru' . "\r\n" .
    'Reply-To: leotoleo@yandex.ru' . "\r\n" .
    'X-Mailer: PHP/' . phpversion();

    // Отправка данных на почту:
    $success = mail("leotoleo@yandex.ru", $subject, $message, $headers);
    
?>