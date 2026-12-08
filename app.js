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
// Activity 7 - Selector Forms and Live Interaction

// 1. Select HTML elements

const matchSelect = document.getElementById("matchSelect");

const standSelect = document.getElementById("standSelect");

const ticketQuantity = document.getElementById("ticketQuantity");

const bookingForm = document.getElementById("bookingForm");

// 2. Select Summary elements

const summaryMatch = document.getElementById("summaryMatch");

const summaryStand = document.getElementById("summaryStand");

const summaryPrice = document.getElementById("summaryPrice");

const summaryQuantity = document.getElementById("summaryQuantity");

const totalPrice = document.getElementById("totalPrice");


// 3. Check whether Activity 7 form exists

if (
    matchSelect &&
    standSelect &&
    ticketQuantity &&
    bookingForm
) {

    // 4. Update Booking Summary

    function updateBookingSummary() {

        const selectedMatch = matchSelect.value;

        const selectedStand = standSelect.value;

        const quantity = Number(ticketQuantity.value);

        const selectedOption =
            standSelect.options[standSelect.selectedIndex];

        const price = Number(selectedOption.dataset.price) || 0;

        const total = price * quantity;

        // Display selected details

        summaryMatch.textContent =
            selectedMatch || "Not selected";

        summaryStand.textContent =
            selectedStand || "Not selected";

        summaryPrice.textContent =
            price.toLocaleString("en-IN");

        summaryQuantity.textContent = quantity;

        totalPrice.textContent =
            total.toLocaleString("en-IN");

        showToast("Booking Summary Updated Successfully!");
    }


    // 5. Add Event Listeners

    matchSelect.addEventListener(
        "change",
        updateBookingSummary
    );

    standSelect.addEventListener(
        "change",
        updateBookingSummary
    );

    ticketQuantity.addEventListener(
        "input",
        updateBookingSummary
    );


    // 6. Handle Form Submission

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const quantity = Number(ticketQuantity.value);

        if (!matchSelect.value || !standSelect.value) {

            showToast("Please select Match and Stand!");

            return;
        }

        if (
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            quantity > 10
        ) {

            showToast("Enter quantity between 1 and 10!");

            return;
        }

        updateBookingSummary();

    });

}