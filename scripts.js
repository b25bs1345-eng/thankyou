```javascript
document.addEventListener("DOMContentLoaded", function () {
    console.log("Thank you page loaded successfully.");

    const homeButton = document.querySelector(".home-button");

    if (homeButton) {
        homeButton.addEventListener("click", function () {
            console.log("Returning to the main website...");
        });
    }
});
```
