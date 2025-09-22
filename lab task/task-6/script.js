function checkPalindrome() {
    const str = document.getElementById("palindromeInput").value.toLowerCase().replace(/[\W_]/g, '');
    const result = document.getElementById("result");
  
    if (str === "") {
      result.textContent = "Please enter a string.";
      result.style.color = "red";
      return;
    }
  
    const reversed = str.split('').reverse().join('');
    if (str === reversed) {
      result.textContent = "It's a Palindrome!";
      result.style.color = "green";
    } else {
      result.textContent = "Not a Palindrome.";
      result.style.color = "red";
    }
  }
  