// ===== IMAGE POPUP (SAFE VERSION) =====
const images = document.querySelectorAll('.image-container img');
const popup = document.querySelector('.pop-image');
const popupImg = document.querySelector('.pop-image img');
const closeBtn = document.querySelector('.pop-image span');

if (images && popup && popupImg && closeBtn) {
    images.forEach(image => {
        image.onclick = () => {
            popup.style.display = 'block';
            popupImg.src = image.getAttribute('src');
        };
    });

    closeBtn.onclick = () => {
        popup.style.display = 'none';
    };
}


// ===== FORM HANDLING =====
const form = document.getElementById("donationForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email") ? document.getElementById("email").value.trim() : "";
        const type = document.getElementById("donation").value;
        const address = document.getElementById("address").value.trim();
        const message = document.getElementById("message").value.trim();

        // ✅ REGEX PATTERNS
        const nameRegex = /^[A-Za-z\s]{3,30}$/;
        const phoneRegex = /^[6-9]\d{9}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        
        if (!nameRegex.test(name)) {
            alert("Name should contain only letters and be 3–30 characters long");
            return;
        }

        
        if (!phoneRegex.test(phone)) {
            alert("Enter a valid 10-digit mobile number");
            return;
        }

        

        

        
        if (address.length < 5) {
            alert("Address must be at least 5 characters long");
            return;
        }

        
        if (message.length > 200) {
            alert("Message should not exceed 200 characters");
            return;
        }

        
        console.log({
            name,
            phone,
            type,
            address,
            message
        });

        alert("Donation submitted successfully!");

        form.reset();
    });
}
