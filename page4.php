<?php
$page_title = "News - Lab Work #1";
$x_mark = "X: News Page";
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
        2 => "Latest headlines summary:",
        3 => "Block 3: Upcoming events or updates.",
        4 => "Block 4: Japan or tech-related news.",
        6 => "Updated weekly.",
        7 => "News sources may vary."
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

        <div class="block-2"><p><?= nl2br(htmlspecialchars($blocks[2])) ?></p></div>
        <div class="block-3"><p><?= nl2br(htmlspecialchars($blocks[3])) ?></p></div>
        <div class="block-4"><p><?= nl2br(htmlspecialchars($blocks[4])) ?></p></div>
        <div class="block-6"><p><?= nl2br(htmlspecialchars($blocks[6])) ?></p></div>

        <div class="block-5">
            <h2>News</h2>
            <article>
                <h3>Japan Innovation & Technology</h3>
                <p>Japan continues to advance in robotics, AI, and engineering fields.</p>
            </article>
            <hr>
            <article>
                <h3>Cultural News</h3>
                <p>Traditional Japanese events continue to attract tourists from all over the world.</p>
            </article>

            <p style="margin-top:12px;color:#555;">
                Toasts viewer (will show toasts from server, polling every 3 seconds). Toasts appear top-right.
            </p>
        </div>

        <div class="block-7"><p><?= nl2br(htmlspecialchars($blocks[7])) ?></p></div>
        <div class="block-y"><strong><?= htmlspecialchars($y_mark) ?></strong></div>

    </div>
</div>

</body>
</html>
