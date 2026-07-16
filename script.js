function calculateROI() {

    let usage = parseFloat(document.getElementById("usage").value);
    let rate = parseFloat(document.getElementById("rate").value);
    let cost = parseFloat(document.getElementById("cost").value);
    let efficiency = parseFloat(document.getElementById("efficiency").value);

    if (!usage || !rate || !cost || !efficiency) {
        document.getElementById("result").innerHTML =
            "<p style='color:red;'>Please fill all fields correctly.</p>";
        return;
    }

    // Step 1: Monthly savings (if solar covers usage)
    let monthlySavings = usage * rate * (efficiency / 100);

    // Step 2: Annual savings
    let annualSavings = monthlySavings * 12;

    // Step 3: ROI (payback period in years)
    let roiYears = cost / annualSavings;

    // Step 4: Output
    document.getElementById("result").innerHTML = `
        <h3>Results</h3>
        <p><strong>Monthly Savings:</strong> $${monthlySavings.toFixed(2)}</p>
        <p><strong>Annual Savings:</strong> $${annualSavings.toFixed(2)}</p>
        <p><strong>Payback Period:</strong> ${roiYears.toFixed(1)} years</p>
    `;
}
