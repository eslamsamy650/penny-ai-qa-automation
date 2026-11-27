# Authentication Module — Test Cases

**Application:** Automation Exercise  
**Framework:** Playwright / JavaScript  
**Source of truth:** This document describes the current scenarios; the automated implementation is linked per case. Test IDs are stable traceability keys.

## Priority and tag guide

| Priority | Meaning |
| --- | --- |
| Critical | Core business journey; failure blocks a primary user flow. |
| High | Important functionality or negative behavior with significant user impact. |
| Medium | Validation or secondary behavior. |
| Low | Supplementary behavior. |

Tags use separate dimensions: priority (`@critical`, `@high`, `@medium`, `@low`), test type (`@functional`, `@negative`, `@session`, `@characterization`), execution group (`@smoke`, `@regression`), and platform (`@desktop`, `@mobile`). A priority describes business impact; an execution group selects when the test runs. Shared journeys can carry both platform tags. Allure severity is mapped separately in test metadata.

## Signup

### SU-01 — Register a new user successfully

- **Priority/type:** Critical; positive, functional.
- **Platforms/tags:** Desktop and mobile; `@critical` `@smoke` `@functional` `@regression` `@desktop` `@mobile`.
- **Precondition:** A unique email address is available; the test creates a new account.
- **Steps:** Open signup; enter a generated name and email; complete account and address details; create the account; continue to Home.
- **Expected:** Account creation is confirmed, Home is reached, and the generated username is shown as authenticated.
- **Automation:** [signup.spec.js](../tests/auth/signup.spec.js)

### SU-02 — Reject registration using an existing email

- **Priority/type:** High; negative, regression.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Precondition:** The test first creates an account with the email it will reuse.
- **Steps:** Register a generated account; log out; start signup again using the same name and email.
- **Expected:** Signup is rejected and `Email Address already exist!` is displayed.
- **Automation:** [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-03 — Reject an invalid email format

- **Priority/type:** Medium; negative, browser validation.
- **Platform/tags:** Desktop; `@medium` `@negative` `@regression` `@desktop`.
- **Steps:** Enter a valid name and malformed email on the initial signup form; submit.
- **Expected:** Browser email validation reports a type mismatch and signup does not advance.
- **Automation:** [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-04 — Prevent signup without a name

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Leave name blank, enter a generated email, and submit.
- **Expected:** The name input reports a missing required value and signup does not advance.
- **Automation:** [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-05 — Prevent signup without an email

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Enter a name, leave email blank, and submit.
- **Expected:** The email input reports a missing required value and signup does not advance.
- **Automation:** [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-06 — Prevent account creation when password is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Precondition:** The initial signup stage has advanced to account information.
- **Steps:** Submit Create Account without entering a password.
- **Expected:** The password input reports a missing required value and registration remains on the form.
- **Automation:** [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-07 — Prevent account creation when address is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Precondition:** Initial signup and account information are complete.
- **Steps:** Fill the address form except Address; submit Create Account.
- **Expected:** Address reports a missing required value and registration remains on the form.
- **Automation:** [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-08 — Prevent account creation when first name is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Complete registration data except First Name; submit Create Account.
- **Expected:** First Name reports a missing required value and registration remains on the form.
- **Automation:** Data-driven case in [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-09 — Prevent account creation when last name is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Complete registration data except Last Name; submit Create Account.
- **Expected:** Last Name reports a missing required value and registration remains on the form.
- **Automation:** Data-driven case in [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-10 — Register using the default country when country data is omitted (characterization)

- **Classification:** Characterization of observed behavior; this is not a confirmed business requirement.
- **Priority/type:** Medium; functional, regression.
- **Platform/tags:** Desktop; `@medium` `@functional` `@regression` `@desktop`.
- **Steps:** Complete registration data without providing or selecting a Country value; inspect the form's default, then submit Create Account.
- **Expected:** The form preselects India as its default Country, registration succeeds, and the Account Created confirmation appears. This characterizes the observed default behavior; it does not claim the DOM value is empty.
- **Automation:** [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-11 — Prevent account creation when state is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Complete registration data except State; submit Create Account.
- **Expected:** State reports a missing required value and registration remains on the form.
- **Automation:** Data-driven case in [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-12 — Prevent account creation when city is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Complete registration data except City; submit Create Account.
- **Expected:** City reports a missing required value and registration remains on the form.
- **Automation:** Data-driven case in [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-13 — Prevent account creation when zipcode is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Complete registration data except Zipcode; submit Create Account.
- **Expected:** Zipcode reports a missing required value and registration remains on the form.
- **Automation:** Data-driven case in [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

### SU-14 — Prevent account creation when mobile number is missing

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Complete registration data except Mobile Number; submit Create Account.
- **Expected:** Mobile Number reports a missing required value and registration remains on the form.
- **Automation:** Data-driven case in [signup-validation.spec.js](../tests/auth/signup-validation.spec.js)

## Login

### LI-01 — Login successfully with valid credentials

- **Priority/type:** Critical; positive, functional.
- **Platforms/tags:** Desktop and mobile; `@critical` `@smoke` `@functional` `@regression` `@desktop` `@mobile`.
- **Precondition:** Dedicated account email, password, and expected username are configured in the environment.
- **Steps:** Open Login; enter the registered email and password; submit.
- **Expected:** The authenticated Home page appears and displays the configured username.
- **Automation:** [login.spec.js](../tests/auth/login.spec.js)

### LI-02 — Reject login with an incorrect password

- **Priority/type:** High; negative, authentication.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Precondition:** The email belongs to a registered account.
- **Steps:** Submit the registered email with an incorrect password.
- **Expected:** Login is rejected, `Your email or password is incorrect!` appears, and the user remains on Login.
- **Automation:** [login-validation.spec.js](../tests/auth/login-validation.spec.js)

### LI-03 — Reject login using an unregistered email

- **Priority/type:** High; negative, authentication.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Submit a generated unregistered email and an incorrect password.
- **Expected:** The generic login error appears and the user remains unauthenticated on Login.
- **Automation:** [login-validation.spec.js](../tests/auth/login-validation.spec.js)

### LI-04 — Prevent login without an email

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Enter a password, leave email blank, and submit.
- **Expected:** Browser required-field validation reports the missing email; navigation does not occur.
- **Automation:** [login-validation.spec.js](../tests/auth/login-validation.spec.js)

### LI-05 — Prevent login without a password

- **Priority/type:** High; negative, required-field validation.
- **Platform/tags:** Desktop; `@high` `@negative` `@regression` `@desktop`.
- **Steps:** Enter an email, leave password blank, and submit.
- **Expected:** Browser required-field validation reports the missing password; navigation does not occur.
- **Automation:** [login-validation.spec.js](../tests/auth/login-validation.spec.js)

### LI-06 — Reject invalid email format during login

- **Priority/type:** Medium; negative, browser validation.
- **Platform/tags:** Desktop; `@medium` `@negative` `@regression` `@desktop`.
- **Steps:** Enter a malformed email and a password; submit.
- **Expected:** Browser email validation reports a type mismatch and Login does not advance.
- **Automation:** [login-validation.spec.js](../tests/auth/login-validation.spec.js)

### LI-07 — Verify that the password is masked

- **Priority/type:** Low; functional, input usability.
- **Platforms/tags:** Desktop and mobile; `@low` `@functional` `@regression` `@desktop` `@mobile`.
- **Steps:** Open Login and inspect the password input type.
- **Expected:** The password input uses `type="password"`.
- **Automation:** [login-validation.spec.js](../tests/auth/login-validation.spec.js)

## Logout

### LO-01 — Logout successfully

- **Priority/type:** Critical; positive, functional.
- **Platforms/tags:** Desktop and mobile; `@critical` `@smoke` `@functional` `@regression` `@desktop` `@mobile`.
- **Precondition:** Dedicated account email, password, and expected username are configured.
- **Steps:** Log in; verify authenticated identity; click Logout.
- **Expected:** Login page appears and authenticated username and logout navigation are absent.
- **Automation:** [logout.spec.js](../tests/auth/logout.spec.js)

### LO-05 — Access the public Home page after logout

- **Priority/type:** Medium; functional, session/navigation.
- **Platform/tags:** Desktop; `@medium` `@functional` `@session` `@regression` `@desktop`.
- **Precondition:** Dedicated account email, password, and expected username are configured.
- **Steps:** Log in, log out, then navigate to Home.
- **Expected:** Public Home is accessible without authenticated username or logout navigation.
- **Automation:** [logout.spec.js](../tests/auth/logout.spec.js)

## Registration and authentication lifecycle

### AUTH-01 — Complete registration and authentication lifecycle with a new user

- **Priority/type:** Critical; functional, regression.
- **Platform/tags:** Desktop; `@critical` `@functional` `@regression` `@desktop`.
- **Precondition:** A unique generated email is available.
- **Steps:** Register; confirm account creation; continue to Home; log out; log in with the new credentials; log out again.
- **Expected:** The new account is created, its credentials work for a later login, and both logout steps remove authenticated navigation.
- **Automation:** [registration-lifecycle.spec.js](../tests/auth/registration-lifecycle.spec.js)

## Session management

### SE-01 — Verify authenticated access is not restored after logout

- **Priority/type:** High; session, regression.
- **Platforms/tags:** Desktop and mobile; `@high` `@session` `@regression` `@desktop` `@mobile`.
- **Precondition:** Dedicated account email, password, and expected username are configured.
- **Steps:** Log in; log out; use browser Back; inspect identity/navigation; reload and inspect again.
- **Expected:** Back may briefly display browser-cached page content. After reload, a usable public Home page is shown, authenticated identity and logout navigation are absent, and the user is not authenticated.
- **Automation:** [session.spec.js](../tests/session/session.spec.js)

## Coverage and execution notes

The current suite contains 25 desktop test cases. Five shared scenarios are additionally tagged `@mobile` and run by the Pixel 7 mobile Chromium project: SU-01, LI-01, LI-07, LO-01, and SE-01. Mobile signup creates a persistent account. There is no separate mobile-only duplicate of these test implementations.

The external application can return queue-full pages, Cloudflare 520 responses, or HTTP 503 responses. Such a run may be reported by Playwright as failed even though the intended application flow was not reached; classify the result as environment-blocked or inconclusive when the evidence supports that conclusion. See the [test plan's latest full-suite execution](test-plan.md#latest-full-suite-execution) for the recorded run results; scenario definitions do not imply that a test has passed.

