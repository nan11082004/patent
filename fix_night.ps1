$file = 'c:\Users\ragav\Downloads\patent\src\components\Scene3D.jsx'
$content = Get-Content $file -Raw

# Fix right-side labels: stagger Y from 4.6 down to 3.0
$content = $content -replace 'pos=\{\[2\.3, 4\.35, 0\.2\]\} num="01" label="LED Streetlight" side="right" lineLen=\{340\}', 'pos={[2.3, 4.6, 0.2]} num="01" label="LED Streetlight" side="right" lineLen={360}'
$content = $content -replace 'pos=\{\[2\.3, 4\.26, 0\.2\]\} num="02" label="100 lm/W Efficiency" side="right" lineLen=\{300\}', 'pos={[2.3, 3.8, 0.2]} num="02" label="100 lm/W Efficiency" side="right" lineLen={310}'
$content = $content -replace 'pos=\{\[2\.3, 4\.35, 0\.0\]\} num="03" label="Auto ON', 'pos={[2.3, 3.0, 0.0]} num="03" label="Auto ON'
$content = $content -replace 'LDR Sensor" side="right" lineLen=\{260\}', 'LDR Sensor" side="right" lineLen={260}'

# Fix left-side: LED Arm Y 4.35→4.4, lineLen 400→420
$content = $content -replace 'pos=\{\[1\.2, 4\.35, 0\]\} num="04" label="LED Arm" side="left" lineLen=\{400\}', 'pos={[1.2, 4.4, 0]} num="04" label="LED Arm" side="left" lineLen={420}'

# Fix label 05: Ground Illumination from ground level to mid-pole
$content = $content -replace 'pos=\{\[2\.3, -4\.43, 0\]\} num="05" label="Ground Illumination" side="left" lineLen=\{420\}', 'pos={[0.5, 2.8, 0]} num="05" label="Ground Illumination" side="left" lineLen={400}'

Set-Content $file $content -NoNewline
Write-Host "Done!"
