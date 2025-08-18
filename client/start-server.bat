@echo off
cd /d "%~dp0"
echo Starting web server on port 8080...
echo Open your browser to: http://localhost:8080/test-voice.html
echo Press Ctrl+C to stop the server
python -m http.server 8080
pause 