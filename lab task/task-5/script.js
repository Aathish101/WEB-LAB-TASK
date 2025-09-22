function calculateFactorial() {
    const num = parseInt(document.getElementById("factorialNumber").value);
    const result = document.getElementById("result");
  
    if (isNaN(num) || num < 0) {
      result.textContent = "Please enter a non-negative integer.";
      result.style.color = "red";
      return;
    }
  
    let factorial = 1;
    for (let i = 2; i <= num; i++) {
      factorial *= i;
    }
  
    result.textContent = `${num}! = ${factorial}`;
    result.style.color = "green";
  }
  