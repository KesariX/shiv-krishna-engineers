<?php
/**
 * Contact form handler for the static site (Hostinger shared hosting).
 * Receives the enquiry from components/ContactForm.tsx as JSON and emails it.
 *
 * Set MAIL_FROM to a mailbox that exists on this domain (hPanel → Emails),
 * otherwise Hostinger may reject the message or it may land in spam.
 */

const MAIL_TO   = 'shivkrishnaengineers@gmail.com';
const MAIL_FROM = 'noreply@shivkrishnaengineers.in';
const SITE_NAME = 'Shiv Krishna Engineers';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Method not allowed']);
}

// Accept JSON (fetch) or a regular form post
$raw  = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

$field = static function (string $key, int $max) use ($data): string {
    $value = isset($data[$key]) && is_scalar($data[$key]) ? (string) $data[$key] : '';
    $value = trim(strip_tags($value));
    return mb_substr($value, 0, $max);
};

// Honeypot: real visitors never fill this hidden field
if ($field('website', 200) !== '') {
    respond(200, ['message' => 'Success']);
}

$name    = $field('name', 120);
$company = $field('company', 160);
$phone   = $field('phone', 40);
$email   = $field('email', 160);
$service = $field('service', 120);
$message = $field('message', 5000);

$errors = [];
if ($name === '')                                   $errors[] = 'name';
if (!preg_match('/^[0-9+()\-\s]{7,20}$/', $phone))  $errors[] = 'phone';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))     $errors[] = 'email';
if (mb_strlen($message) < 5)                        $errors[] = 'message';
if ($errors) {
    respond(422, ['error' => 'Please check: ' . implode(', ', $errors)]);
}

// Block header injection through any single-line value
foreach ([$name, $company, $phone, $email, $service] as $v) {
    if (preg_match('/[\r\n]/', $v)) {
        respond(422, ['error' => 'Invalid input']);
    }
}

// Light rate limit: one enquiry per IP every 30 seconds
$ip       = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$lockFile = sys_get_temp_dir() . '/ske_contact_' . md5($ip);
if (is_file($lockFile) && (time() - (int) @filemtime($lockFile)) < 30) {
    respond(429, ['error' => 'Please wait a moment before sending another enquiry.']);
}
@touch($lockFile);

$subject = 'New enquiry from ' . $name . ($company !== '' ? ' (' . $company . ')' : '');
$body = implode("\n", [
    'New enquiry from the ' . SITE_NAME . ' website',
    str_repeat('-', 44),
    'Name:     ' . $name,
    'Company:  ' . ($company !== '' ? $company : '-'),
    'Phone:    ' . $phone,
    'Email:    ' . $email,
    'Service:  ' . ($service !== '' ? $service : '-'),
    '',
    'Message:',
    $message,
    '',
    str_repeat('-', 44),
    'Sent: ' . date('d M Y, H:i') . ' | IP: ' . $ip,
]);

$headers = implode("\r\n", [
    'From: ' . SITE_NAME . ' Website <' . MAIL_FROM . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . PHP_VERSION,
]);

$sent = @mail(MAIL_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . MAIL_FROM);

if (!$sent) {
    respond(500, ['error' => 'Could not send your message. Please call or WhatsApp us instead.']);
}

respond(200, ['message' => 'Success']);
