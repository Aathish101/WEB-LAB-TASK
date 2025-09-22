function countWords() {
    const text = document.getElementById("inputText").value.trim();
    const result = document.getElementById("result");
  
    if (text === "") {
      result.textContent = "Please enter some text.";
      result.style.color = "red";
      return;
    }
  
    // Split by spaces, filter out empty strings (in case of multiple spaces)
    const words = text.split(/\s+/).filter(word => word.length > 0);
    result.textContent = `Number of words: ${words.length}`;
    result.style.color = "green";
  }
  