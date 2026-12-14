# Top-10 Word Frequency Sprint

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/yongkangz531-hash/top10-word-frequency/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/yongkangz531-hash/top10-word-frequency/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

A make.fun bounty entry: fastest top-10 word frequency in Node, standard library only. One pass over the raw input bytes; each word of at most 10 letters is packed into a base-27 number and counted in a number-keyed Map, so no string is allocated per word (longer words use a string-keyed Map). Distinct words are decoded once and sorted by count descending, then word ascending. Reads the text from the only file in /input and writes the top 10 to /output. Verified on all kit examples.
