@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
echo Current Path: %PATH%
call npm install
if %ERRORLEVEL% neq 0 (
    echo npm install failed with error level %ERRORLEVEL%
    exit /b %ERRORLEVEL%
)
echo npm install completed successfully.
