# Practice Lab design system

Define common tokens in `shared-assets/css/practice-lab.css`. Lab styles extend the shared components for each mechanic.

## Palette

| Color | Hex | Use |
| --- | --- | --- |
| Steel Blue | `#5A7594` | Header, primary actions, and connectors |
| Soft Denim | `#8EA7C2` | Secondary accents, header edge, and illustration |
| Warm Taupe | `#C7B8A5` | Supporting borders, inactive progress segments, and illustration |
| Warm Linen | `#EDE6DC` | Case files, reflection, and illustration background |
| Deep Slate | `#3D4652` | Primary body text |
| White | `#FFFFFF` | Cards and primary action text |
| Forest Green | `#397353` | Success stripe and placed label |
| Muted Amber | `#A67524` | Guidance and hint stripe |
| Muted Red | `#A65353` | Placement retry stripe |

Additional tokens include Dark Steel Blue `#496482` for focus, active progress, secondary labels, and primary hover, Ink `#263545` for headings and control labels, Paper `#F7F4EF` for the page and empty slots, and `#857B6E` for interactive outlines. The light border `#DED5C8` separates surfaces. Pale feedback backgrounds are `#EFF4F9` for guidance, `#EEF5EF` for success, `#FBF3E5` for hints, and `#FBEFEE` for retries.

| Verified pair | Contrast |
| --- | ---: |
| White on Steel Blue | 4.77:1 |
| White on Dark Steel Blue | 6.13:1 |
| Deep Slate on Warm Linen | 7.72:1 |
| Dark Steel Blue on pale blue | 5.54:1 |
| Forest Green on pale green | 5.05:1 |
| Interactive outline on Paper | 3.79:1 |
| Muted Amber stripe on pale amber | 3.67:1 |
| Muted Red stripe on pale red | 4.69:1 |

White on Steel Blue meets the normal-text contrast threshold, so the approved primary fill is used for both the header and main actions. Use dark text for hint and retry copy. Dark Steel Blue supplies a stronger focus ring and readable text on light surfaces. Text labels such as **Selected**, **Placed**, **Changed**, and **Same as Evening A** accompany state colors.

## Typography and spacing

- Use Arial, Helvetica, sans-serif with a 17 px default and approximately 1.6 body line height.
- Use 27–30 px for game titles, 21–22 px for section headings, and 14–15 px for supporting text. Use relative sizes so browser text preferences are respected.
- Cap content at 1,050 px. Use fluid outer gutters of 16–40 px and panel padding of 18–36 px. Related items typically use 8–12 px gaps. Distinct regions use about 20–24 px.
- Use rounded rectangles, fine borders, and light shadows. Keep icons decorative when a text label conveys the same meaning. Keep visual assets local and omit university marks.

## Shared components

| Component | Implementation |
| --- | --- |
| Lab shell | Course header, time and utility navigation, stage progress, main activity, and ungraded footer |
| Welcome and debrief | Two-column welcome when space allows, reflection panel, and clear start or replay actions |
| Feedback and hints | Text heading and specific guidance, plus a persistent polite live region for announcements |
| Activity controls | Native buttons with a 44 × 44 px minimum, visible focus, and common button states |
| Cards | Text-based controls with normalized spacing, native focus, and press or expansion state as applicable |
| Placement | Drag-and-drop for pointer users and select-then-select for keyboard, pointer, and touch |
| Dialogs | Native modal dialog with a visible heading, initial focus, Escape support, and focus return |
| Responsive activity | Placement and comparison boards stack at widths below 720 px |

Game stages use focused headings when the view changes. Give each destination a short meaningful label and use readable text to signal a successful move. Keep the focus indicator visible after any action that removes or replaces the active control. Reduced-motion preferences disable cosmetic transitions.
