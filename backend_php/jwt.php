<?php
require_once __DIR__ . '/config.php';

function jwtEncode(array $payload, string $secret, int $expiresIn = 0): string
{
    $header = ['alg' => 'HS256', 'typ' => 'JWT'];
    $payload['iat'] = time();
    if ($expiresIn > 0) {
        $payload['exp'] = time() + $expiresIn;
    }

    $base64UrlHeader = base64UrlEncode(json_encode($header));
    $base64UrlPayload = base64UrlEncode(json_encode($payload));
    $signature = hash_hmac('sha256', "$base64UrlHeader.$base64UrlPayload", $secret, true);
    $base64UrlSignature = base64UrlEncode($signature);

    return "$base64UrlHeader.$base64UrlPayload.$base64UrlSignature";
}

function jwtDecode(string $jwt, string $secret): ?array
{
    $parts = explode('.', $jwt);
    if (count($parts) !== 3) {
        return null;
    }

    [$base64UrlHeader, $base64UrlPayload, $base64UrlSignature] = $parts;
    $headerJson = base64UrlDecode($base64UrlHeader);
    $payloadJson = base64UrlDecode($base64UrlPayload);
    $signature = base64UrlDecode($base64UrlSignature);

    if (!$headerJson || !$payloadJson || !$signature) {
        return null;
    }

    $expectedSignature = hash_hmac('sha256', "$base64UrlHeader.$base64UrlPayload", $secret, true);
    if (!hash_equals($expectedSignature, $signature)) {
        return null;
    }

    $payload = json_decode($payloadJson, true);
    if (!is_array($payload)) {
        return null;
    }

    if (isset($payload['exp']) && time() > $payload['exp']) {
        return null;
    }

    return $payload;
}

function base64UrlEncode(string $data): string
{
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64UrlDecode(string $data): string
{
    $padding = 4 - (strlen($data) % 4);
    if ($padding < 4) {
        $data .= str_repeat('=', $padding);
    }
    return base64_decode(strtr($data, '-_', '+/'));
}
