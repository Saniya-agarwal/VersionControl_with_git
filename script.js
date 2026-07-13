function openReservation() {
    document.getElementById("reservationModal").style.display = "flex";
}

function closeReservation() {
    document.getElementById("reservationModal").style.display = "none";
    document.getElementById("confirmation").innerText = "";
}

function confirmReservation() {
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (date && time) {
        document.getElementById("confirmation").innerText =
            "✨ Reservation confirmed for " + date + " at " + time;
    } else {
        document.getElementById("confirmation").innerText =
            "Please select both date and time.";
    }
}

function contact() {
    alert("📞 Contact: +91 98765 09090");
}

function emailCafe() {
    alert("📧 Email: lavande.cafe@gmail.com");
}



