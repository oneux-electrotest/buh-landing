<?php
    // Получение данных с формы:
    $name1 = htmlspecialchars($_POST['name1']);
    $tel1 = htmlspecialchars($_POST['tel1']);

    // Параметры для функции mail:
    $source = getenv('HTTP_REFERER');
    $subject = 'Обратный звонок';
    $message = "Здравствуйте. Перезвоните мне, у меня остались вопросы.
        
        Имя: $name1
        Телефон: $tel1

        Заявка с сайта: $source
    ";
    $headers = 'From: leotoleo@yandex.ru' . "\r\n" .
    'Reply-To: leotoleo@yandex.ru' . "\r\n" .
    'X-Mailer: PHP/' . phpversion();

    // Отправка данных на почту:
    $success = mail("leotoleo@yandex.ru", $subject, $message, $headers);
    
?>