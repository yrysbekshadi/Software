# Code-based version

A static JavaScript application. Validation, booking decisions and DOM output are separate modules.

## Requirements

- Python 3 (only to serve the static files)
- Node.js 20+ (only to run tests)

## Run

```bash
cd sis-06/code
python3 -m http.server 8000
# open http://localhost:8000 in a browser
```

## Test

```bash
cd sis-06/code
node --test
```

All data in the demonstration is fictional. The browser app stores no data and sends no network requests.
