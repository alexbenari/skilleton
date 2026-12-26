# Pairwise comparison: names and coverage

Every pair file is named `<x>-vs-<y>-findings.md` with the short names below, `x` before `y` in this order.
Instruction ids in the lists under `../instructions/` use the same short names as prefixes.

| # | Short name | Full name | Instruction list |
|---|---|---|---|
| 1 | `clean-code` | `writing-clean-code` | [writing-clean-code.md](../instructions/writing-clean-code.md) |
| 2 | `api-design` | `api-and-interface-design` | [api-and-interface-design.md](../instructions/api-and-interface-design.md) |
| 3 | `error-traps` | `error-and-correctness-traps` | [error-and-correctness-traps.md](../instructions/error-and-correctness-traps.md) |
| 4 | `testing` | `testing-discipline` | [testing-discipline.md](../instructions/testing-discipline.md) |
| 5 | `domain` | `domain-modeling` | [domain-modeling.md](../instructions/domain-modeling.md) |
| 6 | `observability` | `observability` | [observability.md](../instructions/observability.md) |
| 7 | `build-tooling` | `build-deploy-and-tooling` | [build-deploy-and-tooling.md](../instructions/build-deploy-and-tooling.md) |
| 8 | `refactor` | `before-you-refactor` | [before-you-refactor.md](../instructions/before-you-refactor.md) |
| 9 | `self-review` | `pre-commit-self-review` | [pre-commit-self-review.md](../instructions/pre-commit-self-review.md) |
| 10 | `recv-review` | `receiving-code-review` | [receiving-code-review.md](../instructions/receiving-code-review.md) |
| 11 | `debugging` | `systematic-debugging` | [systematic-debugging.md](../instructions/systematic-debugging.md) |
| 12 | `cq-review` | `code-quality-review` | [code-quality-review.md](../instructions/code-quality-review.md) |
| 13 | `plan-review` | `plan-review` | [plan-review.md](../instructions/plan-review.md) |
| 14 | `using-97` | `using-97` | [using-97.md](../instructions/using-97.md) |
| 15 | `using-sp` | `using-superpowers` | [using-superpowers.md](../instructions/using-superpowers.md) |
| 16 | `CLAUDE` | `CLAUDE.md` | [claude-md.md](../instructions/claude-md.md) |
| 17 | `PLANS` | `PLANS.md` | [plans-md.md](../instructions/plans-md.md) |
| 18 | `coding-quality` | `coding-quality.md` | [coding-quality-md.md](../instructions/coding-quality-md.md) |

## Coverage

One row per compared pair: the fifteen skills with each other (105) and each skill with each of the three documents (45). The documents are not compared with each other. Three files that compare them anyway (`CLAUDE-vs-PLANS`, `CLAUDE-vs-coding-quality`, `PLANS-vs-coding-quality`) were written by mistake. They are outside the 150 and not counted here. Counts are the findings of each kind in the pair file; "none" means the pair has no related instructions and no file.

| Pair | Overlap | Contradiction | Strength mismatch | Trigger overlap | Related, no issue | File |
|---|---|---|---|---|---|---|
| clean-code vs api-design | 8 | 1 | 2 | 1 | 2 | [clean-code-vs-api-design-findings.md](clean-code-vs-api-design-findings.md) |
| clean-code vs error-traps | 2 | 1 | 1 | 1 | 2 | [clean-code-vs-error-traps-findings.md](clean-code-vs-error-traps-findings.md) |
| clean-code vs testing | 2 | 0 | 0 | 0 | 5 | [clean-code-vs-testing-findings.md](clean-code-vs-testing-findings.md) |
| clean-code vs domain | 8 | 0 | 3 | 1 | 3 | [clean-code-vs-domain-findings.md](clean-code-vs-domain-findings.md) |
| clean-code vs observability | 0 | 0 | 0 | 1 | 1 | [clean-code-vs-observability-findings.md](clean-code-vs-observability-findings.md) |
| clean-code vs build-tooling | 6 | 1 | 1 | 0 | 4 | [clean-code-vs-build-tooling-findings.md](clean-code-vs-build-tooling-findings.md) |
| clean-code vs refactor | 9 | 4 | 2 | 1 | 7 | [clean-code-vs-refactor-findings.md](clean-code-vs-refactor-findings.md) |
| clean-code vs self-review | 2 | 2 | 1 | 0 | 5 | [clean-code-vs-self-review-findings.md](clean-code-vs-self-review-findings.md) |
| clean-code vs recv-review | 2 | 0 | 0 | 0 | 0 | [clean-code-vs-recv-review-findings.md](clean-code-vs-recv-review-findings.md) |
| clean-code vs debugging | 0 | 4 | 0 | 0 | 2 | [clean-code-vs-debugging-findings.md](clean-code-vs-debugging-findings.md) |
| clean-code vs cq-review | 0 | 0 | 0 | 0 | 2 | [clean-code-vs-cq-review-findings.md](clean-code-vs-cq-review-findings.md) |
| clean-code vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| clean-code vs using-97 | 4 | 2 | 0 | 0 | 4 | [clean-code-vs-using-97-findings.md](clean-code-vs-using-97-findings.md) |
| clean-code vs using-sp | 1 | 1 | 0 | 0 | 1 | [clean-code-vs-using-sp-findings.md](clean-code-vs-using-sp-findings.md) |
| clean-code vs CLAUDE | 8 | 0 | 0 | 0 | 2 | [clean-code-vs-CLAUDE-findings.md](clean-code-vs-CLAUDE-findings.md) |
| clean-code vs PLANS | 0 | 0 | 0 | 0 | 0 | none |
| clean-code vs coding-quality | 14 | 3 | 3 | 0 | 9 | [clean-code-vs-coding-quality-findings.md](clean-code-vs-coding-quality-findings.md) |
| api-design vs error-traps | 3 | 1 | 0 | 0 | 2 | [api-design-vs-error-traps-findings.md](api-design-vs-error-traps-findings.md) |
| api-design vs testing | 2 | 0 | 0 | 1 | 1 | [api-design-vs-testing-findings.md](api-design-vs-testing-findings.md) |
| api-design vs domain | 10 | 4 | 1 | 1 | 2 | [api-design-vs-domain-findings.md](api-design-vs-domain-findings.md) |
| api-design vs observability | 0 | 0 | 0 | 1 | 0 | [api-design-vs-observability-findings.md](api-design-vs-observability-findings.md) |
| api-design vs build-tooling | 0 | 1 | 0 | 1 | 3 | [api-design-vs-build-tooling-findings.md](api-design-vs-build-tooling-findings.md) |
| api-design vs refactor | 4 | 0 | 0 | 1 | 0 | [api-design-vs-refactor-findings.md](api-design-vs-refactor-findings.md) |
| api-design vs self-review | 0 | 0 | 0 | 0 | 1 | [api-design-vs-self-review-findings.md](api-design-vs-self-review-findings.md) |
| api-design vs recv-review | 0 | 0 | 0 | 0 | 0 | none |
| api-design vs debugging | 1 | 1 | 0 | 0 | 0 | [api-design-vs-debugging-findings.md](api-design-vs-debugging-findings.md) |
| api-design vs cq-review | 0 | 0 | 0 | 0 | 2 | [api-design-vs-cq-review-findings.md](api-design-vs-cq-review-findings.md) |
| api-design vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| api-design vs using-97 | 1 | 2 | 0 | 0 | 2 | [api-design-vs-using-97-findings.md](api-design-vs-using-97-findings.md) |
| api-design vs using-sp | 1 | 1 | 0 | 0 | 1 | [api-design-vs-using-sp-findings.md](api-design-vs-using-sp-findings.md) |
| api-design vs CLAUDE | 0 | 0 | 0 | 0 | 3 | [api-design-vs-CLAUDE-findings.md](api-design-vs-CLAUDE-findings.md) |
| api-design vs PLANS | 0 | 0 | 0 | 0 | 1 | [api-design-vs-PLANS-findings.md](api-design-vs-PLANS-findings.md) |
| api-design vs coding-quality | 10 | 2 | 4 | 0 | 3 | [api-design-vs-coding-quality-findings.md](api-design-vs-coding-quality-findings.md) |
| error-traps vs testing | 0 | 1 | 0 | 1 | 1 | [error-traps-vs-testing-findings.md](error-traps-vs-testing-findings.md) |
| error-traps vs domain | 2 | 1 | 0 | 1 | 4 | [error-traps-vs-domain-findings.md](error-traps-vs-domain-findings.md) |
| error-traps vs observability | 1 | 0 | 0 | 1 | 4 | [error-traps-vs-observability-findings.md](error-traps-vs-observability-findings.md) |
| error-traps vs build-tooling | 2 | 1 | 0 | 0 | 3 | [error-traps-vs-build-tooling-findings.md](error-traps-vs-build-tooling-findings.md) |
| error-traps vs refactor | 0 | 0 | 0 | 1 | 2 | [error-traps-vs-refactor-findings.md](error-traps-vs-refactor-findings.md) |
| error-traps vs self-review | 2 | 1 | 0 | 0 | 1 | [error-traps-vs-self-review-findings.md](error-traps-vs-self-review-findings.md) |
| error-traps vs recv-review | 0 | 1 | 0 | 0 | 2 | [error-traps-vs-recv-review-findings.md](error-traps-vs-recv-review-findings.md) |
| error-traps vs debugging | 0 | 1 | 0 | 1 | 4 | [error-traps-vs-debugging-findings.md](error-traps-vs-debugging-findings.md) |
| error-traps vs cq-review | 0 | 0 | 0 | 0 | 2 | [error-traps-vs-cq-review-findings.md](error-traps-vs-cq-review-findings.md) |
| error-traps vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| error-traps vs using-97 | 4 | 2 | 1 | 0 | 0 | [error-traps-vs-using-97-findings.md](error-traps-vs-using-97-findings.md) |
| error-traps vs using-sp | 0 | 1 | 0 | 0 | 2 | [error-traps-vs-using-sp-findings.md](error-traps-vs-using-sp-findings.md) |
| error-traps vs CLAUDE | 1 | 0 | 0 | 0 | 3 | [error-traps-vs-CLAUDE-findings.md](error-traps-vs-CLAUDE-findings.md) |
| error-traps vs PLANS | 0 | 0 | 0 | 0 | 1 | [error-traps-vs-PLANS-findings.md](error-traps-vs-PLANS-findings.md) |
| error-traps vs coding-quality | 7 | 0 | 1 | 0 | 4 | [error-traps-vs-coding-quality-findings.md](error-traps-vs-coding-quality-findings.md) |
| testing vs domain | 1 | 0 | 0 | 0 | 1 | [testing-vs-domain-findings.md](testing-vs-domain-findings.md) |
| testing vs observability | 0 | 0 | 0 | 0 | 2 | [testing-vs-observability-findings.md](testing-vs-observability-findings.md) |
| testing vs build-tooling | 1 | 0 | 0 | 1 | 7 | [testing-vs-build-tooling-findings.md](testing-vs-build-tooling-findings.md) |
| testing vs refactor | 3 | 2 | 1 | 1 | 0 | [testing-vs-refactor-findings.md](testing-vs-refactor-findings.md) |
| testing vs self-review | 3 | 1 | 1 | 0 | 2 | [testing-vs-self-review-findings.md](testing-vs-self-review-findings.md) |
| testing vs recv-review | 0 | 0 | 0 | 0 | 1 | [testing-vs-recv-review-findings.md](testing-vs-recv-review-findings.md) |
| testing vs debugging | 3 | 1 | 1 | 1 | 3 | [testing-vs-debugging-findings.md](testing-vs-debugging-findings.md) |
| testing vs cq-review | 2 | 0 | 0 | 0 | 2 | [testing-vs-cq-review-findings.md](testing-vs-cq-review-findings.md) |
| testing vs plan-review | 0 | 0 | 0 | 0 | 2 | [testing-vs-plan-review-findings.md](testing-vs-plan-review-findings.md) |
| testing vs using-97 | 2 | 2 | 0 | 0 | 3 | [testing-vs-using-97-findings.md](testing-vs-using-97-findings.md) |
| testing vs using-sp | 1 | 1 | 0 | 0 | 2 | [testing-vs-using-sp-findings.md](testing-vs-using-sp-findings.md) |
| testing vs CLAUDE | 3 | 0 | 0 | 0 | 4 | [testing-vs-CLAUDE-findings.md](testing-vs-CLAUDE-findings.md) |
| testing vs PLANS | 1 | 0 | 0 | 0 | 2 | [testing-vs-PLANS-findings.md](testing-vs-PLANS-findings.md) |
| testing vs coding-quality | 15 | 2 | 0 | 0 | 8 | [testing-vs-coding-quality-findings.md](testing-vs-coding-quality-findings.md) |
| domain vs observability | 0 | 0 | 0 | 0 | 1 | [domain-vs-observability-findings.md](domain-vs-observability-findings.md) |
| domain vs build-tooling | 1 | 1 | 0 | 1 | 2 | [domain-vs-build-tooling-findings.md](domain-vs-build-tooling-findings.md) |
| domain vs refactor | 1 | 2 | 0 | 2 | 3 | [domain-vs-refactor-findings.md](domain-vs-refactor-findings.md) |
| domain vs self-review | 0 | 0 | 0 | 0 | 1 | [domain-vs-self-review-findings.md](domain-vs-self-review-findings.md) |
| domain vs recv-review | 0 | 0 | 0 | 0 | 0 | none |
| domain vs debugging | 0 | 1 | 0 | 0 | 0 | [domain-vs-debugging-findings.md](domain-vs-debugging-findings.md) |
| domain vs cq-review | 0 | 0 | 0 | 0 | 2 | [domain-vs-cq-review-findings.md](domain-vs-cq-review-findings.md) |
| domain vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| domain vs using-97 | 3 | 3 | 1 | 0 | 0 | [domain-vs-using-97-findings.md](domain-vs-using-97-findings.md) |
| domain vs using-sp | 1 | 1 | 0 | 0 | 1 | [domain-vs-using-sp-findings.md](domain-vs-using-sp-findings.md) |
| domain vs CLAUDE | 0 | 0 | 0 | 0 | 3 | [domain-vs-CLAUDE-findings.md](domain-vs-CLAUDE-findings.md) |
| domain vs PLANS | 0 | 0 | 0 | 0 | 2 | [domain-vs-PLANS-findings.md](domain-vs-PLANS-findings.md) |
| domain vs coding-quality | 4 | 3 | 3 | 0 | 5 | [domain-vs-coding-quality-findings.md](domain-vs-coding-quality-findings.md) |
| observability vs build-tooling | 2 | 1 | 0 | 1 | 3 | [observability-vs-build-tooling-findings.md](observability-vs-build-tooling-findings.md) |
| observability vs refactor | 0 | 0 | 0 | 1 | 1 | [observability-vs-refactor-findings.md](observability-vs-refactor-findings.md) |
| observability vs self-review | 0 | 0 | 0 | 0 | 1 | [observability-vs-self-review-findings.md](observability-vs-self-review-findings.md) |
| observability vs recv-review | 0 | 0 | 0 | 0 | 0 | none |
| observability vs debugging | 1 | 0 | 0 | 1 | 3 | [observability-vs-debugging-findings.md](observability-vs-debugging-findings.md) |
| observability vs cq-review | 0 | 0 | 0 | 0 | 1 | [observability-vs-cq-review-findings.md](observability-vs-cq-review-findings.md) |
| observability vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| observability vs using-97 | 3 | 3 | 1 | 0 | 0 | [observability-vs-using-97-findings.md](observability-vs-using-97-findings.md) |
| observability vs using-sp | 0 | 1 | 0 | 0 | 2 | [observability-vs-using-sp-findings.md](observability-vs-using-sp-findings.md) |
| observability vs CLAUDE | 0 | 0 | 0 | 0 | 2 | [observability-vs-CLAUDE-findings.md](observability-vs-CLAUDE-findings.md) |
| observability vs PLANS | 0 | 0 | 0 | 0 | 1 | [observability-vs-PLANS-findings.md](observability-vs-PLANS-findings.md) |
| observability vs coding-quality | 0 | 0 | 0 | 0 | 2 | [observability-vs-coding-quality-findings.md](observability-vs-coding-quality-findings.md) |
| build-tooling vs refactor | 4 | 2 | 0 | 1 | 3 | [build-tooling-vs-refactor-findings.md](build-tooling-vs-refactor-findings.md) |
| build-tooling vs self-review | 5 | 1 | 0 | 0 | 1 | [build-tooling-vs-self-review-findings.md](build-tooling-vs-self-review-findings.md) |
| build-tooling vs recv-review | 0 | 0 | 0 | 0 | 2 | [build-tooling-vs-recv-review-findings.md](build-tooling-vs-recv-review-findings.md) |
| build-tooling vs debugging | 1 | 3 | 0 | 1 | 2 | [build-tooling-vs-debugging-findings.md](build-tooling-vs-debugging-findings.md) |
| build-tooling vs cq-review | 0 | 0 | 0 | 0 | 2 | [build-tooling-vs-cq-review-findings.md](build-tooling-vs-cq-review-findings.md) |
| build-tooling vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| build-tooling vs using-97 | 4 | 3 | 1 | 0 | 0 | [build-tooling-vs-using-97-findings.md](build-tooling-vs-using-97-findings.md) |
| build-tooling vs using-sp | 1 | 1 | 0 | 0 | 2 | [build-tooling-vs-using-sp-findings.md](build-tooling-vs-using-sp-findings.md) |
| build-tooling vs CLAUDE | 0 | 1 | 0 | 0 | 6 | [build-tooling-vs-CLAUDE-findings.md](build-tooling-vs-CLAUDE-findings.md) |
| build-tooling vs PLANS | 0 | 0 | 0 | 0 | 2 | [build-tooling-vs-PLANS-findings.md](build-tooling-vs-PLANS-findings.md) |
| build-tooling vs coding-quality | 3 | 3 | 1 | 0 | 4 | [build-tooling-vs-coding-quality-findings.md](build-tooling-vs-coding-quality-findings.md) |
| refactor vs self-review | 6 | 1 | 0 | 0 | 1 | [refactor-vs-self-review-findings.md](refactor-vs-self-review-findings.md) |
| refactor vs recv-review | 3 | 1 | 0 | 1 | 0 | [refactor-vs-recv-review-findings.md](refactor-vs-recv-review-findings.md) |
| refactor vs debugging | 3 | 1 | 0 | 1 | 1 | [refactor-vs-debugging-findings.md](refactor-vs-debugging-findings.md) |
| refactor vs cq-review | 0 | 0 | 0 | 0 | 3 | [refactor-vs-cq-review-findings.md](refactor-vs-cq-review-findings.md) |
| refactor vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| refactor vs using-97 | 5 | 2 | 0 | 0 | 3 | [refactor-vs-using-97-findings.md](refactor-vs-using-97-findings.md) |
| refactor vs using-sp | 3 | 1 | 0 | 0 | 2 | [refactor-vs-using-sp-findings.md](refactor-vs-using-sp-findings.md) |
| refactor vs CLAUDE | 1 | 0 | 0 | 0 | 8 | [refactor-vs-CLAUDE-findings.md](refactor-vs-CLAUDE-findings.md) |
| refactor vs PLANS | 2 | 0 | 0 | 0 | 3 | [refactor-vs-PLANS-findings.md](refactor-vs-PLANS-findings.md) |
| refactor vs coding-quality | 10 | 3 | 2 | 0 | 4 | [refactor-vs-coding-quality-findings.md](refactor-vs-coding-quality-findings.md) |
| self-review vs recv-review | 0 | 0 | 0 | 0 | 3 | [self-review-vs-recv-review-findings.md](self-review-vs-recv-review-findings.md) |
| self-review vs debugging | 6 | 1 | 0 | 0 | 6 | [self-review-vs-debugging-findings.md](self-review-vs-debugging-findings.md) |
| self-review vs cq-review | 1 | 0 | 0 | 1 | 4 | [self-review-vs-cq-review-findings.md](self-review-vs-cq-review-findings.md) |
| self-review vs plan-review | 0 | 0 | 0 | 1 | 1 | [self-review-vs-plan-review-findings.md](self-review-vs-plan-review-findings.md) |
| self-review vs using-97 | 5 | 3 | 0 | 0 | 0 | [self-review-vs-using-97-findings.md](self-review-vs-using-97-findings.md) |
| self-review vs using-sp | 1 | 1 | 0 | 0 | 1 | [self-review-vs-using-sp-findings.md](self-review-vs-using-sp-findings.md) |
| self-review vs CLAUDE | 2 | 2 | 2 | 0 | 7 | [self-review-vs-CLAUDE-findings.md](self-review-vs-CLAUDE-findings.md) |
| self-review vs PLANS | 1 | 1 | 0 | 0 | 2 | [self-review-vs-PLANS-findings.md](self-review-vs-PLANS-findings.md) |
| self-review vs coding-quality | 5 | 3 | 1 | 0 | 2 | [self-review-vs-coding-quality-findings.md](self-review-vs-coding-quality-findings.md) |
| recv-review vs debugging | 5 | 0 | 0 | 1 | 2 | [recv-review-vs-debugging-findings.md](recv-review-vs-debugging-findings.md) |
| recv-review vs cq-review | 4 | 2 | 0 | 1 | 2 | [recv-review-vs-cq-review-findings.md](recv-review-vs-cq-review-findings.md) |
| recv-review vs plan-review | 1 | 0 | 0 | 0 | 0 | [recv-review-vs-plan-review-findings.md](recv-review-vs-plan-review-findings.md) |
| recv-review vs using-97 | 0 | 1 | 0 | 0 | 3 | [recv-review-vs-using-97-findings.md](recv-review-vs-using-97-findings.md) |
| recv-review vs using-sp | 0 | 0 | 0 | 0 | 3 | [recv-review-vs-using-sp-findings.md](recv-review-vs-using-sp-findings.md) |
| recv-review vs CLAUDE | 2 | 0 | 0 | 0 | 3 | [recv-review-vs-CLAUDE-findings.md](recv-review-vs-CLAUDE-findings.md) |
| recv-review vs PLANS | 0 | 0 | 0 | 0 | 2 | [recv-review-vs-PLANS-findings.md](recv-review-vs-PLANS-findings.md) |
| recv-review vs coding-quality | 1 | 0 | 0 | 0 | 1 | [recv-review-vs-coding-quality-findings.md](recv-review-vs-coding-quality-findings.md) |
| debugging vs cq-review | 1 | 1 | 0 | 0 | 4 | [debugging-vs-cq-review-findings.md](debugging-vs-cq-review-findings.md) |
| debugging vs plan-review | 0 | 0 | 0 | 0 | 0 | none |
| debugging vs using-97 | 1 | 1 | 0 | 0 | 2 | [debugging-vs-using-97-findings.md](debugging-vs-using-97-findings.md) |
| debugging vs using-sp | 2 | 1 | 0 | 0 | 1 | [debugging-vs-using-sp-findings.md](debugging-vs-using-sp-findings.md) |
| debugging vs CLAUDE | 4 | 2 | 1 | 0 | 7 | [debugging-vs-CLAUDE-findings.md](debugging-vs-CLAUDE-findings.md) |
| debugging vs PLANS | 0 | 1 | 0 | 0 | 4 | [debugging-vs-PLANS-findings.md](debugging-vs-PLANS-findings.md) |
| debugging vs coding-quality | 3 | 5 | 0 | 0 | 6 | [debugging-vs-coding-quality-findings.md](debugging-vs-coding-quality-findings.md) |
| cq-review vs plan-review | 9 | 0 | 0 | 0 | 3 | [cq-review-vs-plan-review-findings.md](cq-review-vs-plan-review-findings.md) |
| cq-review vs using-97 | 0 | 0 | 0 | 0 | 3 | [cq-review-vs-using-97-findings.md](cq-review-vs-using-97-findings.md) |
| cq-review vs using-sp | 4 | 0 | 0 | 0 | 6 | [cq-review-vs-using-sp-findings.md](cq-review-vs-using-sp-findings.md) |
| cq-review vs CLAUDE | 11 | 2 | 0 | 0 | 14 | [cq-review-vs-CLAUDE-findings.md](cq-review-vs-CLAUDE-findings.md) |
| cq-review vs PLANS | 3 | 0 | 0 | 0 | 3 | [cq-review-vs-PLANS-findings.md](cq-review-vs-PLANS-findings.md) |
| cq-review vs coding-quality | 3 | 1 | 0 | 0 | 9 | [cq-review-vs-coding-quality-findings.md](cq-review-vs-coding-quality-findings.md) |
| plan-review vs using-97 | 1 | 0 | 0 | 2 | 1 | [plan-review-vs-using-97-findings.md](plan-review-vs-using-97-findings.md) |
| plan-review vs using-sp | 1 | 0 | 0 | 0 | 3 | [plan-review-vs-using-sp-findings.md](plan-review-vs-using-sp-findings.md) |
| plan-review vs CLAUDE | 4 | 0 | 0 | 0 | 7 | [plan-review-vs-CLAUDE-findings.md](plan-review-vs-CLAUDE-findings.md) |
| plan-review vs PLANS | 9 | 0 | 1 | 0 | 7 | [plan-review-vs-PLANS-findings.md](plan-review-vs-PLANS-findings.md) |
| plan-review vs coding-quality | 0 | 0 | 0 | 0 | 3 | [plan-review-vs-coding-quality-findings.md](plan-review-vs-coding-quality-findings.md) |
| using-97 vs using-sp | 11 | 3 | 0 | 1 | 4 | [using-97-vs-using-sp-findings.md](using-97-vs-using-sp-findings.md) |
| using-97 vs CLAUDE | 1 | 2 | 0 | 0 | 11 | [using-97-vs-CLAUDE-findings.md](using-97-vs-CLAUDE-findings.md) |
| using-97 vs PLANS | 4 | 0 | 0 | 0 | 5 | [using-97-vs-PLANS-findings.md](using-97-vs-PLANS-findings.md) |
| using-97 vs coding-quality | 2 | 0 | 0 | 0 | 2 | [using-97-vs-coding-quality-findings.md](using-97-vs-coding-quality-findings.md) |
| using-sp vs CLAUDE | 6 | 3 | 0 | 1 | 10 | [using-sp-vs-CLAUDE-findings.md](using-sp-vs-CLAUDE-findings.md) |
| using-sp vs PLANS | 3 | 0 | 0 | 0 | 7 | [using-sp-vs-PLANS-findings.md](using-sp-vs-PLANS-findings.md) |
| using-sp vs coding-quality | 0 | 0 | 0 | 0 | 0 | none |
