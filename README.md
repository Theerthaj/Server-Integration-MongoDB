# Server Integration and MongoDB Connectivity – CIA 1

## Section B: Practical Programs (Q1–Q10)

This folder contains the ten practical questions from the supplied CIA-1 question paper.

### Contents

| File | Question |
|---|---|
| `q1-create-json-object.js` | Create a JSON-style JavaScript object |
| `q2-access-json-properties.js` | Access name and city properties |
| `q3-json-parse.js` | Convert a JSON string using `JSON.parse()` |
| `q4-json-stringify.js` | Convert a JavaScript object using `JSON.stringify()` |
| `q5-student.xml` | Student details in XML format |
| `q6-fetch-user-name.js` | Fetch user 1 and display the name |
| `q7-fetch-user-phone.js` | Fetch user 3 and display the phone number |
| `q8-display-multiple-users.js` | Fetch all users and display names using `forEach()` |
| `q9-fetch-company-info.js` | Fetch user 4 and display company name and website |
| `q10-fetch-error-handling.js` | Fetch user 1 and handle errors using `.catch()` |

## Requirements

- Node.js 18 or later (for built-in `fetch()`)
- Internet connection for Q6–Q10

Download Node.js: https://nodejs.org/

## How to run in VS Code

1. Extract this folder.
2. Open VS Code.
3. Select **File → Open Folder** and choose this project folder.
4. Open **Terminal → New Terminal**.
5. Run one JavaScript program at a time:

```bash
node q1-create-json-object.js
node q2-access-json-properties.js
node q3-json-parse.js
node q4-json-stringify.js
```

For the Fetch API programs, keep your internet connection on:

```bash
node q6-fetch-user-name.js
node q7-fetch-user-phone.js
node q8-display-multiple-users.js
node q9-fetch-company-info.js
node q10-fetch-error-handling.js
```

Open `q5-student.xml` in VS Code to view the XML document. It is an XML data file, not a JavaScript program.

## Expected outputs

### Q1
```text
{ name: 'Arun', age: 25, department: 'IT' }
```

### Q2
```text
Priya
Bangalore
```

### Q3
```text
Ravi
```

### Q4
```text
{"name":"Arun","age":25,"city":"Bangalore"}
```

### Q5
The XML file contains:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<student>
  <name>Kumar</name>
  <age>23</age>
  <department>CSE</department>
</student>
```

### Q6
```text
Leanne Graham
```

### Q7
The phone number returned for user 3 is displayed in the terminal.

### Q8
The names of all 10 sample users are displayed, one per line.

### Q9
The company name and website returned for user 4 are displayed, one per line.

### Q10
On success, the user 1 data object is displayed. If the request fails, an error message is displayed.

**Note:** Fetch API outputs depend on the live response and network availability. The code checks HTTP response status and catches request errors.

## Upload this project to GitHub

1. Sign in at https://github.com/
2. Click **New repository**.
3. Name it `Server-Integration-MongoDB-CIA1`.
4. Choose Public or Private according to your faculty's instructions.
5. Create the repository.
6. In the repository, choose **Add file → Upload files**.
7. Upload all files from this folder (including `README.md` and `package.json`).
8. Click **Commit changes**.
9. Copy the repository URL from your browser and submit that link.

Example repository URL format:
`https://github.com/YOUR-USERNAME/Server-Integration-MongoDB-CIA1`

Replace `YOUR-USERNAME` with your GitHub username. Do not submit the example URL; copy your actual repository URL after uploading.
