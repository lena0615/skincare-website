// Get skin type from localStorage
let skinType = localStorage.getItem("skinType");

// If no result exists, redirect back to quiz
if (!skinType) {
    window.location.href = "quiz.html";
}

// Convert code to display text
let displayText = "";
let explanationText = "";

if (skinType === "oily") {

    displayText = "Oily Skin";

    explanationText = "Your answers suggest higher sebum production levels, which are commonly associated with oily skin. People with oily skin may experience shine, enlarged pores, or acne."

}

else if (skinType === "dry") {

    displayText = "Dry Skin";

    explanationText = "Your responses indicate lower oil production and higher levels of dryness. Dry skin often experiences tightness, flaking, and reduced natural moisture."

}

else if (skinType === "sensitive") {

    displayText = "Sensitive Skin";

    explanationText = "Your answers suggest that your skin may react easily to products or environmental changes. Sensitive skin can experience redness, irritation, or discomfort."

}

else if (skinType === "combination") {

    displayText = "Combination Skin";

    explanationText = "Your responses show characteristics of both oily and dry skin. Combination skin typically has an oily T-zone (forehead, nose, chin) while other areas remain normal or dry."}

else 
{
    // Safety fallback
    window.location.href = "quiz.html";}

// Display result on page
document.getElementById("main-result").innerText = displayText;

// Display explanation
document.getElementById("result-explanation").innerText = explanationText;

// Handle button click to go to detailed page
document.getElementById("details-btn").addEventListener("click", function() {

    if (skinType === "oily") 
        {window.location.href = "oil.html";}

    else if (skinType === "dry") 
        {window.location.href = "dry.html";}

    else if (skinType === "sensitive")
        {window.location.href = "sensitive.html";}

    else if (skinType === "combination") {
        window.location.href = "combination.html";}

});