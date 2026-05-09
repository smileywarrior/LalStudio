@echo off
title OrionApp APK Builder
color 0A

echo ============================================
echo   ORION APP - APK BUILDER
echo ============================================
echo.

:: Set environment
set JAVA_HOME=D:\Java\jdk-17.0.19+10
set ANDROID_HOME=D:\Android\Sdk
set PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\cmdline-tools\latest\bin;%PATH%

:: Verify java
echo [1/4] Checking Java...
java -version 2>&1 | findstr /i "version"
if errorlevel 1 (
    echo ERROR: Java not found at %JAVA_HOME%
    pause & exit /b 1
)
echo OK
echo.

:: Start Metro in background
echo [2/4] Starting Metro bundler in background...
start "Metro Bundler" cmd /k "cd /d D:\LalStudio\OrionApp && npx react-native start --reset-cache"
echo Waiting 8 seconds for Metro to start...
timeout /t 8 /nobreak > nul
echo.

:: Bundle JS
echo [3/4] Bundling JavaScript...
cd /d D:\LalStudio\OrionApp
call npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android\app\src\main\assets\index.android.bundle --assets-dest android\app\src\main\res --reset-cache
if errorlevel 1 (
    echo ERROR: JS bundling failed!
    pause & exit /b 1
)
echo OK
echo.

:: Build APK
echo [4/4] Building Release APK...
cd android
call gradlew.bat assembleRelease --continue --stacktrace
if errorlevel 1 (
    echo ERROR: Gradle build failed!
    pause & exit /b 1
)

echo.
echo ============================================
echo   BUILD SUCCESSFUL!
echo ============================================
echo.

echo [5/5] Installing APK to connected device...
cd ..
"%ANDROID_HOME%\platform-tools\adb.exe" install -r android\app\build\outputs\apk\release\app-release.apk
if errorlevel 1 (
    echo WARNING: Failed to automatically install APK. Is your phone plugged in?
) else (
    echo SUCCESS: App installed on your phone! Open OrionApp to see changes.
)
echo.
pause
