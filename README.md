# Bidirectional Rich Text Sync Across Iframes

## Overview

This project demonstrates real-time bidirectional synchronization of a rich text editor across two iframes using `window.postMessage()`.

Each iframe contains a rich text editor with formatting options:

* Bold
* Italic
* Strikethrough

When a user edits or formats text in one iframe, the updated HTML content is sent to the host page. The host acts as a message broker and relays the update to the other iframe in real time.

---

## Architecture

```
Frame A
   |
   | postMessage
   v

Host Page
(Message Broker)

   ^
   | postMessage
   |

Frame B
```

Communication Flow:

```
Frame A  →  Host  →  Frame B

Frame B  →  Host  →  Frame A
```

---

## Features

* Two iframes with independent rich text editors
* Content editable editor area
* Bold formatting
* Italic formatting
* Strikethrough formatting
* Real-time bidirectional synchronization
* Host page acts as a message broker
* Text synchronization while typing
* Action log for all sync events
* Infinite loop prevention using a synchronization flag

---

## Technologies Used

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* window.postMessage API
* ContentEditable

---

## Project Structure

```
bidirectional-richtext-sync/

│── index.html
│── host.js
│── editor.html
│── editor.js
│── style.css
└── README.md
```

---

## Message Payload

The following message format is used for communication between iframes and the host:

```javascript
{
    type: "FORMAT_SYNC",
    action: "bold" | "italic" | "strikeThrough" | "typing",
    html: "<p>Hello World</p>"
}
```

---

## How It Works

1. User types or applies formatting in one iframe.
2. The iframe sends the updated HTML to the host using `window.parent.postMessage()`.
3. The host identifies the source iframe.
4. The host relays the message to the other iframe.
5. The receiving iframe updates its editor content.
6. A synchronization flag prevents infinite message loops.

---

## Infinite Loop Prevention

To avoid rebroadcasting updates endlessly, the project uses an `isRemoteUpdate` flag.

```javascript
let isRemoteUpdate = false;
```

When a remote update is received:

* The flag is set to `true`
* Editor content is updated
* Broadcasting is skipped
* The flag is reset to `false`

---

## Running the Project

1. Clone or download the project.

2. Open the project in VS Code.

3. Install the Live Server extension.

4. Open `index.html`.

5. Click **Open with Live Server**.

6. Open the browser and test:

* Type in Frame A → updates Frame B
* Type in Frame B → updates Frame A
* Apply Bold / Italic / Strike → formatting syncs in real time

---

## Future Improvements

* Cursor position preservation
* Undo / Redo synchronization
* Toolbar active state
* Enhanced origin validation
* Rich text commands using Selection and Range APIs

---

## Author

Nikhil Ramesh Mali

Engineering Intern Assessment Submission for EduChunks
