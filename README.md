# Student Voice

A small web page where students can send feedback without giving their name.

## How it works

1. The student writes a message of up to 1,000 characters.
2. The page sends only the message text to a Google Apps Script.
3. The script saves it in a Google Sheet.

The form does not ask for a name, email or register number.

## Built with

HTML, CSS and JavaScript, with Google Apps Script and Google Sheets to store the feedback. There is nothing to install.

## Run it

```powershell
git clone https://github.com/rathishr-06/student-voice.git
cd student-voice
start index.html
```

To use your own Google Sheet, publish an Apps Script web app and put its address in `SCRIPT_URL` at the top of
`script.js`.

## Files

- `index.html`: the page
- `style.css`: colours, layout and animation
- `script.js`: character counter, checks and sending
