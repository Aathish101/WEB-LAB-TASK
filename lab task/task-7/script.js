function findSecondLargest() {
    const arr = [12, 45, 7, 89, 23];
    const result = document.getElementById("result");
  
    let uniqueArr = [...new Set(arr)]; // Remove duplicates
    uniqueArr.sort((a, b) => b - a); // Sort descending
  
    if (uniqueArr.length < 2) {
      result.textContent = "Array does not have a second largest number.";
      result.style.color = "red";
    } else {
      result.textContent = `Second largest number is: ${uniqueArr[1]}`;
      result.style.color = "green";
    }
  }
  