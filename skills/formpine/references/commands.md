# FormPine commands

Examples below run from the installed skill directory. Substitute the actual ID returned by the API. Pass publication JSON on stdin with a safe process API. Never interpolate customer text into shell code.

```sh
node scripts/formpine.mjs examples
node scripts/formpine.mjs validate --file examples/event-registration.json
node scripts/formpine.mjs create_form --file reviewed-form.json
node scripts/formpine.mjs list_forms
node scripts/formpine.mjs list_page --offset 50
node scripts/formpine.mjs get_form --id FORM_UUID
node scripts/formpine.mjs get_form_stats --id FORM_UUID --days 7
```

Only after approval, run publish_form with JSON such as `{"id":"FORM_UUID","revision":1,"confirmedTitle":"工作坊报名"}`. Use the exact approved title. List pages are ordered by most recent changes, up to 50 per page. Stop at a short page. Creation returns the workspace link and ID. get_form returns state, fields and revision. A published form also has a visitor URL.
