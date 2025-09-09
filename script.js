document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("farmerForm")
    const submitBtn = document.getElementById("submitBtn")
    const confirmCheckbox = document.getElementById("confirm")
  
    // Enable/disable submit button based on confirmation checkbox
    confirmCheckbox.addEventListener("change", function () {
      submitBtn.disabled = !this.checked
    })
  
    // Handle form submission
    form.addEventListener("submit", (e) => {
      e.preventDefault()
  
      // Collect form data
      const formData = new FormData(form)
      const data = {}
  
      for (const [key, value] of formData.entries()) {
        data[key] = value
      }
  
      // Add checkbox states
      data.whatsapp = document.getElementById("whatsapp").checked
      data.confirm = document.getElementById("confirm").checked
  
      console.log("Form submitted:", data)
  
      // Show success message (you can replace this with actual submission logic)
      alert("Registration submitted successfully!")
    })
  
    // Handle file uploads with preview
    const idFileInput = document.getElementById("idFile")
    const photoFileInput = document.getElementById("photoFile")
  
    idFileInput.addEventListener("change", function (e) {
      const file = e.target.files[0]
      if (file) {
        const uploadArea = this.parentElement.querySelector(".upload-area")
        uploadArea.innerHTML = `
                  <svg class="upload-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M9 12l2 2 4-4"/>
                      <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c2.12 0 4.04.74 5.56 1.97"/>
                  </svg>
                  <p style="color: #059669; font-weight: 500;">${file.name}</p>
              `
      }
    })
  
    photoFileInput.addEventListener("change", function (e) {
      const file = e.target.files[0]
      if (file) {
        const uploadArea = this.parentElement.querySelector(".upload-area")
        const reader = new FileReader()
  
        reader.onload = (e) => {
          uploadArea.innerHTML = `
                      <div style="width: 64px; height: 64px; border-radius: 50%; overflow: hidden; margin: 0 auto 0.5rem;">
                          <img src="${e.target.result}" alt="Preview" style="width: 100%; height: 100%; object-fit: cover;">
                      </div>
                      <p style="color: #059669; font-weight: 500;">${file.name}</p>
                  `
        }
  
        reader.readAsDataURL(file)
      }
    })
  
    // Form validation
    const requiredFields = form.querySelectorAll("[required]")
  
    requiredFields.forEach((field) => {
      field.addEventListener("blur", function () {
        if (!this.value.trim()) {
          this.style.borderColor = "#ef4444"
        } else {
          this.style.borderColor = "#d1d5db"
        }
      })
  
      field.addEventListener("input", function () {
        if (this.value.trim()) {
          this.style.borderColor = "#d1d5db"
        }
      })
    })
  })
  