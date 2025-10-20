// API Configuration
const API_URL = "https://api.minzzcodex.cloud/api/cek-nickname";

// E-Wallet Icons Mapping
const ewalletIcons = {
  GOPAY: "fab fa-google-pay",
  DANA: "fas fa-wallet",
  OVO: "fas fa-mobile-alt",
  SHOPEEPAY: "fas fa-shopping-bag",
  LINKAJA: "fas fa-link",
  BCA: "fas fa-university",
  BRI: "fas fa-university",
  BNI: "fas fa-university",
  Mandiri: "fas fa-university",
  Permata: "fas fa-university",
  Danamon: "fas fa-university",
};

// Get DOM Elements
const form = document.getElementById("checkForm");
const ewalletSelect = document.getElementById("ewallet");
const userIdInput = document.getElementById("userId");
const zoneIdInput = document.getElementById("zoneId");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");

// Form Submit Handler
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const ewallet = ewalletSelect.value;
  const userId = userIdInput.value.trim();
  const zoneId = zoneIdInput.value.trim();

  if (!ewallet || !userId) {
    showError("Mohon lengkapi data yang diperlukan");
    return;
  }

  await checkAccount(ewallet, userId, zoneId);
});

// Check Account Function
async function checkAccount(code, userId, zoneId) {
  // Show loading state
  showLoading();

  // Disable submit button
  submitBtn.disabled = true;
  submitBtn.innerHTML =
    '<i class="fas fa-circle-notch fa-spin"></i><span>Memeriksa...</span>';

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        zone_id: zoneId || "",
        code: code,
      }),
    });

    // Log response untuk debugging
    console.log("Response Status:", response.status);
    console.log("Response OK:", response.ok);

    const data = await response.json();
    console.log("Response Data:", data);

    if (response.ok) {
      // Check if account exists based on response
      if (data.status === true || data.success === true || data.data) {
        showSuccess(data, code, userId);
      } else {
        showNotFound(code, userId);
      }
    } else {
      showError(data.message || "Terjadi kesalahan saat memeriksa akun");
    }
  } catch (error) {
    console.error("Error Detail:", error);
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);

    // Memberikan pesan error yang lebih spesifik
    let errorMessage = "Tidak dapat terhubung ke server.";

    if (
      error.name === "TypeError" &&
      error.message.includes("Failed to fetch")
    ) {
      errorMessage =
        "Tidak dapat terhubung ke server. Kemungkinan penyebab:<br>" +
        "• Server API sedang down atau tidak merespons<br>" +
        "• Masalah CORS (Cross-Origin Resource Sharing)<br>" +
        "• Koneksi internet terputus<br><br>" +
        "<small>Silakan coba lagi atau hubungi administrator API.</small>";
    } else if (error instanceof SyntaxError) {
      errorMessage =
        "Server memberikan respons yang tidak valid. Silakan coba lagi.";
    }

    showError(errorMessage);
  } finally {
    // Re-enable submit button
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-search"></i><span>Cek Akun</span>';
  }
}

// Show Loading State
function showLoading() {
  resultDiv.className = "result loading";
  resultDiv.innerHTML = `
        <div class="result-content">
            <div class="result-icon">
                <i class="fas fa-circle-notch fa-spin"></i>
            </div>
            <div class="result-text">
                <h3>Sedang Memeriksa...</h3>
                <p>Mohon tunggu sebentar</p>
            </div>
        </div>
    `;
}

// Show Success Result
function showSuccess(data, code, userId) {
  const accountName =
    data.data?.nickname ||
    data.data?.name ||
    data.nickname ||
    data.name ||
    "Akun Ditemukan";
  const icon = ewalletIcons[code] || "fas fa-check-circle";

  resultDiv.className = "result success";
  resultDiv.innerHTML = `
        <div class="result-content">
            <div class="result-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <div class="result-text">
                <h3>✓ Akun Ditemukan!</h3>
                <p>Akun e-wallet berhasil diverifikasi</p>
                <div class="account-info">
                    <div class="info-item">
                        <strong><i class="${icon}"></i> E-Wallet:</strong>
                        <span>${code}</span>
                    </div>
                    <div class="info-item">
                        <strong><i class="fas fa-user"></i> Nama Akun:</strong>
                        <span>${accountName}</span>
                    </div>
                    <div class="info-item">
                        <strong><i class="fas fa-phone"></i> User ID:</strong>
                        <span>${userId}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Show Not Found Result
function showNotFound(code, userId) {
  resultDiv.className = "result error";
  resultDiv.innerHTML = `
        <div class="result-content">
            <div class="result-icon">
                <i class="fas fa-times-circle"></i>
            </div>
            <div class="result-text">
                <h3>✗ Akun Tidak Ditemukan</h3>
                <p>Tidak ada akun ${code} yang terdaftar dengan nomor ${userId}</p>
                <div class="account-info">
                    <div class="info-item">
                        <strong>Saran:</strong>
                    </div>
                    <p style="font-size: 13px; margin-top: 8px; color: var(--text-secondary);">
                        • Periksa kembali nomor yang dimasukkan<br>
                        • Pastikan e-wallet yang dipilih sudah benar<br>
                        • Pastikan akun sudah terdaftar di ${code}
                    </p>
                </div>
            </div>
        </div>
    `;
}

// Show Error Message
function showError(message) {
  resultDiv.className = "result error";
  resultDiv.innerHTML = `
        <div class="result-content">
            <div class="result-icon">
                <i class="fas fa-exclamation-circle"></i>
            </div>
            <div class="result-text">
                <h3>Terjadi Kesalahan</h3>
                <p>${message}</p>
            </div>
        </div>
    `;
}

// Input Validation - Only allow numbers for User ID
userIdInput.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/[^0-9]/g, "");
});

// Auto-focus on User ID when E-Wallet is selected
ewalletSelect.addEventListener("change", () => {
  if (ewalletSelect.value) {
    userIdInput.focus();
  }
});

// Clear result when form fields change
[ewalletSelect, userIdInput, zoneIdInput].forEach((element) => {
  element.addEventListener("input", () => {
    if (
      !resultDiv.classList.contains("hidden") &&
      !resultDiv.classList.contains("loading")
    ) {
      resultDiv.classList.add("hidden");
    }
  });
});
