const SERVER_BASE_URL = "https://sgtlxnqd-3000.brs.devtunnels.ms";
const WS_URL = "wss://sgtlxnqd-3000.brs.devtunnels.ms";

const myfetch = async function (url, payload) {
    return await fetch(SERVER_BASE_URL + url, {
        method: "POST",
        body: JSON.stringify(payload),
        credentials: "include",
        headers: { "Content-Type": "application/json" },
    }).then((res) => res.json());
}

export { SERVER_BASE_URL, WS_URL, myfetch };