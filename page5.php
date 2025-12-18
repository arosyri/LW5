<?php
$page_title = "Contacts - Lab Work #1";
$x_mark = "X: Contacts Page";
$y_mark = "Y: Korchova Karina, IM-34";

$menu = [
        "index.php" => "Home",
        "page2.php" => "About",
        "page3.php" => "Gallery",
        "page4.php" => "News",
        "page5.php" => "Contacts"
];

$current = basename($_SERVER['SCRIPT_NAME']);

$blocks = [
        2 => "Address:\nTokyo, Japan",
        3 => "Contact details:",
        4 => "Phone:\n+81 90 1234 5678",
        6 => "Email:\nkarina.korchova@gmail.com",
        7 => "Feel free to contact us"
];
?>

<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title><?= htmlspecialchars($page_title) ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <div class="grid">

        <div class="block-x"><h2><?= htmlspecialchars($x_mark) ?></h2></div>

        <div class="block-1">
            <nav>
                <ul class="menu">
                    <?php foreach ($menu as $file => $label): ?>
                        <li><a class="<?= $current === $file ? 'active' : '' ?>" href="<?= $file ?>"><?= htmlspecialchars($label) ?></a></li>
                    <?php endforeach; ?>
                </ul>
            </nav>
        </div>

        <div class="block-2"><p><?= nl2br(htmlspecialchars($blocks[2])) ?></p></div>
        <div class="block-3"><p><?= nl2br(htmlspecialchars($blocks[3])) ?></p></div>
        <div class="block-4"><p><?= nl2br(htmlspecialchars($blocks[4])) ?></p></div>
        <div "block-6"><p><?= nl2br(htmlspecialchars($blocks[6])) ?></p></div>

    <div class="block-5">
        <h2>Send us a message</h2>
        <form>
            <input type="text" placeholder="Your Name" required><br><br>
            <input type="email" placeholder="Your Email" required><br><br>
            <textarea placeholder="Your Message" rows="4"></textarea><br><br>
            <button type="submit">Send</button>
        </form>
    </div>

    <div class="block-7"><p><?= nl2br(htmlspecialchars($blocks[7])) ?></p></div>
    <div class="block-y"><strong><?= htmlspecialchars($y_mark) ?></strong></div>

</div>
</div>

</body>
</html>
