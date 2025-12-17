<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "farmersubsidy";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
 <!-- $result = $conn->query("SHOW TABLES");
if($result->num_rows > 0){
    echo "<br>Tables in $dbname:<br>";
    while($row = $result->fetch_array()){
        echo $row[0] . "<br>";
    }
} else {
    echo "<br>No tables found in $dbname";
} -->
