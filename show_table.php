<?php
include('db.php');

$result = $conn->query("SHOW TABLES");
if ($result->num_rows > 0) {
    echo "Tables in your database:<br>";
    while ($row = $result->fetch_array()) {
        echo $row[0] . "<br>";
    }
} else {
    echo "No tables found";
}
$conn->close();
?>
