try {
    $WshShell = New-Object -comObject WScript.Shell
    $DesktopPath = [Environment]::GetFolderPath("Desktop")
    $ShortcutPath = Join-Path $DesktopPath "GitHub Analyzer.lnk"
    
    if (Test-Path $ShortcutPath) {
        $Shortcut = $WshShell.CreateShortcut($ShortcutPath)
        
        $IconFile = "$PWD\app-icon.ico" -replace "/", "\"
        
        if (Test-Path $IconFile) {
            $Shortcut.IconLocation = "$IconFile"
            $Shortcut.Save()
            Write-Host "SUCCESS: Updated shortcut icon to $IconFile" -ForegroundColor Green
        }
        else {
            Write-Error "Icon file not found: $IconFile"
        }
    }
    else {
        Write-Error "Shortcut not found at $ShortcutPath"
    }
}
catch {
    Write-Error $_
}
