function findSmallest() {
    const arr = [34, 7, 23, 32, 5, 62];
    const result = document.getElementById("result");
  
    const smallest = Math.min(...arr);
    result.textContent = `The smallest number is: ${smallest}`;
    result.style.color = "green";
  }
  