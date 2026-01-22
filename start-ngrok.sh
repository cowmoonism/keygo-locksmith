#!/bin/bash

# Start local server and ngrok tunnel for remote testing
# Usage: ./start-ngrok.sh

PORT=8000

echo "🚀 Starting local server on port $PORT..."
echo ""

# Start Python HTTP server in background
python3 -m http.server $PORT > /dev/null 2>&1 &
SERVER_PID=$!

echo "✅ Local server started (PID: $SERVER_PID)"
echo ""

# Wait a moment for server to start
sleep 2

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo "❌ ngrok is not installed!"
    echo ""
    echo "📦 Install ngrok:"
    echo "   brew install ngrok"
    echo ""
    echo "   Or download from: https://ngrok.com/download"
    echo ""
    kill $SERVER_PID
    exit 1
fi

echo "🌐 Starting ngrok tunnel..."
echo ""
echo "📱 Your public URL will appear below:"
echo "   (Share this URL with testers in other cities)"
echo ""
echo "Press Ctrl+C to stop both server and ngrok"
echo ""

# Start ngrok
ngrok http $PORT

# Cleanup on exit
echo ""
echo "🛑 Stopping server..."
kill $SERVER_PID 2>/dev/null
echo "✅ Done!"

