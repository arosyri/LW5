<?php
$page_title = "About - Lab Work #1";
$x_mark = "X: About Page";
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
        2 => "Short fact list:\n• HTML structure\n• CSS Grid\n• PHP variables\n• Dynamic Menu",
        3 => "Block 3 text: About the topic.",
        4 => "Block 4 text: Descriptive text about the project.",
        6 => "PHP is used to generate dynamic content.",
        7 => "Footer area for anything important."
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

        <div class="block-x">
            <h2><?= htmlspecialchars($x_mark) ?></h2>
        </div>

        <div class="block-1">
            <nav>
                <ul class="menu">
                    <?php foreach ($menu as $file => $label): ?>
                        <li><a class="<?= $current === $file ? 'active' : '' ?>" href="<?= $file ?>"><?= htmlspecialchars($label) ?></a></li>
                    <?php endforeach; ?>
                </ul>
            </nav>
        </div>

        <div class="block-2">
            <p><?= nl2br(htmlspecialchars($blocks[2])) ?></p>
        </div>

        <div class="block-3">
            <p><?= nl2br(htmlspecialchars($blocks[3])) ?></p>
        </div>

        <div class="block-4">
            <p><?= nl2br(htmlspecialchars($blocks[4])) ?></p>
        </div>

        <div class="block-6">
            <p><?= nl2br(htmlspecialchars($blocks[6])) ?></p>
        </div>

        <div class="block-5">
            <h2>About This Project</h2>
            <p>This website is built using PHP, HTML, and CSS. It demonstrates:</p>
            <ul>
                <li>Dynamic content generated from PHP arrays</li>
                <li>Navigation menu with active link highlighting</li>
                <li>Multi-page website structure</li>
                <li>Layout built with CSS Grid based on Variant 8</li>
            </ul>
        </div>

        <div class="block-7">
            <p><?= nl2br(htmlspecialchars($blocks[7])) ?></p>
        </div>

        <div class="block-y">
            <strong><?= htmlspecialchars($y_mark) ?></strong>
        </div>

    </div>
</div>

</body>
</html>
