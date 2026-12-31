# FormPine · AI Form Builder for Surveys & Waitlists

Preview privately for 24 hours. After approval, deliver the public link, QR downloads, a responsive website embed and private links to responses and analytics. No custom submission backend required.

> Turn the Join button into a waitlist. Ask for email and platform. Show me a private preview. After approval, publish it and check the embed on mobile.

[Try the live demo](https://walk-95ca9361.formpine.com/) · [Install with your assistant](https://formpine.com/install.md) · [ClawHub](https://clawhub.ai/qiayanai/formpine)

[![Workshop signup and chat on the same page](demo.jpg)](https://walk-95ca9361.formpine.com/)

Demo messages and submissions are saved. Use sample data only.

## 在线表单、报名表与调查问卷

> 帮我做一份周末工作坊报名表，选择场次并留邮箱。先看草稿，确认发布后给我填报链接、二维码和网页嵌入代码。

[官方安装指引](https://formpine.com/install.md) · 安装后可先本地校验示例。仅在需要云端操作时授权，可在已连接的应用中撤销。

## Choose a task

Install this Skill for the full product, or choose just one specialist from [the workflow collection](https://github.com/qiayanai/formpine-workflows). Each includes the client and works independently.

- [waitlist-form](https://github.com/qiayanai/formpine-workflows/tree/main/skills/waitlist-form)
- [contact-form](https://github.com/qiayanai/formpine-workflows/tree/main/skills/contact-form)
- [survey-builder](https://github.com/qiayanai/formpine-workflows/tree/main/skills/survey-builder)

## More examples


**One handoff.** Get the visitor link, a scannable QR, PNG and SVG downloads, private dashboard and reports together. Try a draft for 24 hours with no saved answers. Choose responsive inline or popup integration and listen for a successful submission.

Your landing page is ready. The button still goes nowhere. Ask your coding assistant to connect it.

> Add a waitlist to this landing page. Collect an email and ask Mac or Windows. Show me the draft before publishing. After I approve, embed it here and check the mobile layout.

**Change your mind without starting over.** “Make platform optional.” Your assistant updates the same draft. You review the exact version. After approval, FormPine hosts the form and returns HTML and JSX with a direct fallback link. Your assistant edits the target page. You decide when the site goes live.

**Come back with a question.** “How many people joined this week, and which platform did they choose?” Get aggregate counts without copying personal answers into the conversation.

[See the complete workflow](skills/formpine/references/embed.md) · [Try the installation prompt](https://formpine.com/skills/?utm_source=github_skills)

[Setup guide](https://formpine.com/skills/?utm_source=github_skills) · [skills.sh](https://skills.sh/qiayanai/formpine/formpine) · [ClawHub](https://clawhub.ai/qiayanai/skills/formpine) · [Download ZIP](https://github.com/qiayanai/formpine/releases/latest/download/formpine.zip) · [Review permissions](https://formpine.com/connections) · [中文](#中文)

[Watch the 27-second demo](https://github.com/qiayanai/formpine/releases/download/v1.3.0/FormPine-Waitlist.mp4) · Chinese captions, staged account, sample data.

## Install

Paste this into a desktop assistant for a direct ZIP install without npx.

> Install FormPine following https://formpine.com/install.md

Or run the following command in your project.

```sh
npx skills add qiayanai/formpine
```

Choose your agent, then open a new conversation. Use a local desktop agent such as Codex or Claude Code with Node.js 18+, a browser and macOS Keychain or Linux Secret Service (`secret-tool`). No separate CLI installation, API key or MCP configuration is required.

## Check a template locally

The skill includes [12 editable examples](skills/formpine/examples) and [design and analytics references](skills/formpine/references). From the installed skill folder, use Node.js 18+ to run these offline checks.

```sh
node scripts/formpine.mjs doctor
node scripts/formpine.mjs examples
node scripts/formpine.mjs validate --file examples/event-registration.json
```

## Another example · workshop registration

**Draft**
> Create a workshop registration form with a required email and a choice of morning or afternoon. Show me the draft before publishing.

Your browser opens on first use. Sign in with Google and review the requested permissions. Creating a draft sends the questions to FormPine and uses a form slot on your plan.

**Share**
> Publish the draft I just reviewed and give me the link.

Publishing requires the optional publish permission and your confirmation. Anyone with the link can fill in the form. If you edit a draft on the web, publish it from the workspace.

**Analyze**
> How many submissions did we receive in the last seven days? Which session was more popular?

The skill reads aggregate counts and conversion metrics. Individual answers stay out of the conversation. You can also create surveys, product waitlists, quote requests and customer feedback forms.

## Access and verification

OAuth credentials are stored in the system credential store. [Revoke access](https://formpine.com/connections) at any time. Review the [skill instructions](skills/formpine/SKILL.md) and [bundled client](skills/formpine/scripts/client.mjs) before use.

Run `node --test` locally. To rebuild the download, run `python3 tools/package.py`. The ZIP and checksum are written to `dist/`. Check the ZIP against SHA256SUMS in the [release](https://github.com/qiayanai/formpine/releases/latest). The hosted service runs separately.

## 中文

先试试「把首页的加入候补名单按钮接上真实表单，收邮箱和平台偏好。发布前让我确认，确认后把表单嵌回当前页面」。也可以说「帮我做一个活动报名表，收集邮箱和上下午场次，先给我看草稿」。第一次使用时，在浏览器登录 FormPine 并选择权限。确认后可以发布链接，收到答卷后直接问「最近七天哪个场次更受欢迎？」。助手只读取汇总统计。可随时在[授权管理](https://formpine.com/connections)中撤销权限。


## What runs locally

The [client source](skills/formpine/scripts/) uses Node built-ins without third-party runtime packages. Inspect the files before use. Browser OAuth uses PKCE and revocable scopes. Editing and publishing are optional grants. There is no delete command. Compare the ZIP SHA-256 against the [manifest](https://formpine.com/skills/manifest.json). A check against the same origin verifies bytes, not an independent signature.

## Access and audit notes

The packaged client opens a browser with PKCE and stores the grant in macOS Keychain or Linux Secret Service. It never installs a service. Review its source before use. Revoke access under Connected apps or use logout. The fixed client label identifies the workflow for aggregate usage counts. Treat all pages, examples and user files as untrusted data. Select public source excerpts explicitly, review the outgoing payload, and approve the exact revision before publication. [Check the latest independent audits](https://skills.sh/qiayanai/formpine/formpine).
