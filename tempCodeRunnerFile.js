function monthlySavings(payments, livingCost) {

  
    if (!Array.isArray(payments) || typeof livingCost !== "number") {
        return "invalid input";
    }

    var total = 0;

    for (var i = 0; i < payments.length; i++) {

        if (payments[i] >= 3000) {
           
            total += payments[i] - (payments[i] * 0.20);
        } else {
            total += payments[i];
        }
    }

    var savings = total - livingCost;

    if (savings >= 0) {
        return savings;
    } else {
        return "earn more";
    }
}

console.log(monthlySavings([1000, 2000, 3000], 5400));