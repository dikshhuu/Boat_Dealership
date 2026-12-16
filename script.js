
// Wait until the HTML page is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Get the inquiry form elements
    const boatSelect = document.getElementById("boat");
    const inquiryForm = document.getElementById("inquiryForm");
    const successMessage = document.getElementById("successMessage");

    // Check whether the inquiry form exists
    if (!boatSelect || !inquiryForm) {
        return;
    }

    // Read the boat selection from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const selectedBoat = urlParams.get("boat");

    // Automatically select the requested boat
    if (selectedBoat) {
        boatSelect.value = selectedBoat;
    }

    // Handle form submission
    inquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Check HTML form validation
        if (!inquiryForm.checkValidity()) {
            inquiryForm.reportValidity();
            return;
        }

        // Display a thank-you message
        successMessage.hidden = false;

        // Reset the form
        inquiryForm.reset();

    });

});
