# The CAP trade-off

Consistency guarantees come with different costs and failure modes.

The CAP theorem asks whether a distributed store can guarantee both linearizability and availability during a network partition. If two disconnected groups of nodes both have to keep answering requests, a read on one side may miss a recent write on the other.

```
C -- A -- P
|         |
+---------+
```

But this framing is too coarse. Modern systems rarely choose at the system level. They choose per operation.

---

# Consistency models

### Strong consistency

With linearizability, a read reflects writes that completed before it began. This is easy to reason about and can be expensive across regions.

### Eventual consistency

Reads may return stale data. If writes stop and updates can propagate, the replicas converge.

### Causal consistency

Operations that are causally related are seen in order. Independent operations may be reordered. This offers a middle ground that matches human intuition about cause and effect.

---

# Practical implications

I start with three questions.

- What is the cost of stale data?
- Can the user tolerate temporary inconsistency?
- Is there a single source of truth, or many reconciled views?

> The best consistency model is the weakest one your product can tolerate.

---

# Further reading

- Designing Data-Intensive Applications by Martin Kleppmann
- Spanner: Google's Globally-Distributed Database
- Dynamo: Amazon's Highly Available Key-value Store
