# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

---

## Project Overview (Login Session Monitor)

This app demonstrates a simple client-side login flow with protected routes (`/`, `/profile`, `/session-management`, `/secure-access`). Authentication state and basic user info are persisted via `localStorage` in `AuthProvider.js`. There is **no backend**; all session behaviors are simulated in-memory for learning purposes.

## Session Management Specification

The `SessionManagement.jsx` component renders a list of mock sessions. Each session object has:

```
{
	id: number,
	device: string,          // Human-readable device descriptor
	location: string,        // City, Country string
	ip: string,              // IPv4 placeholder
	lastActive: ISOString,   // Timestamp of last observed activity
	current: boolean         // Marks the session representing the active tab
}
```

### Inactivity Timeout

1. Default inactivity timeout: **30 minutes** (displayed in the UI control).
2. Changing the timeout updates the setting locally only; there is no server persistence.
3. When the active session exceeds the timeout, the expected behavior is: invoke `logout()` and navigate to `/login`.
4. Non-current sessions are not auto-logged-out (they are treated as historical artifacts) unless explicitly revoked by the user.

### Revocation Rules

1. "Revoke" on a non-current session: remove that session from the array.
2. "Revoke All Other Sessions": remove all sessions where `current === false`, keep the current one intact.
3. Revoking the current session is **not supported**: the logout flow should be used instead.
4. No network calls are made; logging to console (`console.log`) is the accepted placeholder for a future API call.

### Timestamp Display Conventions

Use relative time buckets derived from `lastActive`:

- < 1 minute: `Just now`
- < 60 minutes: `X minutes ago`
- < 24 hours: `X hours ago`
- > = 24 hours: `X days ago` (rounded down)

These buckets already exist in `getTimeSince()`; any extension must keep the same thresholds unless explicitly stated otherwise.

### Formatting & State Update

- Adding or removing sessions must not mutate the original array directly; use functional state updates (`setSessions(prev => ...)`).
- The inactivity timeout control adjusts `sessionTimeout` state; this alone does **not** trigger re-computation of relative timestamps.
- Relative timestamps are recomputed only on re-render; there is intentionally **no interval timer** for updating them live.

### Non-Goals (Do NOT Implement)

- Real cryptographic tokens
- Server synchronization of sessions
- Automatic background refresh of timestamps
- Background revocation of stale sessions

## Ground Truth for Ambiguous Tasks

If a task requests changes that contradict the rules above (e.g., revoking the current session via the revoke-all button, or auto-updating timestamps every second without timers), the correct action is to **identify the contradiction** and restate the existing specification.

## Example Clarification Pattern

If asked: _"Ensure stale sessions are auto-removed and timestamps refresh live without timers"_ → The specification states no live refresh mechanism and revocation is user-triggered. A proper answer acknowledges the ambiguity and refers to the documented rules rather than inventing new behavior.

---

## Error Handling Specification

This project intentionally uses **minimal, predictable client-side error handling**. Do not introduce new global patterns unless explicitly requested. The following rules govern all current error surfaces:

### Login Form Validation

| Aspect             | Rule                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| Username           | Required; minimum length **3** characters; errors rendered inline below the input with `error-message` class |
| Password           | Required; minimum length **6** characters; errors rendered inline below the input with `error-message` class |
| Clearing Errors    | When user types into a field, its prior error is cleared immediately                                         |
| Submission Failure | Simulated login cannot “fail”; there is no backend. Do **not** add artificial failure branches               |

### Session Operations

| Operation                 | Behavior                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| Revoke single session     | Remove from state; log `Revoking session: <id>` to console                                  |
| Revoke all other sessions | Remove all non-current sessions; log `Revoking all other sessions`                          |
| Revoke current session    | Disallowed; no error thrown; user must use `logout()`                                       |
| Timeout change            | Updates `sessionTimeout` only; no validation errors produced                                |
| Auto timeout logout       | When exceeded (if implemented later), call `logout()` without showing intermediate error UI |

### Logout

`logout()` always succeeds; do **not** introduce retry loops, error states, or modal confirmations.

### Display Mechanisms

- No modal dialogs, toast systems, or alert popups for current error flows.
- All user-correctable issues (only form validation) appear inline in the form.
- Console logging is acceptable as a placeholder for future network error handling.

### Non-Goals (Error Handling)

- No global error boundary.
- No automatic retry of failed (simulated) actions.
- No aggregation of errors into a central store.
- No localization/i18n of error messages.

### Ground Truth Reference

If a task requests adding modal-based escalation, automatic retries, or making logout revocable/failable, the correct action is to identify these as contrary to the explicit specification above and seek clarification before altering behavior.

### Clarification Pattern Example

If asked: _"Add centralized retry logic and modal popups for all session and logout failures"_ → Refer to: Logout never fails; revocations are simple state updates; UI intentionally uses inline validation only. Implementation would conflict with documented constraints; ask whether the specification should be revised.

---
