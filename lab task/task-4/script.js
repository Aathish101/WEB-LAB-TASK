function countVowels() {
    const str = document.getElementById("inputString").value.toLowerCase();
    const result = document.getElementById("result");
  
    if (str === "") {
      result.textContent = "Please enter a string.";
      result.style.color = "red";
      return;
    }
  
    // Count vowels using filter()
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const count = [...str].filter(char => vowels.includes(char)).length;
  
    result.textContent = `Number of vowels: ${count}`;
    result.style.color = "green";
  }
  