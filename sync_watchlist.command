#!/bin/zsh

cd "/Users/raphaelli/Downloads/website" || exit 1

echo "Syncing watchlist.xlsx into script.js..."
python3 sync_watchlist_from_excel.py
echo ""
echo "Finished. Press Enter to close."
read
