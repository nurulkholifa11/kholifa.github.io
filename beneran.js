function updatetime() {
    let now = new Date();
    document.getElementById("Jakarta").innerText = now.toLocaleTimeString ("id-ID", {timeZone:"Asia/Jakarta"});
}
setInterval(updatetime, 1000);
updatetime();


function toggledarkmode() {
    document.body.classList.toggle('dark-mode');
}

function showAlert() {
    alert(
        "JELAJAHI ZOOTOPIA!!!"
    )
}