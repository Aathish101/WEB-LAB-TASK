function findMax() {
    const arr = [10, 25, 3, 7, 89, 14];
    const max = Math.max(...arr);
    const result = document.getElementById("result");
    result.textContent = `The largest number in the array is: ${max}`;
    result.style.color = "green";
  }
  