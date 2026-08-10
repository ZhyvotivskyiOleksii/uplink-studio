<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, bool $ok, string $message): never
{
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Method not allowed');
}

$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
$forwardedHost = trim(explode(',', (string)($_SERVER['HTTP_X_FORWARDED_HOST'] ?? ''))[0]);
$host = $forwardedHost !== '' ? $forwardedHost : (string)($_SERVER['HTTP_HOST'] ?? '');
$originHost = is_string(parse_url($origin, PHP_URL_HOST)) ? (string)parse_url($origin, PHP_URL_HOST) : '';
$originPort = parse_url($origin, PHP_URL_PORT);
$originAuthority = $originHost . (is_int($originPort) ? ':' . $originPort : '');
if ($origin === '' || $host === '' || !hash_equals(strtolower($host), strtolower($originAuthority))) {
    respond(403, false, 'Request origin is not allowed');
}

$contentType = strtolower((string)($_SERVER['CONTENT_TYPE'] ?? ''));
if (!str_starts_with($contentType, 'application/json')) {
    respond(415, false, 'Content-Type must be application/json');
}

$contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 16384) {
    respond(413, false, 'Request is too large');
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 16384) {
    respond(413, false, 'Request is too large');
}
$payload = json_decode($raw, true);
if (!is_array($payload)) {
    respond(400, false, 'Invalid JSON');
}

// Honeypot: real visitors never fill this field.
if (trim((string)($payload['website'] ?? '')) !== '') {
    respond(200, true, 'Message accepted');
}

function clean(mixed $value, int $limit): string
{
    $text = trim(strip_tags((string)$value));
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
    return mb_substr($text, 0, $limit, 'UTF-8');
}

$fieldLimits = [
    'name' => 120, 'email' => 190, 'phone' => 80, 'messenger' => 120,
    'projectType' => 160, 'message' => 4000, 'source' => 100,
    'locale' => 10, 'page' => 500, 'website' => 200,
];
foreach ($fieldLimits as $field => $limit) {
    if (array_key_exists($field, $payload) && (!is_string($payload[$field]) || mb_strlen($payload[$field], 'UTF-8') > $limit)) {
        respond(422, false, 'Invalid contact data');
    }
}

$nowMs = (int)floor(microtime(true) * 1000);
$formStartedAt = is_int($payload['formStartedAt'] ?? null) || is_float($payload['formStartedAt'] ?? null)
    ? (int)$payload['formStartedAt']
    : 0;
$formAge = $nowMs - $formStartedAt;
if ($formStartedAt <= 0 || $formAge < 1500 || $formAge > 4 * 60 * 60 * 1000) {
    respond(422, false, 'Please reload the page and try again');
}

function normalizePhone(string $value): string|false
{
    if ($value === '') return '';
    if (preg_match('/^\+[\d\s().-]+$/', $value) !== 1) return false;
    $digits = preg_replace('/\D+/', '', $value) ?? '';
    if (strlen($digits) < 7 || strlen($digits) > 15) return false;
    return '+' . $digits;
}

$name = clean($payload['name'] ?? '', 120);
$email = clean($payload['email'] ?? '', 190);
$rawPhone = clean($payload['phone'] ?? '', 80);
$phone = normalizePhone($rawPhone);
$messenger = clean($payload['messenger'] ?? '', 120);
$projectType = clean($payload['projectType'] ?? '', 160);
$message = clean($payload['message'] ?? '', 4000);
$source = clean($payload['source'] ?? 'website', 100);
$locale = clean($payload['locale'] ?? '', 10);
$page = clean($payload['page'] ?? '', 500);

if (!in_array($source, ['main-contact-form', 'floating-contact-form'], true) || !in_array($locale, ['en', 'pl', 'ru', 'uk'], true)) {
    respond(422, false, 'Invalid form source');
}

if (($payload['consent'] ?? null) !== true) {
    respond(422, false, 'Consent is required');
}

if ($phone === false) {
    respond(422, false, 'Invalid phone number');
}

if (mb_strlen($name, 'UTF-8') < 2 || ($email === '' && $phone === '' && $messenger === '')) {
    respond(422, false, 'Name and contact details are required');
}

if ($source === 'main-contact-form' && ($email === '' || $messenger === '' || $projectType === '' || mb_strlen($message, 'UTF-8') < 10)) {
    respond(422, false, 'Complete all required fields');
}

if ($source === 'floating-contact-form' && $phone === '') {
    respond(422, false, 'A valid phone number is required');
}

if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, false, 'Invalid email address');
}

foreach ([$name, $email, $phone, $messenger] as $headerValue) {
    if (preg_match('/[\r\n]/', $headerValue)) {
        respond(422, false, 'Invalid contact data');
    }
}

// Per-IP throttling without a database: max 5 accepted attempts per 15 minutes.
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = sys_get_temp_dir() . '/uplink_contact_' . hash('sha256', $ip);
$rateHandle = @fopen($rateFile, 'c+');
if ($rateHandle === false || !flock($rateHandle, LOCK_EX)) {
    respond(503, false, 'Please try again later');
}
$storedRate = stream_get_contents($rateHandle);
$rate = is_string($storedRate) ? json_decode($storedRate, true) : null;
if (!is_array($rate) || $nowMs - (int)($rate['windowStartedAt'] ?? 0) >= 15 * 60 * 1000) {
    $rate = ['count' => 0, 'windowStartedAt' => $nowMs, 'lastAttemptAt' => 0];
}
$retryAfterMs = 0;
if ((int)$rate['count'] >= 5) {
    $retryAfterMs = 15 * 60 * 1000 - ($nowMs - (int)$rate['windowStartedAt']);
} elseif ((int)$rate['lastAttemptAt'] > 0 && $nowMs - (int)$rate['lastAttemptAt'] < 10000) {
    $retryAfterMs = 10000 - ($nowMs - (int)$rate['lastAttemptAt']);
}
if ($retryAfterMs > 0) {
    flock($rateHandle, LOCK_UN);
    fclose($rateHandle);
    $retryAfterSeconds = max(1, (int)ceil($retryAfterMs / 1000));
    header('Retry-After: ' . $retryAfterSeconds);
    respond(429, false, 'Please wait before sending another message');
}
$rate['count'] = (int)$rate['count'] + 1;
$rate['lastAttemptAt'] = $nowMs;
rewind($rateHandle);
ftruncate($rateHandle, 0);
fwrite($rateHandle, json_encode($rate));
fflush($rateHandle);
flock($rateHandle, LOCK_UN);
fclose($rateHandle);

$to = getenv('CONTACT_TO_EMAIL') ?: 'info@uplink-studio.com';
$from = getenv('CONTACT_FROM_EMAIL') ?: 'info@uplink-studio.com';

if (filter_var($to, FILTER_VALIDATE_EMAIL) === false || filter_var($from, FILTER_VALIDATE_EMAIL) === false) {
    error_log('Uplink contact form: CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is invalid');
    respond(500, false, 'Mail configuration error');
}

function h(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function valueOrDash(string $value): string
{
    return $value !== '' ? $value : '—';
}

$sourceLabels = [
    'main-contact-form' => 'Основная форма на сайте',
    'floating-contact-form' => 'Быстрая форма в плавающей кнопке',
];
$localeLabels = ['ru' => 'Русский', 'uk' => 'Українська', 'pl' => 'Polski', 'en' => 'English'];
$sourceLabel = $sourceLabels[$source] ?? valueOrDash($source);
$localeLabel = $localeLabels[$locale] ?? valueOrDash($locale);
$receivedAt = (new DateTimeImmutable('now', new DateTimeZone('Europe/Warsaw')))->format('d.m.Y, H:i');
$pageIsUrl = $page !== '' && filter_var($page, FILTER_VALIDATE_URL) !== false;

$plainText = implode("\n", [
    'Новая заявка — Uplink Studio',
    'Получена: ' . $receivedAt . ' (Europe/Warsaw)',
    '',
    'Имя: ' . $name,
    'Email: ' . valueOrDash($email),
    'Телефон: ' . valueOrDash($phone),
    'Мессенджер: ' . valueOrDash($messenger),
    'Выбранный проект: ' . valueOrDash($projectType),
    'Форма: ' . $sourceLabel,
    'Язык сайта: ' . $localeLabel,
    'Страница: ' . valueOrDash($page),
    '',
    'Сообщение:',
    valueOrDash($message),
]);

$rows = [
    ['Имя клиента', $name],
    ['Email', valueOrDash($email)],
    ['Телефон', valueOrDash($phone)],
    ['Мессенджер', valueOrDash($messenger)],
    ['Выбранный проект', valueOrDash($projectType)],
    ['Откуда заявка', $sourceLabel],
    ['Язык сайта', $localeLabel],
];

$rowsHtml = '';
foreach ($rows as [$label, $value]) {
    $rowsHtml .= '<tr>'
        . '<td style="padding:13px 16px;border-bottom:1px solid #ececf1;color:#858590;font-size:13px;vertical-align:top;width:38%;">' . h($label) . '</td>'
        . '<td style="padding:13px 16px;border-bottom:1px solid #ececf1;color:#111118;font-size:14px;font-weight:700;vertical-align:top;word-break:break-word;">' . h($value) . '</td>'
        . '</tr>';
}

$pageHtml = $pageIsUrl
    ? '<a href="' . h($page) . '" style="color:#6d28d9;text-decoration:none;word-break:break-all;">' . h($page) . '</a>'
    : h(valueOrDash($page));
$messageHtml = nl2br(h(valueOrDash($message)));
$replyButton = $email !== ''
    ? '<a href="mailto:' . h($email) . '" style="display:inline-block;background:#ccff00;color:#08080f;text-decoration:none;font-size:14px;font-weight:800;padding:14px 22px;border-radius:12px;">Ответить клиенту</a>'
    : '';

$html = '<!doctype html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>'
    . '<body style="margin:0;padding:0;background:#f3f3f6;font-family:Arial,Helvetica,sans-serif;color:#111118;">'
    . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f3f6;padding:28px 12px;"><tr><td align="center">'
    . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#ffffff;border-radius:22px;overflow:hidden;box-shadow:0 18px 55px rgba(12,8,35,.12);">'
    . '<tr><td style="background:#08080f;padding:30px 34px;border-bottom:5px solid #ccff00;">'
    . '<div style="font-size:13px;font-weight:800;letter-spacing:2px;color:#ccff00;text-transform:uppercase;">Uplink Studio</div>'
    . '<h1 style="margin:12px 0 5px;color:#ffffff;font-size:28px;line-height:1.1;">Новая заявка с сайта</h1>'
    . '<p style="margin:0;color:#a8a8b3;font-size:13px;">' . h($receivedAt) . ' · Europe/Warsaw</p>'
    . '</td></tr>'
    . '<tr><td style="padding:28px 34px 8px;">'
    . '<div style="display:inline-block;background:#f0f0f4;color:#6d28d9;border-radius:999px;padding:8px 13px;font-size:12px;font-weight:800;">' . h($sourceLabel) . '</div>'
    . '<h2 style="margin:18px 0 8px;font-size:22px;line-height:1.25;color:#111118;">' . h($name) . '</h2>'
    . '<p style="margin:0;color:#777782;font-size:14px;line-height:1.55;">Клиент выбрал: <strong style="color:#111118;">' . h(valueOrDash($projectType)) . '</strong></p>'
    . '</td></tr>'
    . '<tr><td style="padding:18px 34px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #ececf1;border-radius:14px;border-collapse:separate;overflow:hidden;">' . $rowsHtml . '</table></td></tr>'
    . '<tr><td style="padding:4px 34px 20px;"><div style="background:#f7f7f9;border-left:4px solid #ccff00;border-radius:12px;padding:18px 20px;">'
    . '<div style="margin-bottom:8px;color:#858590;font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;">Сообщение</div>'
    . '<div style="color:#25252d;font-size:15px;line-height:1.65;word-break:break-word;">' . $messageHtml . '</div>'
    . '</div></td></tr>'
    . '<tr><td style="padding:0 34px 26px;"><div style="color:#858590;font-size:12px;margin-bottom:8px;">Страница отправки</div><div style="font-size:13px;line-height:1.5;">' . $pageHtml . '</div></td></tr>'
    . '<tr><td style="padding:0 34px 34px;">' . $replyButton . '</td></tr>'
    . '<tr><td style="background:#08080f;padding:18px 34px;color:#777783;font-size:11px;line-height:1.5;">Автоматическое уведомление формы Uplink Studio. Отвечайте непосредственно клиенту через Reply-To.</td></tr>'
    . '</table></td></tr></table></body></html>';

$subject = 'Новая заявка Uplink Studio — ' . $name;
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$boundary = '=_uplink_' . bin2hex(random_bytes(16));
$headers = [
    'MIME-Version: 1.0',
    'Date: ' . date(DATE_RFC2822),
    'From: Uplink Studio <' . $from . '>',
    'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$mailBody = '--' . $boundary . "\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($plainText)) . "\r\n"
    . '--' . $boundary . "\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($html)) . "\r\n"
    . '--' . $boundary . "--\r\n";

$sent = @mail($to, $encodedSubject, $mailBody, implode("\r\n", $headers), '-f' . $from);
if (!$sent) {
    error_log('Uplink contact form: mail() returned false');
    respond(502, false, 'The message could not be delivered');
}

respond(200, true, 'Message sent');
