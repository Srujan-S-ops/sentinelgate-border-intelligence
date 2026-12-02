const url = "https://eoianicrxfuprvnfossq.supabase.co/rest/v1/system_settings?select=*";
const anonKey = "sb_publishable_MIKz5fGSiuTWWOS8EVWfhQ_n1Tbct07";

console.log("Testing live Supabase connectivity via native fetch...");
fetch(url, {
    headers: {
        "apikey": anonKey,
        "Authorization": `Bearer ${anonKey}`
    }
})
.then(res => {
    console.log("HTTP Status:", res.status);
    return res.json();
})
.then(data => {
    if (Array.isArray(data)) {
        console.log("Connection successful! Response data length:", data.length);
        console.log("Response sample data:", JSON.stringify(data.slice(0, 2), null, 2));
    } else {
        console.log("Error response from Supabase:", JSON.stringify(data, null, 2));
    }
})
.catch(err => {
    console.error("Connection Error:", err);
});
