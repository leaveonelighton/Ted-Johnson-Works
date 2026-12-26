<?php
// Aggregate TJW outbound clicks. No names, visitor IDs or form content.
ini_set('display_errors','0');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function finishClick($code){http_response_code($code);exit;}
$channel=$_GET['to']??'';
if($_SERVER['REQUEST_METHOD']!=='POST'||!in_array($channel,['personal','company'],true)
 || !in_array($_SERVER['HTTP_ORIGIN']??'',['https://tedjohnsonworks.com','https://www.tedjohnsonworks.com'],true)
 || count($_GET)!==1 || !empty($_POST) || !empty($_FILES) || ($_SERVER['CONTENT_LENGTH']??0)>0)finishClick(403);
if(($_SERVER['HTTP_SEC_GPC']??'')==='1'||($_SERVER['HTTP_DNT']??'')==='1'||isset($_SERVER['HTTP_PURPOSE'])||isset($_SERVER['HTTP_SEC_PURPOSE'])||preg_match('/bot|crawler|preview|spider|facebookexternalhit/i',$_SERVER['HTTP_USER_AGENT']??''))finishClick(202);
$dir=dirname(__DIR__).'/tjw-linkedin';
if(realpath($_SERVER['DOCUMENT_ROOT'])!==__DIR__||is_link($dir)||(!is_dir($dir)&&!@mkdir($dir,0700)&&!is_dir($dir)))finishClick(503);
$day=(new DateTimeImmutable('now',new DateTimeZone('America/Chicago')))->format('Y-m-d');
$file=$dir.'/'.substr($day,0,7).'.json';
$lock=@fopen($dir.'/.lock','c');
if(!$lock||!flock($lock,LOCK_EX))finishClick(503);
$data=is_file($file)?json_decode(@file_get_contents($file),true):[];
if(!is_array($data))finishClick(503);
$key=$day.'|linkedin-'.$channel.'|outbound';
$data[$key]=1+($data[$key]??0);
$json=json_encode($data,JSON_PRETTY_PRINT);
if(!$json||@file_put_contents($file.'.tmp',$json)!==strlen($json)||!@rename($file.'.tmp',$file))finishClick(503);
fclose($lock);
finishClick(204);
