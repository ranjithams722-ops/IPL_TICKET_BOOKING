// Activity 5 - JavaScript Basics

// 1. Toast Notification
function showToast(message) {

    const oldToast = document.querySelector(".toast-message");

    if (oldToast) {
        oldToast.remove();
    }

    const toast = document.createElement("div");

    toast.className = "toast-message";
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.remove();
    }, 3000);
}


// 2. Smooth Scrolling
function scrollToBooking() {

    const bookingForm = document.querySelector("#booking");

    if (bookingForm) {

        bookingForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        showToast("Taking you to the booking form!");

    } else {

        console.log("Booking section not found!");
    }
}


// 3. Handle Page Loading
document.addEventListener("DOMContentLoaded", function () {

    if (window.location.hash === "#booking") {

        setTimeout(function () {
            scrollToBooking();
        }, 500);
    }

});
showToast("javaScript is working!");