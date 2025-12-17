<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Include DB connection
include('db.php'); // Make sure db.php is correct

$message = "";

if (isset($_POST['submit'])) {
    $farmer_name = $_POST['farmer-name'];
    $aadhaar = $_POST['aadhaar'];
    $land_area = $_POST['land-area'];
    $crop_type = $_POST['crop-type'];
    $scheme = $_POST['scheme-select'];
    $bank_ac = $_POST['bank-ac'];
    $ifsc = $_POST['ifsc'];

    // File upload
    $upload_dir = "uploads/";

    if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0777, true);
    }

    $aadhaar_copy = $upload_dir . basename($_FILES['aadhaar-copy']['name']);
    $land_record = $upload_dir . basename($_FILES['land-record']['name']);
    $bank_passbook = $upload_dir . basename($_FILES['bank-passbook']['name']);

    move_uploaded_file($_FILES['aadhaar-copy']['tmp_name'], $aadhaar_copy);
    move_uploaded_file($_FILES['land-record']['tmp_name'], $land_record);
    move_uploaded_file($_FILES['bank-passbook']['tmp_name'], $bank_passbook);

    $sql = "INSERT INTO applications 
        (farmer_name, aadhaar, land_area, crop_type, scheme, bank_ac, ifsc, aadhaar_copy, land_record, bank_passbook)
        VALUES ('$farmer_name', '$aadhaar', '$land_area', '$crop_type', '$scheme', '$bank_ac', '$ifsc', '$aadhaar_copy', '$land_record', '$bank_passbook')";

    if ($conn->query($sql) === TRUE) {
        echo "<h2 style='color:green;text-align:center;'>✅ Application submitted successfully!</h2>";
    } else {
        echo "<h2 style='color:red;text-align:center;'>❌ Error: " . $conn->error . "</h2>";
    }
} else {
    echo "<h2 style='color:red;text-align:center;'>Form not submitted properly!</h2>";
}
?>
