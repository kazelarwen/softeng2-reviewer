# Question coverage and source validation

The bank contains all 45 supplied TXT multiple-choice questions, 39 suitable identification variants, and 327 additional PDF-derived questions (109 source concepts times multiple-choice, identification, and true/false forms): **411 questions total**. Each PDF item keeps its source filename and slide reference internally; the interface shows chapter/topic and slide only.

## Question totals

| Chapter | TXT MC | TXT identification | PDF questions | Total |
|---|---:|---:|---:|---:|
| Chapter 4: Integration Level | 15 | 15 | 69 | 99 |
| Chapter 5: Component Level | 15 | 12 | 171 | 198 |
| Chapter 6: Maintenance and Reengineering | 15 | 12 | 87 | 114 |
| **Total** | **45** | **39** | **327** | **411** |

| Question type | Count |
|---|---:|
| Multiple choice | 154 |
| Identification | 148 |
| True/false | 109 |
| Calculation/boundary items | 21 |

TXT question IDs are TXT-001 through TXT-045; identification variants retain the ID with -ID. Each PDF concept has -MC, -ID, and -TF records. The selector chooses at most one question per concept.

## Chapter 4 coverage

Source: Ch04-Software-Testing-Integration-Level.pdf (40 pages; content-bearing slides 1-35).
| Topic | Question IDs | Slide reference |
|---|---|---|
| Good test attributes | PDF-001-MC, PDF-001-ID, PDF-001-TF | Slide 4 |
| Integration errors | PDF-002-MC, PDF-002-ID, PDF-002-TF | Slide 10 |
| Depth-first | PDF-003-MC, PDF-003-ID, PDF-003-TF | Slide 14 |
| Breadth-first | PDF-004-MC, PDF-004-ID, PDF-004-TF | Slide 14 |
| Functional builds | PDF-005-MC, PDF-005-ID, PDF-005-TF | Slide 16 |
| Smoke testing purpose | PDF-006-MC, PDF-006-ID, PDF-006-TF | Slides 19–20 |
| Regression purpose | PDF-007-MC, PDF-007-ID, PDF-007-TF | Slide 21 |
| Integration test specification | PDF-008-MC, PDF-008-ID, PDF-008-TF | Slide 22 |
| Integration report | PDF-009-MC, PDF-009-ID, PDF-009-TF | Slide 22 |
| Thread-based testing | PDF-010-MC, PDF-010-ID, PDF-010-TF | Slides 23–25 |
| Use-based testing | PDF-011-MC, PDF-011-ID, PDF-011-TF | Slides 23, 26 |
| Fault-based design | PDF-012-MC, PDF-012-ID, PDF-012-TF | Slides 30–31 |
| Scenario-based testing | PDF-013-MC, PDF-013-ID, PDF-013-TF | Slide 32 |
| Validation testing | PDF-014-MC, PDF-014-ID, PDF-014-TF | Slide 33 |
| Deficiency list | PDF-015-MC, PDF-015-ID, PDF-015-TF | Slide 33 |
| Configuration audit | PDF-016-MC, PDF-016-ID, PDF-016-TF | Slide 33 |
| OO integration | PDF-017-MC, PDF-017-ID, PDF-017-TF | Slides 23–26 |
| Online order thread | PDF-018-MC, PDF-018-ID, PDF-018-TF | Slides 24–25 |
| Banking scenario | PDF-019-MC, PDF-019-ID, PDF-019-TF | Slide 35 |
| Specified behavior | PDF-020-MC, PDF-020-ID, PDF-020-TF | Slides 6–7 |
| Internal logic | PDF-021-MC, PDF-021-ID, PDF-021-TF | Slide 8 |
| Top-down placeholders | PDF-022-MC, PDF-022-ID, PDF-022-TF | Slide 13 |
| Bottom-up placeholders | PDF-023-MC, PDF-023-ID, PDF-023-TF | Slide 17 |

## Chapter 5 coverage

Source: Ch05-Software-Testing-Component-Level.pdf (33 slides).
| Topic | Question IDs | Slide reference |
|---|---|---|
| Testing spiral | PDF-024-MC, PDF-024-ID, PDF-024-TF | Slides 5–7 |
| Verification | PDF-025-MC, PDF-025-ID, PDF-025-TF | Slide 3 |
| Validation | PDF-026-MC, PDF-026-ID, PDF-026-TF | Slide 3 |
| ITG role | PDF-027-MC, PDF-027-ID, PDF-027-TF | Slide 4 |
| Test progression | PDF-028-MC, PDF-028-ID, PDF-028-TF | Slides 5–7 |
| System testing | PDF-029-MC, PDF-029-ID, PDF-029-TF | Slide 6 |
| Statistical QA | PDF-030-MC, PDF-030-ID, PDF-030-TF | Slide 8 |
| Test planning | PDF-031-MC, PDF-031-ID, PDF-031-TF | Slide 9 |
| User profiles | PDF-032-MC, PDF-032-ID, PDF-032-TF | Slide 9 |
| Rapid-cycle testing | PDF-033-MC, PDF-033-ID, PDF-033-TF | Slide 9 |
| Self-testing | PDF-034-MC, PDF-034-ID, PDF-034-TF | Slide 9 |
| Test record contents | PDF-035-MC, PDF-035-ID, PDF-035-TF | Slide 10 |
| Traceability | PDF-036-MC, PDF-036-ID, PDF-036-TF | Slide 10 |
| Failure comments | PDF-037-MC, PDF-037-ID, PDF-037-TF | Slide 10 |
| Unit test environment | PDF-038-MC, PDF-038-ID, PDF-038-TF | Slide 11 |
| Test design timing | PDF-039-MC, PDF-039-ID, PDF-039-TF | Slide 12 |
| Module interface | PDF-040-MC, PDF-040-ID, PDF-040-TF | Slide 12 |
| Local data | PDF-041-MC, PDF-041-ID, PDF-041-TF | Slide 12 |
| Independent paths | PDF-042-MC, PDF-042-ID, PDF-042-TF | Slide 12 |
| Boundary tests | PDF-043-MC, PDF-043-ID, PDF-043-TF | Slide 12 |
| Debugging | PDF-044-MC, PDF-044-ID, PDF-044-TF | Slide 14 |
| Debug sequence | PDF-045-MC, PDF-045-ID, PDF-045-TF | Slide 15 |
| Fault isolation | PDF-046-MC, PDF-046-ID, PDF-046-TF | Slide 15 |
| Root cause | PDF-047-MC, PDF-047-ID, PDF-047-TF | Slide 15 |
| Fix verification | PDF-048-MC, PDF-048-ID, PDF-048-TF | Slide 15 |
| Error handling | PDF-049-MC, PDF-049-ID, PDF-049-TF | Slide 16 |
| Error message defect | PDF-050-MC, PDF-050-ID, PDF-050-TF | Slide 16 |
| Audit traceability | PDF-051-MC, PDF-051-ID, PDF-051-TF | Slide 17 |
| True/false decisions | PDF-052-MC, PDF-052-ID, PDF-052-TF | Slide 18 |
| Cyclomatic edges | PDF-053-MC, PDF-053-ID, PDF-053-TF | Slide 19 |
| Cyclomatic predicates | PDF-054-MC, PDF-054-ID, PDF-054-TF | Slide 19 |
| Flow graph regions | PDF-055-MC, PDF-055-ID, PDF-055-TF | Slides 19–21 |
| Independent path | PDF-056-MC, PDF-056-ID, PDF-056-TF | Slide 21 |
| Basis-path steps | PDF-057-MC, PDF-057-ID, PDF-057-TF | Slide 22 |
| Condition testing | PDF-058-MC, PDF-058-ID, PDF-058-TF | Slide 23 |
| Data-flow testing | PDF-059-MC, PDF-059-ID, PDF-059-TF | Slide 23 |
| Loop testing | PDF-060-MC, PDF-060-ID, PDF-060-TF | Slide 23 |
| Simple loops | PDF-061-MC, PDF-061-ID, PDF-061-TF | Slide 25 |
| Nested loops | PDF-062-MC, PDF-062-ID, PDF-062-TF | Slide 25 |
| Black-box categories | PDF-063-MC, PDF-063-ID, PDF-063-TF | Slide 26 |
| Black-box stage | PDF-064-MC, PDF-064-ID, PDF-064-TF | Slide 26 |
| Interface details | PDF-065-MC, PDF-065-ID, PDF-065-TF | Slide 28 |
| BVA range | PDF-066-MC, PDF-066-ID, PDF-066-TF | Slide 30 |
| BVA count | PDF-067-MC, PDF-067-ID, PDF-067-TF | Slide 30 |
| BVA outputs | PDF-068-MC, PDF-068-ID, PDF-068-TF | Slide 30 |
| Class testing | PDF-069-MC, PDF-069-ID, PDF-069-TF | Slide 31 |
| OO test focus | PDF-070-MC, PDF-070-ID, PDF-070-TF | Slide 31 |
| Equivalence partitioning | PDF-071-MC, PDF-071-ID, PDF-071-TF | Slide 31 |
| State diagrams | PDF-072-MC, PDF-072-ID, PDF-072-TF | Slides 32–33 |
| State coverage | PDF-073-MC, PDF-073-ID, PDF-073-TF | Slide 32 |

## Chapter 6 coverage

Source: Ch06-Maintenance-and-Reengineering.pdf (15 slides).
| Topic | Question IDs | Slide reference |
|---|---|---|
| Maintenance demand | PDF-081-MC, PDF-081-ID, PDF-081-TF | Slide 2 |
| Maintainable modularity | PDF-082-MC, PDF-082-ID, PDF-082-TF | Slide 3 |
| Design patterns | PDF-083-MC, PDF-083-ID, PDF-083-TF | Slide 3 |
| Coding standards | PDF-084-MC, PDF-084-ID, PDF-084-TF | Slide 3 |
| Supportability | PDF-085-MC, PDF-085-ID, PDF-085-TF | Slide 4 |
| Support resources | PDF-086-MC, PDF-086-ID, PDF-086-TF | Slide 4 |
| Defect database | PDF-087-MC, PDF-087-ID, PDF-087-TF | Slide 4 |
| BPR drivers | PDF-088-MC, PDF-088-ID, PDF-088-TF | Slide 6 |
| Process identification | PDF-089-MC, PDF-089-ID, PDF-089-TF | Slide 6 |
| Process evaluation | PDF-090-MC, PDF-090-ID, PDF-090-TF | Slide 6 |
| Process design | PDF-091-MC, PDF-091-ID, PDF-091-TF | Slide 6 |
| BPR sequence | PDF-092-MC, PDF-092-ID, PDF-092-TF | Slides 6–7 |
| BPR outcomes | PDF-093-MC, PDF-093-ID, PDF-093-TF | Slide 8 |
| Data capture principle | PDF-094-MC, PDF-094-ID, PDF-094-TF | Slide 8 |
| Decision point principle | PDF-095-MC, PDF-095-ID, PDF-095-TF | Slide 8 |
| Reengineering sequence | PDF-096-MC, PDF-096-ID, PDF-096-TF | Slide 9 |
| Inventory analysis | PDF-097-MC, PDF-097-ID, PDF-097-TF | Slide 10 |
| Inventory criterion | PDF-098-MC, PDF-098-ID, PDF-098-TF | Slide 10 |
| Documentation constraints | PDF-099-MC, PDF-099-ID, PDF-099-TF | Slide 11 |
| Document when touched | PDF-100-MC, PDF-100-ID, PDF-100-TF | Slide 11 |
| Reverse abstractions | PDF-101-MC, PDF-101-ID, PDF-101-TF | Slide 12 |
| Clean source | PDF-102-MC, PDF-102-ID, PDF-102-TF | Slide 12 |
| Code restructuring | PDF-103-MC, PDF-103-ID, PDF-103-TF | Slide 13 |
| Restructure review | PDF-104-MC, PDF-104-ID, PDF-104-TF | Slide 13 |
| Data restructuring | PDF-105-MC, PDF-105-ID, PDF-105-TF | Slide 14 |
| Weak data | PDF-106-MC, PDF-106-ID, PDF-106-TF | Slide 14 |
| Maintenance cost | PDF-107-MC, PDF-107-ID, PDF-107-TF | Slide 15 |
| Forward engineering productivity | PDF-108-MC, PDF-108-ID, PDF-108-TF | Slide 15 |
| Forward requirements | PDF-109-MC, PDF-109-ID, PDF-109-TF | Slide 15 |

## TXT integration checks

- All 45 source IDs retain wording, choice labels/order, answer, chapter, and supplied reference.
- Question 4 retains order B, A, D, C; stable choice IDs preserve correctness after shuffling, with B (Use cases and user interactions) correct.
- Chapter 5 TXT entries citing Chapter 4 slides retain those exact references.
- No source-origin labels, separate TXT category, original-question mastery tracker, or Original Master achievement are present.

## Source inspection notes

All pages were read for extractable text. Coverage includes flow-graph formulas and independent paths, control structures and loops, boundary value analysis, OO class/state behavior, BPR activities and principles, software reengineering phases, and maintenance guidance. The PDFs contain visual flowchart/state-diagram material; questions use accompanying lecture text and concepts without embedding slide images. Image-only details that cannot be read from extracted text are not claimed as separately transcribed.
