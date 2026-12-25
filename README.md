# Slipmap

**Same score, different mistakes.** Slipmap asks twelve algebra questions and works out *which false rules* a student is using, instead of how many answers they missed.

- **Students** get a map of eight "slips", with the numbers that prove each rule false and practice that ends when they get three in a row.
- **Teachers** paste the class's links and see one table: who slips where, and what to teach first.

No server, no accounts, no tracking. English and Spanish.

## How it works

1. **Every wrong option is a diagnosis.** `items.js` has 26 question makers. Each one builds three wrong answers, and each wrong answer is what you get by following one particular false rule.
2. **Bayes' rule.** `model.js` keeps, for each slip, the probability that the student has it. It starts at 0.25 and changes after every answer.
3. **Questions follow the student.** The next question is the one with the largest expected drop in entropy: the one that will tell us the most.
4. **The link is the database.** A result travels in the URL hash, which browsers do not send to servers.

The likelihoods in `model.js` (for example, that a student with a slip falls for it 60% of the time) are our estimates. They have not been fitted to real students yet. That is the next step.

## Run

```shell
python3 -m http.server -d site 8000
node test.mjs
```

`test.mjs` builds 7,800 questions, substitutes the right answers back into the equations, and checks that no wrong option is also right. It also simulates 4,000 students who behave the way the model assumes: twelve questions find 82% of their slips, with 0.5% false alarms.

## Credits

KaTeX (MIT), qrcode-generator (MIT), Overpass typeface (OFL). Written with the help of an AI assistant, Claude.
