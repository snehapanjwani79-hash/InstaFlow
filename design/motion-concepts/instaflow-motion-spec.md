# InstaFlow motion specification

This document annotates motion for the approved nine-screen design. It does not change layout, information architecture, color, typography, spacing, navigation, or functionality.

## Shared motion language

- **Tactile feedback:** 90–160 ms, `easeOutCubic`; buttons and tappable cards compress to 0.98 and return without bounce.
- **Content transition:** 180–320 ms, `easeOutCubic` or `easeInOutCubic`; fades use no more than 12 px of travel.
- **Navigation continuity:** 240–360 ms, emphasized ease-out; forward routes enter from the trailing edge while the previous route fades slightly, and back navigation reverses direction.
- **Bottom sheets:** 320–420 ms, critically damped spring; the backdrop fades independently in 180 ms.
- **Loading:** skeleton shimmer is low-contrast and limited to unresolved content; determinate progress is preferred when available.
- **Success and error:** success uses a short check draw plus persistent text/color; errors fade and lift 6 px without shake.
- **Reduced motion:** remove travel, scale, stagger, count-up, chart drawing, and decorative loops. Retain 100–160 ms crossfades and all persistent labels/icons.
- **Performance:** animate opacity, transform, clipping, and existing progress values. Avoid blur animation, particle systems, large continuously repainted gradients, and unbounded loops.

## Screen concepts

### 1. Session Resolver / Splash

- **Animation:** logo resolves from 0.98 scale and fade; progress line advances between Session, Account, and Workspace; deep-link card uses a determinate sweep; offline/error card crossfades into place.
- **Trigger:** app launch, restored-session milestones, deep-link consumption, or bootstrap failure.
- **Timing:** logo 280 ms; each milestone 220 ms; progress sweep reflects real work and never loops falsely; error 220 ms.
- **Character:** calm, linear-to-ease-out, no playful bounce.
- **Feedback:** confirms forward progress and clearly distinguishes loading from retryable failure.
- **Type:** entrance, loading, state, error, guarded navigation.

### 2. Clerk Authentication

- **Animation:** segmented mode indicator glides between Sign In, Sign Up, and Recovery; provider panel crossfades its owned content; primary button compresses, then changes to an inline loading state; cancellation/error message fades upward; success check hands off to Session Resolver.
- **Trigger:** mode selection, submit, provider callback, cancel, error, or success.
- **Timing:** segment 220 ms; content crossfade 180 ms; press 100 ms; loading-to-success 260 ms; route handoff 300 ms.
- **Character:** secure and restrained, with continuity rather than flourish.
- **Feedback:** makes provider ownership and authentication progress legible without implying local password handling.
- **Type:** interaction, loading, success/error, navigation.

### 3. Dashboard

- **Animation:** skeletons dissolve into content; headline metric counts once on fresh data; chart reveals left-to-right; four automation rows enter with a 35 ms stagger; account/range filters animate their selection indicator; refresh updates values in place rather than replaying the entire entrance.
- **Trigger:** first successful load, account/range change, pull-to-refresh, or partial retry.
- **Timing:** skeleton crossfade 180 ms; count/chart 500–650 ms; row stagger 35 ms with 220 ms items; filter 200 ms.
- **Character:** informative and quiet; no repeated presentation-style animation on tab returns.
- **Feedback:** communicates that data is current and which filter scope is active.
- **Type:** loading, entrance, interaction, state, error recovery.

### 4. Instagram Accounts

- **Animation:** refresh icon rotates once per refresh; OAuth progress ring advances; connected check draws and the success banner settles; reconnect state crossfades status text and actions; disconnect confirmation rises as a sheet and the removed account collapses after confirmation.
- **Trigger:** refresh, connect/reconnect, OAuth callback, success/failure, or disconnect.
- **Timing:** refresh 500 ms minimum; progress follows provider state; success 280 ms; status morph 240 ms; sheet 360 ms; row collapse 260 ms.
- **Character:** reassuring and deliberate.
- **Feedback:** separates provider work, success, reauthentication, and destructive confirmation.
- **Type:** interaction, loading, success/error, state, sheet navigation.

### 5. Post Picker

- **Animation:** grid uses skeleton tiles then a short fade; selected tile border/check draw in 180 ms; selection sheet rises from the bottom; account changes crossfade the grid; load-more appends rows with a small stagger; reauthentication and empty states replace the grid without layout jump.
- **Trigger:** initial load, media tap, account change, pagination, empty/error, or selection confirmation.
- **Timing:** grid crossfade 180 ms; selection 180 ms; sheet 340 ms; appended tiles 25 ms stagger/200 ms each; account change 220 ms.
- **Character:** direct, media-first, and responsive.
- **Feedback:** makes selection and pagination unmistakable while preserving stable grid geometry.
- **Type:** loading, interaction, state, navigation.

### 6. Automation List

- **Animation:** filter chips glide their selected surface; list results crossfade and move no more than 8 px; active/paused label and dot transition together; create button compresses and opens the Editor with stack continuity; empty/error modules fade in only when applicable.
- **Trigger:** filter change, refresh, status change, create, open, empty result, or failure.
- **Timing:** filters 200 ms; result transition 220 ms; status 240 ms; button 100 ms; route 300 ms.
- **Character:** efficient and stable, avoiding large list reshuffles.
- **Feedback:** confirms applied filters and automation state without relying on color alone.
- **Type:** interaction, state, loading/error, navigation.

### 7. Automation Editor

- **Animation:** automation-type indicator slides; discriminated field groups collapse/expand with fade and clipped height; validation messages appear beneath their fields; save button becomes determinate loading where possible, then a compact success confirmation; conflict and reauthentication panels fade upward without shake.
- **Trigger:** type selection, dependent value change, validation, save, conflict, provider failure, or post-picker return.
- **Timing:** type indicator 220 ms; field groups 260–320 ms; validation 180 ms; save transition 220 ms; success hold 600 ms before navigation.
- **Character:** predictable and calm, preserving the user's scroll position.
- **Feedback:** explains why fields appear, what needs attention, and whether the save completed.
- **Type:** interaction, conditional state, validation, loading, success/error, navigation.

### 8. Automation Detail / Activity

- **Animation:** metrics and chart reveal once on fresh load; 7/30-day indicator glides while data crossfades; new activity rows fade and slide 6 px from the top; Active to Paused uses a synchronized icon/label morph and persistent status text; action confirmation sheets rise from the bottom.
- **Trigger:** initial load, time/status filter, refreshed activity, pause/activate/archive, retry, or edit.
- **Timing:** metrics/chart 500–650 ms; filter 220 ms; activity 220 ms; status 260 ms; sheet 360 ms; route 300 ms.
- **Character:** factual and restrained; no pulsing live-feed effects.
- **Feedback:** communicates scope, freshness, activity arrival, and status changes explicitly.
- **Type:** entrance, interaction, state, loading/error, navigation.

### 9. Settings / Profile

- **Animation:** editable fields gain a soft focus border; Save profile compresses then enters loading; success check draws and remains paired with text; error fades upward with Retry; sign-out confirmation rises as a sheet; successful sign-out fades to Session Resolver before Authentication.
- **Trigger:** focus, save, save result, retry, sign-out request, confirmation, or session invalidation.
- **Timing:** focus 140 ms; press 100 ms; save state 220 ms; success/error 220 ms; sheet 360 ms; resolver handoff 300 ms.
- **Character:** quiet and trustworthy.
- **Feedback:** confirms persistence, presents recoverable failure, and maintains guarded-navigation continuity.
- **Type:** interaction, loading, success/error, confirmation, navigation.

## Reduced-motion equivalence

Every concept remains understandable with animation disabled. Selection retains its border/check, status retains icon plus text, progress retains labels and values, errors retain their message and Retry action, and success retains its check and confirmation copy.
