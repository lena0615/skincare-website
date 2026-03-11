document.getElementById("quiz-form").addEventListener("submit", function(e) {

    e.preventDefault();

    // --- Calculate Scores ---
    let oilScore = 0;
    let dryScore = 0;
    let senScore = 0;

    oilScore += parseInt(document.querySelector('input[name="oil1"]:checked').value)*2;
    oilScore += parseInt(document.querySelector('input[name="oil2"]:checked').value)*1;

    dryScore += parseInt(document.querySelector('input[name="dry1"]:checked').value)*2;
    dryScore += parseInt(document.querySelector('input[name="dry2"]:checked').value)*1;

    senScore += parseInt(document.querySelector('input[name="sen1"]:checked').value)*1;
    senScore += parseInt(document.querySelector('input[name="sen2"]:checked').value)*2;

    // --- Determine Skin Type ---
    let skinType = "";

    let maxScore = Math.max(oilScore, dryScore, senScore);

    let oilIsMax = oilScore === maxScore;
    let dryIsMax = dryScore === maxScore;
    let senIsMax = senScore === maxScore;

    // Priority Rule
    if (senIsMax && (oilIsMax || dryIsMax)) 
        {skinType = "sensitive";}
    else if (oilIsMax && dryIsMax)
        {skinType = "combination";}
    else if (oilIsMax) 
        {skinType = "oily";}
    else if (dryIsMax) 
        {skinType = "dry";}
    else 
        { skinType = "sensitive"; }

    // --- Store & Redirect ---
    localStorage.setItem("skinType", skinType);

    window.location.href = "result.html"});