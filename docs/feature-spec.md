# Feature Spec
## Add a card
As a learner, I want to add a new card with a question and an answer so that I can grow my deck with material I need to study.

Acceptance criteria:
- Question is required.
- Answer is required.
- Question is at most 200 characters.

## Edit a card
As a learner, I want to edit the question or answer on an existing card so that I can fix mistakes and keep my deck accurate.

Acceptance criteria:
- Edited question is required and is at most 200 characters.
- Edited answer is required.
- Changes are saved and shown the next time I view the card.

## Delete a card
As a learner, I want to delete a card I no longer need so that my deck stays focused and uncluttered.

Acceptance criteria:
- User is asked to confirm before the card is deleted.
- Deleted card is removed from the deck immediately.
- Deleting a card does not delete any other cards.

## Flip a card
As a learner, I want to flip a card to reveal the answer so that I can check whether I recalled it correctly.

Acceptance criteria:
- Card starts showing the question side.
- Flipping shows the answer side.
- Flipping again returns to the question side.

## Navigate a deck
As a learner, I want to move forward and backward through a deck so that I can study cards in order at my own pace.

Acceptance criteria:
- Next moves to the following card.
- Previous moves to the preceding card.
- Current position is shown, such as Card 2 of 10.

## Track progress
As a learner, I want to see my progress through a deck so that I know how much I have studied and what is left.

Acceptance criteria:
- Progress shows how many cards have been viewed in the current session.
- Progress updates when I move to a new card.
- Progress resets when I start a new study session.

## Edge cases
- **Empty deck:** Study view shows a clear empty state and offers a way to add a card, with no broken navigation or progress display.
- **First card:** Previous is disabled or does nothing, and the card still displays correctly.
- **Last card:** Next is disabled or does nothing, and progress shows the deck as complete for that session.
- **Deleting the card you're viewing:** After confirmation, the view moves to the next available card, or the previous card if the deleted card was last, or the empty state if no cards remain.
- **Corrupted saved data:** Invalid or unreadable saved deck data does not crash the app; the app shows an error message and offers to start with an empty deck.