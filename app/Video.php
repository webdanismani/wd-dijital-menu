<?php

declare(strict_types=1);

/**
 * Kampanya slaytlarındaki video bağlantıları: YouTube, Vimeo veya doğrudan video dosyası (.mp4, .webm).
 */
final class Video
{
    /**
     * Bağlantıyı çözer; tanınmıyorsa null döner.
     *
     * @return array<string,mixed>|null
     */
    public static function parse(string $url): ?array
    {
        $url = trim($url);
        if ($url === '') {
            return null;
        }
        if (!preg_match('~^https?://~i', $url)) {
            // "youtu.be/..." gibi başında https:// olmadan yapıştırılan bağlantılar
            $url = 'https://' . ltrim($url, '/');
        }
        $u = parse_url($url);
        if (!is_array($u) || empty($u['host'])) {
            return null;
        }
        $host = (string) preg_replace('/^(www|m|music)\./', '', strtolower((string) $u['host']));
        $path = (string) ($u['path'] ?? '/');
        $frag = (string) ($u['fragment'] ?? '');
        parse_str((string) ($u['query'] ?? ''), $q);
        $str = fn (string $k): string => isset($q[$k]) && is_string($q[$k]) ? $q[$k] : '';

        if (in_array($host, ['youtube.com', 'youtube-nocookie.com', 'youtu.be'], true)) {
            if ($host === 'youtu.be') {
                $id = explode('/', trim($path, '/'))[0];
            } elseif (preg_match('~^/(?:embed|shorts|live|v)/([^/]+)~', $path, $m)) {
                $id = $m[1];
            } else {
                $id = $str('v');
            }
            if (!preg_match('/^[A-Za-z0-9_-]{11}$/', $id)) {
                return null;
            }
            $start = $str('t') !== '' ? $str('t') : $str('start');
            if ($start === '' && preg_match('/^t=(.+)$/', $frag, $m)) {
                $start = $m[1];
            }
            return [
                'type'     => 'youtube',
                'id'       => $id,
                'start'    => self::seconds($start),
                'portrait' => str_starts_with($path, '/shorts/'),
            ];
        }

        if ($host === 'vimeo.com' || $host === 'player.vimeo.com') {
            // vimeo.com/123, vimeo.com/123/gizlikod, vimeo.com/channels/x/123, player.vimeo.com/video/123?h=gizlikod
            if (!preg_match('~/(\d{5,12})(?:/([A-Za-z0-9]{6,20}))?/?$~', $path, $m)) {
                return null;
            }
            $hash = $m[2] ?? '';
            if ($hash === '' && preg_match('/^[A-Za-z0-9]{6,20}$/', $str('h'))) {
                $hash = $str('h');
            }
            return [
                'type'  => 'vimeo',
                'id'    => $m[1],
                'h'     => $hash,
                'start' => preg_match('/^t=(.+)$/', $frag, $t) ? self::seconds($t[1]) : 0,
            ];
        }

        if (preg_match('~\.(mp4|m4v|webm|ogv|mov)$~i', $path) && filter_var($url, FILTER_VALIDATE_URL)) {
            return ['type' => 'file', 'src' => $url, 'start' => 0];
        }

        return null;
    }

    /** "90", "90s", "1m30s", "1h2m3s" → saniye */
    private static function seconds(string $t): int
    {
        if (ctype_digit($t)) {
            return (int) $t;
        }
        if ($t !== '' && preg_match('/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/', $t, $m)) {
            return (int) ($m[1] ?? 0) * 3600 + (int) ($m[2] ?? 0) * 60 + (int) ($m[3] ?? 0);
        }
        return 0;
    }

    /**
     * Ekrana gönderilen video verisi; kampanyada video yoksa null.
     *
     * @param array<string,mixed> $campaign
     * @return array<string,mixed>|null
     */
    public static function payload(array $campaign): ?array
    {
        $v = self::parse((string) ($campaign['video_url'] ?? ''));
        if (!$v) {
            return null;
        }
        $v['fit']     = ($campaign['video_fit'] ?? '') === 'cover' ? 'cover' : 'contain';
        $v['sound']   = (int) ($campaign['video_sound'] ?? 0) === 1;
        $v['text']    = (int) ($campaign['video_text'] ?? 0) === 1;
        $v['seconds'] = max(0, (int) ($campaign['video_seconds'] ?? 0));
        return $v;
    }

    /** Listede gösterilen kaynak adı. */
    public static function label(string $url): string
    {
        $v = self::parse($url);
        return $v ? ['youtube' => 'YouTube', 'vimeo' => 'Vimeo', 'file' => 'Video'][$v['type']] : '';
    }
}
