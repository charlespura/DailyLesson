<?php
// Read JSON
$json = file_get_contents("data.json");
$data = json_decode($json, true);
?>
<!DOCTYPE html>
<html>
<head>
  <title>Display JSON Data</title>
  <style>
    body{font-family: Arial;background:#f0f0f0;padding:40px;}
    .card{
      background:white;
      padding:15px;
      margin:10px 0;
      border-radius:8px;
      box-shadow:0 0 10px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>

<h1>Users From JSON File</h1>

<?php
if($data["status"]){
    foreach($data["users"] as $user){
        echo "<div class='card'>
                <h2>".$user['name']."</h2>
                <p>Email: ".$user['email']."</p>
              </div>";
    }
} else {
    echo "<p>Failed to load data</p>";
}
?>

</body>
</html>
