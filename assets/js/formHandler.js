

// Initialize EmailJS
(function () {
    emailjs.init("YmkF7EIuGCxmNhsYs");
})();

function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;

    // Loading State
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
        <span class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24">
                <circle class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4">
                </circle>

                <path class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z">
                </path>
            </svg>

            Sending...
        </span>
    `;

    // Read UTM values from URL
    const urlParams = new URLSearchParams(window.location.search);

    const formData = {
        name: form.querySelector('[name="name"]').value,
        email: form.querySelector('[name="email"]').value,
        phone: form.querySelector('[name="phone"]').value,

        project_name: "Nambiyar Villas Bannerghatta Road",

        utm_source: urlParams.get("utm_source") || "organic",
        utm_medium: urlParams.get("utm_medium") || "organic",
        utm_campaign: urlParams.get("utm_campaign") || "organic",
        utm_term: urlParams.get("utm_term") || "organic",
        utm_device: urlParams.get("utm_device") || "organic",

        page_url: window.location.href
    };

    emailjs.send(
        "service_qfr0ab6",
        "template_9waux8i",
        formData
    )
        .then(() => {
            console.log(formData, "form data");
            form.reset();

            window.location.href = "./thankyou.html";
        })
        .catch((error) => {

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            console.error(error);

            alert("Failed to send message");
        });
}



// Attach forms
document.addEventListener("DOMContentLoaded", function () {

    const contactForm =
        document.getElementById("contactForm");

    const modalForm =
        document.getElementById("modalForm");

    if (contactForm)
        contactForm.addEventListener(
            "submit",
            handleSubmit
        );

    if (modalForm)
        modalForm.addEventListener(
            "submit",
            handleSubmit
        );
});





// // Initialize EmailJS
// (function () {
//     emailjs.init("YmkF7EIuGCxmNhsYs");
// })();

// function handleSubmit(e) {
//     e.preventDefault();

//     const form = e.target;

//     // Submit Button
//     const submitBtn = form.querySelector('button[type="submit"]');

//     // Store original text
//     const originalBtnText = submitBtn.innerHTML;

//     // Loading State
//     submitBtn.disabled = true;
//     submitBtn.innerHTML = `
//         <span class="flex items-center justify-center gap-2">
//             <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
//                 <path class="opacity-75" fill="currentColor"
//                     d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z">
//                 </path>
//             </svg>
//             Sending...
//         </span>
//     `;

//     const formData = {
//         name: form.querySelector('input[name="name"]').value,
//         email: form.querySelector('input[name="email"]').value,
//         phone: form.querySelector('input[name="phone"]').value,
//         project_name: "Godrej Row House Hoskote"
//     };

//     emailjs.send(
//         "service_qfr0ab6",
//         "template_9waux8i",
//         {
//             name: formData.name,
//             email: formData.email,
//             phone: formData.phone,
//             project_name: formData.project_name
//         }
//     )
//     .then(() => {
//         form.reset();
//         window.location.href = "./thankyou.html";
//     })
//     .catch((error) => {

//         // Restore Button
//         submitBtn.disabled = false;
//         submitBtn.innerHTML = originalBtnText;

//         alert("Failed to send message.");
//         console.error(error);
//     });
// }

// // Attach to both forms
// document.addEventListener("DOMContentLoaded", function () {
//     const contactForm = document.getElementById("contactForm");
//     const modalForm = document.getElementById("modalForm");

//     if (contactForm) contactForm.addEventListener("submit", handleSubmit);
//     if (modalForm) modalForm.addEventListener("submit", handleSubmit);
// });

