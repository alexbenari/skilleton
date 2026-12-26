# api-design vs observability

| # | api-design instruction | observability instruction | Finding | Reason |
|---|---|---|---|---|
| 1 | `api-design-07`: "Invoke when you're about to: … Define a request/response schema, RPC method, or message format" (required) | `observability-04`: "Invoke when you're about to: … Add a request handler, RPC method, or background job that will run in production" (required) | trigger overlap | A new production RPC method meets both. They cover different parts of it (the contract, and its logs, traces and metrics), and neither mentions the other. |
