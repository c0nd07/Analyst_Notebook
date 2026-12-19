# Analyst Notebook — project demo

Analyst Notebook is a lightweight, searchable reference library for advanced persistent threat (APT) groups. This demonstration follows a typical threat-intelligence research workflow: locate an actor, open its fact sheet, and inspect the supporting evidence.

![Six-frame illustrated Analyst Notebook walkthrough](../assets/images/analyst-notebook-demo.gif)

*Illustrated demonstration based on the repository's HTML, CSS and JavaScript. It is not a live screen recording.*

## Try the workflow

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open the profile index | 18 APT profiles are listed in a horizontally scrolling card directory. |
| 2 | Use the side arrows, drag the card strip or swipe on a touchscreen | Browse more fact sheets. |
| 3 | Choose **Russia** from the associated country dropdown | Four profiles: Sandworm, APT28, APT29 and Turla. |
| 4 | Enter **Voodoo Bear** in the search field | One match: Sandworm (APT44). The alias and country filters work together. |
| 5 | Open the Sandworm card | A standalone fact sheet with attribution, reported activity, techniques, campaign context and numbered references. |
| 6 | Scroll to **Sources and evidence**, then select **Incident investigation** | One of five references is displayed. Selecting **All evidence** restores the full list. |
| 7 | Return to the index. Search for **APT 44**, then select **Reset filters** | The search finds Sandworm; reset restores all 18 profiles. |

## Run it yourself

Clone or open this repository in GitHub Codespaces. From the repository root:

```bash
python3 -m http.server 8000
```

In Codespaces, forward **port 8000** using the **Ports** tab and open its forwarded address in your browser. Leave the port private. On a laptop, open `http://localhost:8000`. No Python packages are needed, and the site is also usable by opening `index.html` directly.

## Project structure

- [Index](../index.html): profile cards and filtering controls.
- [Stylesheet](../style.css): shared directory and fact-sheet layout.
- [JavaScript](../script.js): search, country filtering, reset and carousel navigation.
- [Sandworm fact sheet](../apt44_sandworm.html): example actor profile and source-type filtering.

This is an educational threat-intelligence reference project. Country associations and actor aliases follow the cited reporting; consult each profile's sources for the underlying evidence and caveats.
