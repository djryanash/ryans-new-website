# SPECIFICATION.md

## Project: Weekend Atlas

Build a polished, responsive website that helps people find small adventures to do nearby. The site should feel like a friendly travel magazine: visual, calm, and easy to browse.

## Goals

- Let visitors discover appealing activities without creating an account.
- Make it easy to narrow ideas by time, budget, and activity type.
- Let visitors save ideas and revisit them later.
- Provide a “Surprise me” option for people who don’t know what they want.

## Target users

People looking for a simple plan for a free afternoon or weekend, including solo visitors, couples, and groups of friends.

## Scope

Create a client-side website using realistic sample content. Do not depend on a backend, login system, location service, or external API.

Persist saved activities in the browser so they remain saved after a refresh. If browser storage is unavailable, the site should still work for the current session.

## Page structure

### Header

- Brand name: **Weekend Atlas**
- Short tagline: **Small adventures, close to home.**
- Navigation links:
  - **Explore** — takes the user to the activity list.
  - **Saved** — shows saved activities.
- A prominent **Surprise me** button.
- On narrow screens, keep the header usable without horizontal scrolling. A compact menu is acceptable.

### Intro section

- Heading: **Make this weekend feel a little bigger.**
- Supporting text explaining that visitors can find easy, nearby-feeling ideas for their free time.
- Primary call to action: **Find an idea**, which scrolls to the activity list.
- Use an inviting editorial visual treatment. A simple CSS illustration, gradient, or bundled local asset is fine; do not require external image APIs.

### Activity discovery section

Include:

- A section heading and a short description.
- Search input for activity title, description, or location.
- Filters for:
  - Activity type
  - Time required
  - Budget
- A clear-filters control.
- A result count.
- A responsive grid of activity cards.

#### Activity types

- Outdoors
- Food & drink
- Arts & culture
- Slow day

#### Time options

- Under 1 hour
- 1–3 hours
- Half day

#### Budget options

- Free
- Under $25
- $25+

Filters should combine with one another. Search should be case-insensitive and update results as the user types.

### Activity cards

Each card should show:

- Activity title
- Activity type
- Short description
- Location or setting
- Estimated time
- Budget label
- A save/unsave button

Clicking a card should open a detail view, implemented as a modal or an inline expanded panel. It should include:

- Full description
- What to bring or know
- Time and budget
- A close control

The save button should not open the detail view. Clearly distinguish saved and unsaved states, and provide an accessible label such as “Save [activity name]” or “Remove [activity name] from saved.”

### Saved activities

- Selecting **Saved** should show only saved activities.
- Show an encouraging empty state when no activities are saved, with a button that returns to Explore.
- Saved activities should remain available after refresh.
- Users should be able to unsave an activity from the Saved view.

### Surprise me

- Select one activity at random from the currently matching activities.
- Show the selected idea in a prominent modal or panel with its details.
- Include a **Try another** control and a close control.
- If filters produce no matching activities, explain that there is nothing to pick from and offer to clear filters.
- The random selection should not always return the same item when multiple options are available.

## Sample content

Provide at least 12 activities, with a mix of types, durations, and budgets. Use believable, concise content. Example ideas:

- Take a sunrise walk along the river
- Visit a small neighborhood gallery
- Try a new pastry shop
- Pack a picnic and read in the park
- Browse a weekend farmers’ market
- Take a photo walk on a familiar street
- Visit a botanical garden
- Make a tasting flight of teas at home
- Explore a local history museum
- Watch the sunset from a scenic overlook
- Borrow a board game from the library
- Try a beginner-friendly pottery workshop

Avoid presenting fictional places or details as real-world recommendations. Use generic settings such as “Riverside path” or “Neighborhood café.”

## Visual design

- Use a warm, editorial style rather than a generic admin dashboard.
- Prefer a light background, restrained accent colors, generous spacing, and clear typography.
- Use rounded cards and subtle borders or shadows.
- Make the page feel lively through varied card accents, small category labels, and thoughtful empty states.
- Keep contrast high enough for readability.
- Use a consistent spacing, color, and type scale.
- Do not rely on emoji as the primary icons or visual identity.

## Responsive behavior

- Support mobile, tablet, and desktop layouts.
- The activity grid should adapt from one column on small screens to multiple columns on wider screens.
- Filters should stack or wrap cleanly on mobile.
- Modals must fit within the viewport and remain scrollable when their content is tall.
- Interactive controls should have comfortable touch targets.

## Accessibility

- Use semantic HTML landmarks and headings in a logical order.
- Ensure all controls can be operated by keyboard.
- Provide visible focus styles.
- Associate labels with form controls.
- Use accessible names for icon-only controls.
- Manage focus sensibly when a modal opens and closes.
- Do not communicate saved state, category, or errors by color alone.
- Respect reduced-motion preferences.

## Interaction and state

- The default view is Explore with no filters applied.
- Search and filters update the visible results and result count.
- If there are no matching activities, show a helpful empty state and a clear-filters action.
- Navigation between Explore and Saved should not unexpectedly reset saved items.
- Use browser storage for saved activity IDs. Handle malformed or unavailable stored data without breaking the app.
- Prevent background page interaction while a modal is open.

## Technical expectations

- Implement the site using the project’s existing framework and conventions.
- If no framework is present, use a simple, maintainable client-side implementation.
- Keep activity data separate from presentation logic.
- Avoid unnecessary dependencies and network requests.
- Do not include placeholder buttons or dead links.
- Include helpful comments only where the implementation is not self-explanatory.

## Acceptance criteria

- The site loads into a usable Explore view.
- At least 12 activities appear when no filters are active.
- Search, each filter, combined filters, and clear-filters work.
- Activity details can be opened and closed with mouse and keyboard.
- Activities can be saved and unsaved from cards and from the Saved view.
- Saved activities persist across a page refresh where browser storage is available.
- Surprise me selects from the current matching results and handles an empty result set.
- The layout works at mobile, tablet, and desktop widths without horizontal overflow.
- Empty states, focus states, and modal controls are present and usable.
