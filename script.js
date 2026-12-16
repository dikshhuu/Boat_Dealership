
document.addEventListener("DOMContentLoaded", function () {

    const boatSelect = document.getElementById("boat");
    const inquiryForm = document.getElementById("inquiryForm");
    const successMessage = document.getElementById("successMessage");

    // Stop if the inquiry form is not on this page
    if (!boatSelect || !inquiryForm) { 
        return;
    }

    // Read the selected boat from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const selectedBoat = urlParams.get("boat");

    // Automatically select the correct boat
    const validBoats = ["terhi", "nordic", "coastal"];

    if (validBoats.includes(selectedBoat)) {
        boatSelect.value = selectedBoat;
    }

    // Handle inquiry form submission
    inquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Check required fields and HTML validation
        if (!inquiryForm.checkValidity()) {
            inquiryForm.reportValidity();
            return;
        }

        // Save the selected boat before resetting
        const previousBoat = boatSelect.value;

        // Show thank-you message
        successMessage.hidden = false;

        // Clear the form
        inquiryForm.reset();

        // Restore the boat selection
        boatSelect.value = previousBoat;

    });

});
