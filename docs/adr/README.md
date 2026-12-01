# Architecture Decision Records

Format: [MADR](https://adr.github.io/madr/). See [ADR 0001](0001-record-architecture-decisions.md).

| No.                                           | Decision                                              | Status                                                      |
| --------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------- |
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions in MADR format          | proposed                                                    |
| [0002](0002-use-nx-monorepo.md)               | Use an Nx monorepo                                    | proposed                                                    |
| [0003](0003-backend-services.md)              | Use NestJS as main API and Python for data work       | proposed                                                    |
| [0004](0004-environments.md)                  | Separate dev, CI, staging and production environments | proposed                                                    |
| [0005](0005-testing-strategy.md)              | Testing strategy                                      | proposed                                                    |
| [0006](0006-backend-for-frontend.md)          | Browser talks only to Next.js (backend for frontend)  | superseded by [0011](0011-same-origin-proxy-for-the-api.md) |
| [0007](0007-python-import-job.md)             | Import open data with a separate Python job           | proposed                                                    |
| [0008](0008-diagrams-as-code-with-likec4.md)  | Architecture diagrams as code with LikeC4             | proposed                                                    |
| [0009](0009-database-access-with-typeorm.md)  | Database access with TypeORM                          | proposed                                                    |
| [0011](0011-same-origin-proxy-for-the-api.md) | Browser reaches the API through a same-origin proxy   | proposed                                                    |
