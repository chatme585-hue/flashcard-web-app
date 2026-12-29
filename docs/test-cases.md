| ID | Steps | Expected result | Pass/Fail |
| --- | --- | --- | --- |
| TC-01 | 1. Leave both the question and answer inputs empty.<br>

<br>2. Click the Submit / Add button. | Validation message(s) appear indicating the fields are required. No new card is added or saved to storage. |  |
| TC-02 | 1. Enter only spaces (e.g., `"   "`) in the question and/or answer inputs.<br>

<br>2. Click the Submit / Add button. | Input is rejected with a validation message. No new card is added or saved to storage. |  |
| TC-03 | 1. Enter a question containing more than 200 characters (e.g., 201 characters) and a valid answer.<br>

<br>2. Click the Submit / Add button. | Submission is rejected with a validation message indicating the 200-character limit. No new card is saved. |  |
| TC-04 | 1. Open DevTools > Application > Local Storage.<br>

<br>2. Manually save two card objects with the exact same `id`.<br>

<br>3. Refresh the page. | Only one of the cards with the duplicate `id` loads and renders in the app. |  |
| TC-05 | 1. Ensure at least two cards exist.<br>

<br>2. Navigate to the active card (e.g., card 2 of 2, or card 1 of 2).<br>

<br>3. Delete the active card. | The card is removed and the active index adjusts to a valid remaining card without errors or out-of-bounds states. |  |
| TC-06 | 1. Ensure only one card exists in the deck.<br>

<br>2. Delete that card. | The card is removed and the empty-state message appears. |  |
| TC-07 | 1. Add multiple cards and navigate to a specific card (e.g., card 2 of 3).<br>

<br>2. Reload the page. | All saved cards persist and the app restores the active position (card 2 of 3). |  |
| TC-08 | 1. Set the app's storage value to invalid JSON (e.g., `{bad json`).<br>

<br>2. Reload the page. | The app loads safely without crashing, falling back to an empty/default state. |  |
| TC-09 | 1. Save a card object in storage that is missing a required key (e.g., missing `question` or `answer`).<br>

<br>2. Reload the page. | The app loads safely without crashing, skipping or handling the malformed card cleanly. |  |
| TC-10 | 1. Save data in storage with the wrong data type (e.g., a string/number/object instead of an array, or a number where a string is expected).<br>

<br>2. Reload the page. | The app loads safely without crashing, falling back to a valid state. |  |
| TC-11 | 1. Using only the keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, arrow keys, etc.), fill out and add a new card.<br>

<br>2. Flip the card.<br>

<br>3. Move to the next card.<br>

<br>4. Delete a card. | All four actions (add, flip, next, delete) complete successfully with visible focus indicators and no mouse interaction. |  |
| TC-12 | 1. Enter `<script>alert(1)</script>` as the question and a valid answer.<br>

<br>2. Submit the card and view it. | No alert popup runs. The string `<script>alert(1)</script>` renders literally as plain text. |  |