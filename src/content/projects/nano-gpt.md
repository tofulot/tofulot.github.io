---
title: Nano GPT
summary: A small GPT-style Transformer, written from scratch and trained on Shakespeare.
kind: ml
when: May – Jun 2026
year: 2026
role: Solo.
stack: [Python, PyTorch, tiktoken]
outcome:
  - Token and positional embeddings, masked multi-head self-attention, next-token training and sampling, all by hand.
featured: false
order: 6
---

I wanted to understand what's actually inside a language model, so I built a small one. Token and positional embeddings, masked multi-head self-attention, a next-token training loop, then autoregressive sampling to generate new text. It was trained on Shakespeare, so everything it writes sounds a little dramatic.
