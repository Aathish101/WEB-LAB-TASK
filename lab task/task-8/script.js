function countDigits() {
    const num = document.getElementById("digitNumber").value.trim();
    const result = document.getElementById("result");
  
    if (num === "") {
      result.textContent = "Please enter a number.";
      result.style.color = "red";
      return;
    }
  
    // Remove possible negative sign or decimal point for counting digits
    const digitsOnly = num.replace(/[-.]/g, '');
    result.textContent = `Number of digits: ${digitsOnly.length}`;
    result.style.color = "green";
  }
  