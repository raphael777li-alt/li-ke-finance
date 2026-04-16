#!/bin/zsh

cd "/Users/raphaelli/Downloads/website" || exit 1

echo "Serving L&K Finance at http://localhost:8000"
echo "Press Control-C to stop the server."
python3 serve_site.py
