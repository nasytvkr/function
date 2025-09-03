let number = parseInt(prompt("Enter your number:")); // Parse to integer for safety

function isPrimeNumber(number) {
    if (number <= 1) {
        return false; // Numbers <= 1 are not prime
    }
    if (number <= 3) {
        return true; // 2 and 3 are prime
    }
    if (number % 2 === 0 || number % 3 === 0) {
        return false; // Early check for even numbers or multiples of 3
    }
    // Check divisibility from 5 up to sqrt(number), stepping by 6 (skipping multiples of 2/3)
    for (let i = 5; i * i <= number; i += 6) {
        if (number % i === 0 || number % (i + 2) === 0) {
            return false;
        }
    }
    return true;
}

function isPerfectNumber(number) {
    if (number <= 1) {
        return false; // Perfect numbers are positive integers > 1
    }
    let sum = 1; // 1 is always a proper divisor
    // Find proper divisors up to sqrt(number)
    for (let i = 2; i * i <= number; i++) {
        if (number % i === 0) {
            sum += i;
            if (i !== number / i) {
                sum += number / i; // Add the pair divisor if not a square
            }
        }
    }
    return sum === number; // Check if sum of proper divisors equals number
}

// Call the functions and output results
if (isPrimeNumber(number)) {
    console.log("The number is prime.");
} else {
    console.log("The number is not prime.");
}

if (isPerfectNumber(number)) {
    console.log("The number is perfect.");
} else {
    console.log("The number is not perfect.");
}