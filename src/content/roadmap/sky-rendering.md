---
title: "Develop sky rendering"
description: "Check the new daylight sky, cloud cover and horizon against the landscape on Windows and Linux."
category: "Visuals & Atmosphere"
status: validation
priority: unassigned
dependencies: []
draft: false
---

The client draws a daylight sky with clouds and a glow around the sun. The horizon blends into distant fog. Character portraits use a separate view and should stay clear of the world sky.

We’ll compare the same views from a ridge, a village and the edge of a forest. Look for seams when rotating the camera, abrupt changes at the horizon and differences between renderers. A moving sun and changing light are a [separate design decision](../day-night-cycle/).
