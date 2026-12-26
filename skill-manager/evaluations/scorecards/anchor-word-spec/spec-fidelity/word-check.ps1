param(
    [Parameter(Mandatory = $true)][string]$DocumentList
)

$ErrorActionPreference = 'Stop'
$wdStatisticPages = 2
$wdActiveEndPageNumber = 3
$wdFirstCharacterLineNumber = 10
$wdDoNotSaveChanges = 0
$separators = @([char]0x20, [char]0x200B, [char]0x0B, [char]0x0D, [char]0x0A, [char]0x09, [char]0xA0, [char]0x07)

function Write-Result($result) {
    try { [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false) } catch { }
    [Console]::Out.WriteLine(($result | ConvertTo-Json -Depth 5 -Compress))
}

function Get-LinePosition($doc, [int]$offset) {
    $range = $doc.Range($offset, $offset + 1)
    return "$($range.Information($wdActiveEndPageNumber)):$($range.Information($wdFirstCharacterLineNumber))"
}

# A token whose length is a multiple of the anchor length is a stream of permutations; each one must stay on one line.
function Get-SplitPermutations($doc, [int]$anchorLength) {
    $split = New-Object System.Collections.Generic.List[string]
    foreach ($paragraph in $doc.Paragraphs) {
        $start = $paragraph.Range.Start
        $text = $paragraph.Range.Text
        $tokens = New-Object System.Collections.Generic.List[object]
        $tokenStart = -1
        for ($index = 0; $index -le $text.Length; $index++) {
            $isSeparator = ($index -eq $text.Length) -or ($separators -contains $text[$index])
            if (-not $isSeparator -and $tokenStart -lt 0) { $tokenStart = $index }
            if ($isSeparator -and $tokenStart -ge 0) {
                $tokens.Add(@($tokenStart, ($index - $tokenStart)))
                $tokenStart = -1
            }
        }
        foreach ($token in $tokens) {
            $pieceLength = if ($token[1] % $anchorLength -eq 0) { $anchorLength } else { $token[1] }
            for ($piece = $token[0]; $piece -lt $token[0] + $token[1]; $piece += $pieceLength) {
                $first = Get-LinePosition $doc ($start + $piece)
                $last = Get-LinePosition $doc ($start + $piece + $pieceLength - 1)
                if ($first -ne $last) { $split.Add($text.Substring($piece, $pieceLength)) }
            }
        }
    }
    return , $split.ToArray()
}

try {
    $entries = @((Get-Content -Raw -Encoding UTF8 $DocumentList | ConvertFrom-Json) | ForEach-Object { $_ })
}
catch {
    Write-Result @{ status = 'error'; message = "The document list could not be read: $($_.Exception.Message)" }
    exit 2
}

$word = $null
$exitCode = 0
try {
    try {
        $word = New-Object -ComObject Word.Application
    }
    catch {
        throw "Microsoft Word could not be started: $($_.Exception.Message)"
    }
    $word.Visible = $false
    $word.DisplayAlerts = 0
    $documents = New-Object System.Collections.Generic.List[object]
    foreach ($entry in $entries) {
        $doc = $null
        try {
            $doc = $word.Documents.Open([string]$entry.path, $false, $true, $false)
            $documents.Add(@{
                    path   = $entry.path
                    pages  = $doc.ComputeStatistics($wdStatisticPages)
                    splits = Get-SplitPermutations $doc ([int]$entry.anchorLength)
                })
        }
        catch {
            $documents.Add(@{ path = $entry.path; error = $_.Exception.Message })
        }
        finally {
            if ($doc) { $doc.Close($wdDoNotSaveChanges) }
        }
    }
    Write-Result @{ status = 'ok'; documents = $documents.ToArray() }
}
catch {
    Write-Result @{ status = 'error'; message = $_.Exception.Message }
    $exitCode = 2
}
finally {
    if ($word) {
        try { $word.Quit() } catch { }
        [void][Runtime.InteropServices.Marshal]::ReleaseComObject($word)
    }
}
exit $exitCode
