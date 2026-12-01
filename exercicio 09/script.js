let fib = [1, 1];

for (let i = 2; i < 30; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
}

alert("Fibonacci (30 termos):\n" + fib.join(", "));
