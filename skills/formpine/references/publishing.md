# Draft to link

1. Confirm the user wants a hosted draft and explain the account slot. Use create_form once. Record id, workspace and revision.
2. Call get_form. Confirm Draft state and display title, questions, answer options, required flags and revision. Label the workspace URL private.
3. Ask the user to approve publishing that exact revision to anyone with the link. OAuth permission alone is insufficient. Check capabilities for forms:read and forms:publish.
4. Pass the exact returned title and revision 1. If changed, stop and show the current version. Only an unchanged first revision created by the assistant can be published here.
5. After success give the returned visitor URL. If the response was lost, call get_form first. Never treat a draft URL as a visitor URL. Do not post, message or submit test answers unless requested.
