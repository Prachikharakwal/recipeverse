<!-- send_request.php -->
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $adminEmail = "prachiikharkwal@gmail.com"; // Replace with your email
    $name = htmlspecialchars($_POST['name']);
    $userEmail = htmlspecialchars($_POST['email']);
    $recipe = htmlspecialchars($_POST['recipe']);
    $message = htmlspecialchars($_POST['message']);

    $subject = "New Recipe Request: $recipe";
    $body = "You have received a new recipe request:\n\n" .
            "Name: $name\n" .
            "Email: $userEmail\n" .
            "Requested Recipe: $recipe\n" .
            "Message: $message";

    $headers = "From: $userEmail";

    if (mail($adminEmail, $subject, $body, $headers)) {
        echo "Request sent successfully!";
    } else {
        echo "Failed to send request. Please try again.";
    }
}
?>
