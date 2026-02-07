try {
    $WshShell = New-Object -comObject WScript.Shell
    $DesktopPath = [Environment]::GetFolderPath("Desktop")
    $ShortcutPath = Join-Path $DesktopPath "GitHub Analyzer.lnk"
    
    # Ensure correct path formatting (backslashes)
    $TargetFile = "$PWD\launch_app.bat" -replace "/", "\"
    $WorkingDirectory = "$PWD" -replace "/", "\"
    $IconFile = "$PWD\app-icon.png" -replace "/", "\"

    Write-Host "Target: $TargetFile"
    Write-Host "Working Dir: $WorkingDirectory"

    $Shortcut = $WshShell.CreateShortcut($ShortcutPath)
    $Shortcut.TargetPath = $TargetFile
    $Shortcut.WorkingDirectory = $WorkingDirectory
    
    if (Test-Path $IconFile) {
        $Shortcut.IconLocation = "$IconFile"
        Write-Host "Icon set to: $IconFile"
    }
    
    $Shortcut.WindowStyle = 1
    $Shortcut.Description = "Launch GitHub Info Extractor"
    $Shortcut.Save()

    Write-Host "SUCCESS: Shortcut created on Desktop!" -ForegroundColor Green
}
catch {
    Write-Error $_
}
