# Analyst Notebook

Open this folder in VS Code. Edit the HTML, save it, then open or refresh index.html in your browser.

## Directory and fact sheets

The directory in index.html links to 18 fact sheets in the same folder. Each card shows the name, associated country and summary. To change a profile, edit its HTML file. If its directory details change, update the matching card in index.html too.

Use lowercase filenames such as apt29_cozy_bear.html, with underscores between words. Use apt00 for groups without a confirmed APT number and no_alias when the profile lists no confirmed nickname. For a new actor, copy an existing profile, revise its title, heading, evidence and citations, and give it a link back to index.html. Add a list item to the directory with a relative link and the attributes data-name, data-aliases and data-country. The country selector reads those cards automatically. Optional data-topics adds search terms.

Shared styles are in style.css. The directory loads script.js for search and reset. Sandworm’s source selector is local to apt44_sandworm.html. Profile and source links work with JavaScript disabled.

## Images and publishing

The Gemini-generated signal illustration and its smaller header export are in assets/images/. The Sandworm timeline is included in the fact sheet. Each profile credits its research in its own references.

Publish the root HTML files, style.css, script.js and assets/ together. For the manual CodePen submission, copy the directory body, CSS and JavaScript into their panels, use public URLs for the profile links and image, and test the Pen signed out before submitting it.

## Checks on 14 December 2026

The local HTML check found 18 distinct profile destinations. Each sheet had a return link, heading, review date, language, viewport and a local image. All internal fragment links resolved. The 49 external reference links use HTTPS. Their destinations were not tested online.

JavaScriptCore ran the directory script with simulated controls and the 18 cards’ metadata. Sandworm, mixed-case APT44 with padding, APT 44 and Voodoo Bear all found Sandworm. Russia appeared once in the alphabetised country list and returned four profiles. Selecting Russia and entering Voodoo Bear returned one profile. An unmatched term showed the empty state and reset restored 18 profiles. A card without optional topics no longer interrupts initialisation.

Earlier development checks covered keyboard navigation without JavaScript and the card strip at 360, 768 and 1280 px. Chrome could not start for the final rerun. Repeat the keyboard, reference and width checks on the final build. W3C Nu was unreachable for this revision. Validate the complete HTML and check the published Pen signed out before submitting.
