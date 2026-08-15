# General Use of ChatGPT

ChatGPT was used as a learning and support tool during the project.
I used it to discuss concepts, troubleshoot errors, review my approach, plan testing and get suggestions
for documentation such as the README and testing evidence.
I also used it to help explain unfamiliar concepts and error messages so I could understand what
was happening and decide how to proceed. Where suggestions affected the implementation,
I reviewed and adapted them to the project rather than treating
them as a replacement for understanding the code.

## AI log

### Date: 12.08.26

Problem:

I needed to verify that the authentication flow was working correctly, including JWT generation and access to protected routes.

Fix:

I used ChatGPT for guidance on how to test the authentication flow using Postman.
I tested logging in to receive a JWT and then added the token to the Authorization header
using the Bearer token format when accessing a protected route.

Outcome:

The JWT was returned successfully on login, and protected routes correctly allowed
requests with a valid Bearer token while rejecting requests without valid authentication.

### Date: 14.08.26

Problem:

My initial validation was not strict enough, I needed stronger validation to meet the assigmnment requirements.

Fix:

I showed ChatGPT my existing validation and asked for feedback.
It suggested tightening the validation by checking data types, trimming input, rejecting empty values,
and validating the email format. It also provided an example of a simple email regex,
which I used as a reference while reviewing the remaining validation in the project.

Outcome:

Registration and login now reject malformed email addresses, incorrect data types,
missing values, and whitespace-only input. I also reviewed the article validation and added appropriate constraints for its fields.

---

Problem:

Running npm run build produced multiple Typescript errors. The main error stated
that TypeScript could not find a declaration file for Express, which then caused several
request and response parameters to be treated as implicit any types.

Fix:

I used ChatGPT to help interpret the compiler output. The errors were traced back to a
missing Express type depencency rather than separate problems in each affected file.
I installed @types/express as a development dependency and ran the build again.

Outcome:

npm run build completed successfully with no TypeScript errors. I also tested the compiled application
with npm start and confirmed that it connected to MySQL and
responded correctly to API requests.
