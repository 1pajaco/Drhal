<?php
$score = $_POST['score'];
$file = fopen('score.txt', 'a'); // Open the file in append mode
fwrite($file, 'Score: ' . $score . PHP_EOL); // Append the new score with a new line
fclose($file);
?>