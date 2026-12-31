---
title: "What happens when 128 adventurers join one fight?"
description: "We put the Covenant world through crowded combat, simulated rough connections and checked where every character landed after a restart."
date: 2026-12-31
category: Development
image: images/news/covenant-realm-r16-map.png
imageAlt: "Map of the Covenant realm"
draft: false
---

Our most useful multiplayer result this week came from a fight that ended early. We sent 96 simulated adventurers into the same encounter. Everyone was moving and dealing damage a minute in. Then one client disconnected. We ran it again, and a different client hit the same problem.

Meanwhile, a group of 128 made it through the whole fight. How could a bigger group finish when a smaller one couldn’t?

## A crowded fight on an uneven connection

We loaded the full Covenant world on our Sydney test server. Each simulated player moved, picked nearby enemies and cast spells. We varied the travel time of messages and dropped packets in short bursts to see what happens when updates arrive late or out of order.

In both 96-player runs, a client ran out of room for incoming events that have to arrive in order. We know where the disconnect happened. We still need to find out which messages piled up and why.

## What went well

Groups of 64, 80 and 88 finished three minutes of combat at 20 simulation steps per second without missing a simulation deadline. We saved positions every five seconds, restarted the test database and checked every character’s final position. Every one matched.

All 128 positions matched in the largest run too. But the machine was nearly fully occupied, and hundreds of simulation steps finished late. The average still read 20 steps per second. That average alone would have hidden the delays.

## What comes next

The test machine was doing double duty, running both the game server and the simulated players. We’ll separate those jobs before drawing conclusions about how many people a realm can support.

For now, we’re using 80 simulated players as a repeatable comparison point. Our next priority is keeping players connected when combat messages arrive in bursts. You can follow that work on the [development roadmap](/roadmap/crowded-combat-networking/).

These were isolated development tests. The live realm and playtest limits haven’t changed.
