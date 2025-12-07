<?php
    // Получение данных с формы:
    $name5 = htmlspecialchars($_POST['name5']);
    $tel5 = htmlspecialchars($_POST['tel5']);

    // Параметры для функции mail:
    $source = getenv('HTTP_REFERER');
    $subject = 'Заявка с сайта на тариф “Индивидуальный”';
    $message = "Здравствуйте. Мой выбор - тариф “Индивидуальный”. Прошу связаться для уточнения деталей.
        
        Имя: $name5
        Телефон: $tel5

        Заявка с сайта: $source
    ";
    $headers = 'From: leotoleo@yandex.ru' . "\r\n" .
    'Reply-To: leotoleo@yandex.ru' . "\r\n" .
    'X-Mailer: PHP/' . phpversion();

    // Отправка данных на почту:
    $success = mail("leotoleo@yandex.ru", $subject, $message, $headers);
    
?>