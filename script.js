// ============================================
// GOOGLE APPS SCRIPT URL
// ============================================

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyiMr6ble6LSyR1bhqcrfvw5GTeuPju1gt9topSNU_O_SNTX8KotJ-cGYoUC0Bw6kUP/exec";

// ============================================
// GET HTML ELEMENTS
// ============================================

const feedbackBox = document.getElementById("feedback");
const counter = document.getElementById("counter");
const submitBtn = document.getElementById("submitBtn");
const thankYou = document.getElementById("thankYou");

// ============================================
// CHARACTER COUNTER
// ============================================

feedbackBox.addEventListener("input", () => {
  counter.textContent = feedbackBox.value.length;
});

// ============================================
// SUBMIT FEEDBACK
// ============================================

submitBtn.addEventListener("click", async () => {
  const feedback = feedbackBox.value.trim();

  // ----------------------------------------
  // VALIDATION
  // ----------------------------------------

  if (feedback.length === 0) {
    alert("Please share your opinion.");

    return;
  }

  if (feedback.length < 5) {
    alert("Please enter a little more detail.");

    return;
  }

  // ========================================
  // SAVE ORIGINAL FEEDBACK
  // ========================================

  const originalFeedback = feedback;

  // ========================================
  // IMMEDIATE UI RESPONSE
  // ========================================

  // Clear textbox immediately
  feedbackBox.value = "";

  // Reset counter
  counter.textContent = "0";

  // Show thank-you immediately
  thankYou.style.display = "block";

  // Scroll to thank-you message
  thankYou.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });

  // Disable button temporarily
  submitBtn.disabled = true;

  submitBtn.textContent = "Saving...";

  // ========================================
  // SEND TO GOOGLE SHEETS
  // ========================================

  try {
    const response = await fetch(SCRIPT_URL, {
      method: "POST",

      body: JSON.stringify({
        feedback: originalFeedback,
      }),
    });

    // ------------------------------------
    // READ RESPONSE
    // ------------------------------------

    const result = await response.json();

    // ------------------------------------
    // SUCCESS
    // ------------------------------------

    if (result.success) {
      submitBtn.textContent = "Submitted ✓";
    }

    // ------------------------------------
    // SERVER ERROR
    // ------------------------------------
    else {
      submitBtn.textContent = "Try Again";

      console.error("Server Error:", result.message);
    }
  } catch (error) {
    // ========================================
    // CONNECTION ERROR
    // ========================================

    console.error("Submission Error:", error);

    submitBtn.textContent = "Try Again";
  }

  // ========================================
  // ENABLE BUTTON AGAIN
  // ========================================

  setTimeout(() => {
    submitBtn.disabled = false;

    submitBtn.textContent = "➤ Submit";
  }, 1500);
});
