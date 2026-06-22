const frame1 = document.getElementById("frame1");
const frame2 = document.getElementById("frame2");
const log = document.getElementById("log");

window.addEventListener("message", (event) => {

    const data = event.data;

    if (data.type === "FORMAT_SYNC") {

        // Message from Frame A
        if (event.source === frame1.contentWindow) {

            frame2.contentWindow.postMessage(
                data,
                "*"
            );

            addLog(
                "Frame A",
                "Frame B",
                data.action
            );
        }

        // Message from Frame B
        else if (event.source === frame2.contentWindow) {

            frame1.contentWindow.postMessage(
                data,
                "*"
            );

            addLog(
                "Frame B",
                "Frame A",
                data.action
            );
        }
    }
});


function addLog(from, to, action) {

    const p = document.createElement("p");

    p.textContent = `${from} → ${to} (${action})`;

    log.appendChild(p);

    // Auto scroll to latest log
    log.scrollTop = log.scrollHeight;
}