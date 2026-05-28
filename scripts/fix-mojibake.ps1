$ErrorActionPreference = 'Stop'
$files = git diff --name-only 534895d 685dc6a | Where-Object { $_ -match '\.(tsx|ts)$' }
Write-Host "Processing $($files.Count) files"
$win1252 = [System.Text.Encoding]::GetEncoding(1252, [System.Text.EncoderFallback]::ExceptionFallback, [System.Text.DecoderFallback]::ReplacementFallback)
$utf8 = New-Object System.Text.UTF8Encoding($false)
$utf8Strict = New-Object System.Text.UTF8Encoding($false, $true)
$totalFixed = 0
foreach ($f in $files) {
    if (-not (Test-Path -LiteralPath $f)) { continue }
    $bytes = [System.IO.File]::ReadAllBytes((Resolve-Path -LiteralPath $f))
    $bom = $false
    if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
        $bom = $true
        $bytes = $bytes[3..($bytes.Length - 1)]
    }
    $text = [System.Text.Encoding]::UTF8.GetString($bytes)
    $sb = New-Object System.Text.StringBuilder
    $i = 0
    $changes = 0
    while ($i -lt $text.Length) {
        $matched = $false
        for ($len = 6; $len -ge 2; $len--) {
            if ($i + $len -gt $text.Length) { continue }
            $chunk = $text.Substring($i, $len)
            try { $bts = $win1252.GetBytes($chunk) } catch { continue }
            if ($bts.Length -ne $chunk.Length) { continue }
            try {
                $decoded = $utf8Strict.GetString($bts)
                if ($decoded.Length -lt $chunk.Length) {
                    [void]$sb.Append($decoded)
                    $i += $len
                    $matched = $true
                    $changes++
                    break
                }
            } catch {}
        }
        if (-not $matched) {
            [void]$sb.Append($text[$i])
            $i++
        }
    }
    if ($changes -gt 0) {
        $newText = $sb.ToString()
        $outBytesUtf8 = $utf8.GetBytes($newText)
        if ($bom) {
            $outBytes = New-Object byte[] ($outBytesUtf8.Length + 3)
            $outBytes[0] = 0xEF; $outBytes[1] = 0xBB; $outBytes[2] = 0xBF
            [Array]::Copy($outBytesUtf8, 0, $outBytes, 3, $outBytesUtf8.Length)
        } else {
            $outBytes = $outBytesUtf8
        }
        [System.IO.File]::WriteAllBytes((Resolve-Path -LiteralPath $f), $outBytes)
        $totalFixed++
        Write-Host ("fixed: {0,5} changes in {1}" -f $changes, $f)
    }
}
Write-Host "Total files fixed: $totalFixed"
