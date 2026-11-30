---
name: Lernstein
description: A sourced mineral study station for short, offline practice.
colors:
  mineral-paper: "#edf3f2"
  specimen-surface: "#f9fbf9"
  field-surface: "#e1e9e7"
  deep-ink: "#172f32"
  measured-teal: "#176f67"
  deep-teal: "#0c544f"
  muted-ink: "#4d6565"
  measurement-rule: "#a8b8b5"
  dark-paper: "#152426"
  dark-ink: "#e8f0ed"
  dark-accent: "#97ddc7"
typography:
  display:
    fontFamily: '"Avenir Next", Avenir, "Segoe UI", sans-serif'
    fontSize: "clamp(29px, 3.2vw, 42px)"
    fontWeight: 760
    lineHeight: 1.1
    letterSpacing: "-0.045em"
  body:
    fontFamily: '"Avenir Next", Avenir, "Segoe UI", sans-serif'
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: '"Avenir Next", Avenir, "Segoe UI", sans-serif'
    fontSize: "11px"
    fontWeight: 760
    letterSpacing: "0.11em"
rounded:
  square: "0px"
  micro: "2px"
  round: "50%"
components:
  button-primary:
    backgroundColor: "{colors.deep-teal}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "10px 17px"
    height: "48px"
  input-answer:
    backgroundColor: "{colors.specimen-surface}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.square}"
    padding: "10px 13px"
    height: "49px"
  button-mode-active:
    backgroundColor: "{colors.specimen-surface}"
    textColor: "{colors.deep-teal}"
    rounded: "{rounded.square}"
    padding: "7px 10px"
    height: "40px"
  learning-tab-active:
    backgroundColor: "{colors.mineral-paper}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.square}"
    padding: "0 17px"
    height: "64px"
  specimen-field:
    backgroundColor: "{colors.mineral-paper}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.square}"
    padding: "14px"
---

# Design System: Lernstein

## Overview

**Creative North Star: "The Mineral Study Station"**

Lernstein feels like a clear working surface for looking closely: a cool mineral-paper field, precise measurement marks, and one vivid specimen at a time. Simple diagrams carry real study information—color swatches and measured ranges—rather than acting as decoration. Source photography and a faceted vector fallback keep the object visible without relying on network-only media.

The interface encourages short, focused study. It makes the active question and its response obvious, then keeps the answer attached to its cited profile. Progress is local and useful, not a competitive reward system.

**Key Characteristics:**
- Cool, low-glare surfaces with deep green-blue ink.
- Sharp, ruled forms and a faceted mineral silhouette.
- Color and measurement graphics represent source facts.
- Responsive learning controls keep text labels with their icons.
- Light and dark themes use the same field-study structure.

## Colors

The palette pairs cool paper and dark ink with a single teal action color; gemstone hues appear only when they identify a source color.

### Primary
- **Measured Teal** (`{colors.measured-teal}`): Active learning tabs, progress, and the range marker on a real scale.
- **Deep Teal** (`{colors.deep-teal}`): Primary answer and next-step actions.

### Neutral
- **Mineral Paper** (`{colors.mineral-paper}`): Main page field in the light theme.
- **Specimen Surface** (`{colors.specimen-surface}`): Work surfaces, answer controls, and list rows.
- **Field Surface** (`{colors.field-surface}`): The specimen study area.
- **Deep Ink** (`{colors.deep-ink}`): Main reading and heading color.
- **Muted Ink** (`{colors.muted-ink}`): Secondary labels, help text, and measurements.
- **Measurement Rule** (`{colors.measurement-rule}`): Fine separators and scale outlines.
- **Dark Paper** (`{colors.dark-paper}`) and **Dark Ink** (`{colors.dark-ink}`): Dark-theme ground and main reading color.
- **Dark Accent** (`{colors.dark-accent}`): Dark-theme active control color.

### Named Rules
**The Evidence Color Rule.** Gemstone hues identify sourced color facts; teal identifies an action or a measured range.

## Typography

**Display Font:** Avenir Next (with Avenir, Segoe UI, and sans-serif fallbacks)
**Body Font:** Avenir Next (with system sans-serif fallbacks)
**Label/Mono Font:** None; labels use the same system sans-serif as the rest of the interface.

**Character:** Compact, direct, and readable at small sizes. Headings are heavy enough to make each study prompt unmistakable; uppercase labels are reserved for specimen metadata and measurement notation.

### Hierarchy
- **Display** (760, `clamp(29px, 3.2vw, 42px)`, 1.1): The active learning-area title.
- **Headline** (710, `clamp(22px, 2.2vw, 29px)`, 1.2): The question being answered.
- **Title** (720, 15–20px, 1.2): Navigation and compact section titles.
- **Body** (400, 15px, 1.5): Instructions, source facts, and general reading.
- **Label** (760, 9–12px, 1.5, tracked uppercase where used): Specimen index, scale labels, and metadata.

### Named Rules
**The Question First Rule.** Keep the prompt larger than its hint, and never let a decorative label compete with the task.

## Layout

The app uses a centered fluid shell (up to 1440px) and a two-column specimen-and-question workbench on wide screens. The measured specimen field occupies the left side; answer controls and source link occupy the right. At 760px and below, the specimen and answer steps stack, and the learning-area tab strip remains reachable by horizontal scrolling with the active tab kept in view. At 430px, answer choices and controls become single-column where needed. Collection rows retain a readable name and source fact while lower-priority metadata drops away.

Use the 1050px, 760px, and 430px breakpoints already defined in `styles.css`. The specimen's coordinate grid is reserved for its study surface, where it reads as measurement notation rather than page decoration.

## Elevation & Depth

The surface is flat at rest. Tonal fields and one-pixel rules separate the specimen area, controls, and evidence; a soft offset shadow belongs only to the faceted illustration. Feedback uses explicit success, retry, and note colors instead of elevation.

## Shapes

Controls and data fields use square corners (0px) so the study surface reads as a labeled instrument, not a stack of floating cards. Tiny 2px corners appear only on compact status and utility controls; round swatches display color samples. Faceted linework gives the gemstone fallback its silhouette.

## Components

### Buttons
- **Primary:** Deep teal, square, high-contrast actions with a concise verb and right-arrow cue.
- **Mode:** Compact icon-plus-label controls; the active mode gains a surface and a thin rule, not a pill.
- **Focus:** A clearly visible, offset 3px outline in amber.
- **Disabled:** The control remains legible while its reduced opacity signals that the answer is already recorded.

### Inputs / Fields
- **Answer input:** Square field with a 1px measurement rule, a visible label, and a 48px primary submit action.
- **Property selector:** Native select with explicit label and a visible source-availability state.
- **Search:** Full-width field in the expandable specimen index; filtering text states the number of matches.

### Chips
- **Difficult stone:** A small, ruled text control; its active state uses amber and a filled star.
- **Color samples:** Small circles with accessible names and tooltips, each mapped to an encyclopedia color.

### Navigation
- **Learning areas:** Text-labeled tabs with a small outlined glyph and a thin teal active rule. The tab strip scrolls horizontally when needed, shows a directional cue, and keeps the selected tab visible.
- **Practice modes:** Keyboard, flashcard, choice, matching, and review remain labeled beside their icons.

### Signature Component
- **Specimen field:** A locally sourced photo or faceted SVG rests on a coordinate-marked surface. Its source link stays adjacent to the answer; numeric properties can add a small, labeled range scale.

## Do's and Don'ts

### Do:
- **Do** keep color and numeric graphics attached to the property they explain.
- **Do** link every specimen to its localized source profile.
- **Do** show unavailable facts as unavailable rather than filling gaps.
- **Do** keep all image and study paths local so they can be cached offline.
- **Do** include text alongside every learning-mode icon.

### Don't:
- **Don't** use a guessed geological formation or a color as if it were a verified fact.
- **Don't** turn the learning surface into a crowded game dashboard or competitive scoreboard.
- **Don't** add decorative charts, gradients, or nested cards that distract from the active question.
