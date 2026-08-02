#!/bin/bash

# Simple HTTP server for testing on iPhone
# Usage: ./start-server.sh

PORT=8000

echo "🚀 Starting local server..."
echo ""
echo "📱 To test on iPhone:"
echo "1. Make sure your iPhone is on the same Wi-Fi network as this Mac"
echo "2. Find your Mac's IP address:"
echo "   - Go to System Settings > Network > Wi-Fi > Details"
echo "   - Or run: ifconfig | grep 'inet ' | grep -v 127.0.0.1"
echo ""
echo "3. On your iPhone, open Safari and go to:"
echo "   http://[YOUR_MAC_IP]:$PORT"
echo ""
echo "Example: http://192.168.1.100:$PORT"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start Python HTTP server
python3 -m http.server $PORT

