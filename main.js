// main.js
// Starts everything.

addStyle();
buildPage();
startDemo();
startLesson();
startMemory();

const copyButton = document.getElementById("copyButton");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = "Copied";
  } catch {
    copyButton.textContent = "Select the address";
  }
  setTimeout(() => (copyButton.textContent = "Copy email"), 2000);
});
