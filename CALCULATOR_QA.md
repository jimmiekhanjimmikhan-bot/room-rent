# Calculator QA baseline

These are deterministic reference cases for manual/automated regression. Outputs are estimates and depend on the assumptions shown in each tool.

| Tool | Inputs | Expected output |
|---|---|---|
| paint | 80,45,12,1,4,21,15,1 | 2919 sq ft; 32.4 litres |
| rent-affordability | 150000,40000,10000 | 26.7%; PKR 100,000 remaining |
| mortgage | 15000000,20,18,20 | PKR 12,000,000 loan; approx PKR 185,197/month; total approx PKR 44,447,372 |
| marla-kanal-converter | 5 | 1361.25 sq ft; 126.4645 sq m; 0.250 kanal |
| tile | 12,10,12 | 120 sq ft; 132 tiles incl 10% waste |
| flooring | 14,12,20 | 168 sq ft; 10 boxes incl 10% waste |

## Validation cases
- Zero or negative room dimensions must be rejected.
- Zero paint coverage, tile size, flooring coverage, shelf thickness/stiffness, mortgage term, and solar panel rating must be rejected.
- Mortgage down payment must be below 100%; interest rate cannot be negative.
- Rent affordability requires positive income and non-negative rent/debt.
- Furniture coverage must be greater than 0% and no more than 100%.
- Invalid results must not be saved to local history.

## Scope
Source-level formula review and reference calculations are not a substitute for running every calculator in a real browser or validating regional construction prices/standards.
