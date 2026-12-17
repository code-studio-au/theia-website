---
title: "Development Update: Covenant Story Review and Quest Progress"
description: "The Human opening story review is aligned, four Covenant homeland finales are mapped, and the shared summons awaits race-aware quest admission."
date: 2026-12-18
category: Development
image: images/covenant-high-city.webp
imageAlt: "Concept art of the Covenant coastal capital and harbour"
draft: false
---

Development continues across Theia Online's narrative, quest authoring and playable Covenant realm. This update separates **approved story design** from **implemented and tested gameplay**.

## Human opening narrative reviewed

The Human level 1–20 campaign has completed a focused editorial consistency pass. The review clarified the authenticated evidence and authorised interview in *The Office After Edric* (Q013), and separated the mandatory case-witness interview in *Before the Request* (Q022) from the optional interview-skills exercise in *A Witness's Own Words* (Q025).

The Valecrown investigation continues through Garrick's records, Mara's inquiry, Cassian's flight and the Hidden Passage confrontation. The approved outcome retains Cassian's **nonlethal capture**, with Sorn's defeat and the recovered dispatches treated as separate objectives. Optional aftermath quests remain optional. These are narrative and authoring decisions, **not a claim that all encounters or persistence paths have passed gameplay testing**.

## Four homelands, one Covenant summons

The Human, Dwarven, Aelari and Korrath openings are intended to converge on *The Covenant Calls* (Q035), followed by *Four Peoples, One Harbour* (Q036) in Tidehold. Each race should qualify by completing its **own** homeland finale, without inheriting Human-only evidence, warrants or optional quests.

The three non-Human finale-to-runtime-ID mappings have been verified in the authoring source and protected by a committed source-level regression test. The shared quest-admission engine still requires an authoritative race-aware eligibility rule, exporter updates, saved-character compatibility review and passing integration tests. **Four-race Q035 admission is not yet certified as implemented.**

## Playable development versus future work

The project already has playable development slices covering multiplayer movement, combat, quest journals, NPC dialogue, persistent characters and a Covenant realm build. Recent Covenant R16 work expanded the realm and opening racial campaign content. This does not mean that every planned 1–80 quest, race-specific handoff or MMO-scale production requirement is complete.

Next priorities are to implement and validate the shared summons eligibility, continue quest-to-story consistency checks, and capture reproducible test evidence before advancing the public Alpha readiness assessment.

For the latest milestone criteria and evidence, see the [development progress](/development-progress/) page. Its coverage figures and acceptance checks should be read separately from narrative approval.
