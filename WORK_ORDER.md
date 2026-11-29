# Work order: keep authorship small and understandable

## Next ticket: align the public explanation with current responsibilities

ANProto authenticates statements and authorship. It does not itself guarantee distribution, storage availability, unique human identity, or audience attention. This is a small documentation maintenance task.

- [ ] Inspect the current mission, sandbox, README, and protocol examples. Explain the path in plain language: ANProto authenticates the contribution; AndFS identifies/verifies media bytes; Wiredove supplies publishing/conversation; and evbogue.com supplies Ev’s personal home.
- [ ] Reconcile the old `ROADMAP.md` with today’s repository ownership. Label historical app/APDS/mobile feature lists as historical or move them into a clearly identified archive; link current work to the responsible projects. Do not mark features complete without source evidence.
- [ ] Keep the sandbox local-only. Examples use disposable identities and must not solicit Ev’s secret key, publish automatically, or promise permanent content availability.
- [ ] If a consuming client or adapter exposes a genuine authentication mismatch, capture a small valid/invalid signed fixture and a focused bug before changing code. Preserve existing signed formats and exact content bytes.

**Acceptance:** a reader can distinguish signing from distribution and media retention, find the relevant project documentation, and understand the sandbox’s actual behavior. Verify changed local links and examples. For a protocol bug, run focused verification checks and document compatibility before adoption by clients.

**Deliver:** a modest documentation update or one evidence-backed verification ticket, with observed behavior and planned work clearly separated.

**Stop point:** the explanation and roadmap ownership agree. Additional language implementations, new social features, protocol redesign, and server-held login keys are outside this ticket. Existing historical roadmap entries are not an instruction to begin them now.

## Coordination

Wiredove owns its application runtime; [AndFS](../andfs/WORK_ORDER.md) owns byte compatibility.
