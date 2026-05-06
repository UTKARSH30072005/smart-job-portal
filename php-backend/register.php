<?php
include 'db.php';

$name = $_POST['name'];
$email = $_POST['email'];
$password = $_POST['password'];
$skills = $_POST['skills'];
$role = $_POST['role'];

$sql = "INSERT INTO users (name,email,password,skills,role)
VALUES ('$name','$email','$password','$skills','$role')";

if ($conn->query($sql)) {
    echo "Registered successfully";
} else {
    echo "Error";
}
?>