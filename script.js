// Set event date and time
const eventDate = new Date("December 24, 2025 18:00:00").getTime();

// Update countdown every 1 second
setInterval(function() {
    const now = new Date().getTime();
    const diff = eventDate - now;

    // Calculate days, hours, minutes
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    // Display countdown
    document.getElementById("timer").innerHTML =
        days + " Days " + hours + " Hours " + minutes + " Minutes";
}, 1000);