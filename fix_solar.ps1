# fix_solar.ps1
# Patches SolarAnnotation positions in Scene3D.jsx to the corrected values.
# Safe to re-run: checks that each old string exists before replacing.

$file = 'src\components\Scene3D.jsx'

# -- Guard: file must exist --------------------------------------------------
if (-not (Test-Path $file)) {
    Write-Error "File not found: $file"
    exit 1
}

$content = Get-Content $file -Raw -Encoding UTF8
$originalLength = $content.Length
$changes = 0

# -----------------------------------------------------------------------------
# PATCH 1 -- Solar scene: update SolarAnnotation positions + lineLen values
# (right side: panel, tilt bracket, cell grid)
# (left side:  mounting arm, DC output line)
# -----------------------------------------------------------------------------
$oldSolar = @'
            {/* SOLAR: dot at component, long CSS line, label far from model */}
            {/* Right side: stagger Y heights so leader lines are clearly separated */}
            <SolarAnnotation pos={[0.75, 4.60, 0.28]} num="01" label="Solar Panel" side="right" lineLen={380} active={solar} delay={0.7} />
            <SolarAnnotation pos={[0.08, 3.60, 0.15]} num="02" label="Tilt Bracket" side="right" lineLen={340} active={solar} delay={0.9} />
            <SolarAnnotation pos={[1.05, 4.10, 0.50]} num="03" label="Cell Grid 22%" side="right" lineLen={300} active={solar} delay={1.1} />
            {/* Left side: arm-level and well below at cable level */}
            <SolarAnnotation pos={[-0.55, 4.05, 0.20]} num="04" label="Mounting Arm" side="left" lineLen={420} active={solar} delay={1.3} />
            <SolarAnnotation pos={[0.0, 3.05, 0.12]} num="05" label="DC Output Line" side="left" lineLen={400} active={solar} delay={1.5} />
'@

$newSolar = @'
            {/* SOLAR: dot at component, long CSS line, label far from model */}
            {/* Right side: stagger Y heights so leader lines are clearly separated */}
            <SolarAnnotation pos={[0.75, 4.60, 0.28]} num="01" label="Solar Panel" side="right" lineLen={360} active={solar} delay={0.7} />
            <SolarAnnotation pos={[0.08, 3.80, 0.15]} num="02" label="Tilt Bracket" side="right" lineLen={320} active={solar} delay={0.9} />
            <SolarAnnotation pos={[1.05, 4.15, 0.50]} num="03" label="Cell Grid 22%" side="right" lineLen={280} active={solar} delay={1.1} />
            {/* Left side: pole mounting arm left, DC output line left -- no overlap */}
            <SolarAnnotation pos={[-0.55, 4.05, 0.20]} num="04" label="Pole Mounting Arm" side="left" lineLen={400} active={solar} delay={1.3} />
            <SolarAnnotation pos={[0.0, 3.05, 0.12]} num="05" label="DC Output Line" side="left" lineLen={380} active={solar} delay={1.5} />
'@

# -----------------------------------------------------------------------------
# PATCH 2 -- Wind scene: fix positions for hub/shaft left-side labels
#            (they were both at the same Y=5.15 -- causes overlap)
# -----------------------------------------------------------------------------
$oldWind = @'
            {/* Left side — hub & shaft */}
            <SolarAnnotation pos={[0.0, 5.15, 0]} num="04" label="Generator Hub" side="left" lineLen={380} color="#00aacc" active={wind} delay={1.3} />
            <SolarAnnotation pos={[0.0, 4.60, 0]} num="05" label="Drive Shaft" side="left" lineLen={360} color="#00aacc" active={wind} delay={1.5} />
'@

$newWind = @'
            {/* Left side — hub & shaft */}
            <SolarAnnotation pos={[0.0, 5.30, 0]} num="04" label="Generator Hub" side="left" lineLen={380} color="#00aacc" active={wind} delay={1.3} />
            <SolarAnnotation pos={[0.0, 4.55, 0]} num="05" label="Drive Shaft" side="left" lineLen={360} color="#00aacc" active={wind} delay={1.5} />
'@

# -----------------------------------------------------------------------------
# Apply patches -- only if the old text actually exists in the file
# -----------------------------------------------------------------------------
function Apply-Patch {
    param(
        [ref]$ContentRef,
        [string]$OldText,
        [string]$NewText,
        [string]$PatchName
    )
    if ($ContentRef.Value.Contains($OldText)) {
        $ContentRef.Value = $ContentRef.Value.Replace($OldText, $NewText)
        Write-Host "  [OK] $PatchName applied." -ForegroundColor Green
        return 1
    }
    else {
        Write-Host "  [SKIP] $PatchName -- pattern not found (already patched or file changed)." -ForegroundColor Yellow
        return 0
    }
}

Write-Host ""
Write-Host "fix_solar.ps1 -- patching $file" -ForegroundColor Cyan
Write-Host ("-" * 55) -ForegroundColor DarkGray

$changes += Apply-Patch -ContentRef ([ref]$content) -OldText $oldSolar -NewText $newSolar -PatchName "Solar annotation positions"
$changes += Apply-Patch -ContentRef ([ref]$content) -OldText $oldWind  -NewText $newWind  -PatchName "Wind hub/shaft label Y positions"

# -----------------------------------------------------------------------------
# Write back only if something changed
# -----------------------------------------------------------------------------
if ($changes -gt 0) {
    # Use UTF8 without BOM to match Vite/ESM expectations
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText((Resolve-Path $file), $content, $utf8NoBom)
    Write-Host ""
    Write-Host "Done. $changes patch(es) written to $file" -ForegroundColor Green
}
else {
    Write-Host ""
    Write-Host "No changes needed -- file is already up to date." -ForegroundColor Cyan
}
```powershell
Read-Host "`nPress Enter to exit..."
```
