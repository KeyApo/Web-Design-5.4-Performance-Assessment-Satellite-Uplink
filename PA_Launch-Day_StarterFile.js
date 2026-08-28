/*
    Author: Keymy Aponte
    Date: 8/28/2026
    Purpose: 5.4 Performance Assessment
*/

/* =========================================
     COOKIE FUNCTIONS
========================================= */

function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));

    const expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${value};${expires};path=/`;
}

function getCookie(name) {
    const cookieName = name + "=";
    const cookieArray = document.cookie.split(";");

    for (let cookie of cookieArray) {
        cookie = cookie.trim();

        if (cookie.indexOf(cookieName) === 0) {
            return cookie.substring(cookieName.length);
        }
    }
    return "";
}

/* =========================================
     LIVE SERVER DETECTION
========================================= */

const isLiveServer = location.hostname === "localhost" || location.hostname === "127.0.0.1";

/* =========================================
     ELEMENT REFERENCES
========================================= */

const heroTitle = document.getElementById("heroTitle");
const heroText = document.getElementById("heroText");

const connectionStatus = document.getElementById("connectionStatus");
const lastUplink = document.getElementById("lastUplink");

const refreshButton = document.getElementById("refreshButton");
const hostInfo = document.getElementById("hostInfo");
const portInfo = document.getElementById("portInfo");
const protocolInfo = document.getElementById("protocolInfo");

/* =========================================
     DISPLAY LAST ONLINE
========================================= */

const previousVisit = getCookie("lastUplink");

if (previousVisit) {
    lastOnline.textContent = previousVisit;
}

/* =========================================
     UPLINK DETAILS
========================================= */

hostInfo.textContent = `PRIMARY COMMAND NODE: ${window.location.hostname}`;

if (window.location.port) {
    portInfo.textContent = `ACCESS GATEWAY: Port ${window.location.port}`;

} else {
    portInfo.textContent = "ACCESS GATEWAY: Default Port";
}

protocolInfo.textContent = `TRANSMISSION PROTOCOL: ${window.location.protocol.replace(":", "").toUpperCase()}`;

/* =========================================
     REFRESH BUTTON
========================================= */

refreshButton.addEventListener("click", function () {
    location.reload();
});

/* =========================================
     ACTIVATE UPLINK MODE
========================================= */

if (isLiveServer) {
    document.body.classList.add("uplink-mode");

    heroTitle.textContent = "SATELLITE UPLINK ESTABLISHED";
    
    heroText.innerHTML = `
        ACCESSING GLOBAL NODES...<br>
        SATELLITE RELAY SYNCHRONIZED...<br>
        WELCOME OPERATIVE
    `;

    connectionStatus.textContent = "NETWORK ACTIVE";

    const now = new Date().toLocaleString();
    setCookie("lastOnline", now, 30);
    lastOnline.textContent = now;

} else {
    heroTitle.textContent = "SYSTEM STANDBY";
    heroText.innerHTML = `Awaiting Satellite Access...<br>`;
    connectionStatus.textContent = "OFFLINE";
}