# Testing Summary

## Production build test

Command used:

```bash
npm run build
```

Result:

- Vite production build completed successfully.
- 48 modules were transformed.
- Production assets were generated.
- The build completed without errors in 449 milliseconds.

## Functional test results

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| Valid fare input | Estimated fare range displayed | Fare range displayed | Pass |
| Empty fare input | Validation prevents submission | Submission prevented | Pass |
| Same modes selected | Comparison disabled or warning shown | Warning shown | Pass |
| Save journey | Journey appears on dashboard | Journey displayed | Pass |
| Refresh browser | Saved information remains | Information retained | Pass |
| TfL API unavailable | Readable error message shown | Error message shown | Pass |
| Mobile navigation | Menu remains usable | Menu worked correctly | Pass |
| Production build | Build completes without error | Build completed | Pass |

## Lighthouse result

- Performance: 61
- Accessibility: 95
- Best Practices: 96
- SEO: 91

The performance score indicates that further JavaScript and route-loading optimisation would be beneficial. Accessibility, best-practice and SEO results were strong.
