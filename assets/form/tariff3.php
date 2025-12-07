<?php
    // Получение данных с формы:
    $name4 = htmlspecialchars($_POST['name4']);
    $tel4 = htmlspecialchars($_POST['tel4']);

    // Параметры для функции mail:
    $source = getenv('HTTP_REFERER');
    $subject = 'Заявка с сайта на тариф “Профессиональный”';
    $message = "Здравствуйте. Мой выбор - тариф “Профессиональный”. Прошу связаться для уточнения деталей.
        
        Имя: $name4
        Телефон: $tel4

        Заявка с сайта: $source
    ";
    $headers = 'From: leotoleo@yandex.ru' . "\r\n" .
    'Reply-To: leotoleo@yandex.ru' . "\r\n" .
    'X-Mailer: PHP/' . phpversion();

    // Отправка данных на почту:
    $success = mail("leotoleo@yandex.ru", $subject, $message, $headers);
    
?>