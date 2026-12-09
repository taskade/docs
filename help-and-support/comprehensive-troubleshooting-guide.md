---
description: >-
  The Taskade troubleshooting guide fixes login, 2FA, sync, slow loading, AI agent, automation, mobile, integration and network problems step by step.
---

# Troubleshooting Guide

The Taskade Troubleshooting Guide gives step-by-step fixes for login, sync, performance, AI agent, automation, mobile, integration and network problems.

Use this guide to correct frequent Taskade problems, from connection problems to errors in workflows.

{% hint style="success" %}
This guide gives step-by-step solutions for the most frequent Taskade problems. If you cannot find a solution here, write to our support team at support@taskade.com.
{% endhint %}

## Quick Diagnostic Tools

### System Status Check

**Before troubleshooting, check if the issue is system-wide:**

{% stepper %}
{% step %}
#### Check Taskade Status

Visit [Taskade status page](https://taskade.statuspage.io) to see if there are any known service issues.
{% endstep %}

{% step %}
#### Test Internet Connection

Ensure you have a stable internet connection by visiting other websites.
{% endstep %}

{% step %}
#### Clear Browser Cache

Clear your browser cache and cookies for Taskade.com.
{% endstep %}

{% step %}
#### Try Incognito/Private Mode

Test Taskade in an incognito or private browsing window.
{% endstep %}
{% endstepper %}

### Browser Compatibility

**Supported browsers:**

| Browser     | Recommended |
| ----------- | ----------- |
| **Chrome**  | Latest      |
| **Firefox** | Latest      |
| **Safari**  | Latest      |
| **Edge**    | Latest      |
| **Brave**   | Latest      |

If Taskade does not load or work correctly, update your browser to the latest version first.

## Login and Authentication Issues

### Cannot Log In

**Common login problems and solutions:**

#### Email/Password Issues

{% stepper %}
{% step %}
#### Verify Credentials

Double-check your email address and password for typos.
{% endstep %}

{% step %}
#### Reset Password

Click "Forgot Password" on the login page and check your email for reset instructions.
{% endstep %}

{% step %}
#### Check Email Verification

Make sure that you verified your email address. Click the link in your welcome email.
{% endstep %}

{% step %}
#### Clear Stored Data

Clear your browser's stored passwords and try logging in again.
{% endstep %}
{% endstepper %}

#### Two-Factor Authentication (2FA) Problems

* **Invalid Code**: Ensure your device's time is synchronized correctly
* **Lost Device**: Use backup codes provided during 2FA setup
* **App Issues**: Try generating a new code or reinstalling your authenticator app
* **Recovery**: Contact support if you've lost access to both your device and backup codes

#### Social Login Issues (Google/Apple)

* **Permission Denied**: Check that you're using the correct Google or Apple account
* **Account Linking**: Ensure your social account is properly linked to your Taskade account
* **Pop-up Blocked**: Allow pop-ups for Taskade.com in your browser settings
* **Third-party Cookies**: Enable third-party cookies for authentication to work properly

### Account Access Problems

**Resolving account-related issues:**

#### Account Locked or Suspended

1. **Check Email**: Look for suspension notification emails from Taskade
2. **Review Terms**: Ensure you haven't violated Taskade's Terms of Service
3. **Contact Support**: Submit a support ticket with your account details
4. **Provide Information**: Include any relevant context about recent account activity

#### Multiple Accounts

* **Account Consolidation**: Contact support to merge multiple accounts
* **Email Conflicts**: Use different email addresses for separate accounts
* **Workspace Access**: Ensure you're logging into the correct account for your workspace

## Sync and Data Issues

### Projects Not Syncing

**Resolve synchronization problems:**

#### Real-time Sync Issues

{% stepper %}
{% step %}
#### Check Connection

Verify you have a stable internet connection.
{% endstep %}

{% step %}
#### Refresh Browser

Hard refresh the page (Ctrl+F5 or Cmd+Shift+R).
{% endstep %}

{% step %}
#### Check Other Devices

Test if the issue occurs on other devices or browsers.
{% endstep %}

{% step %}
#### Wait and Retry

Sometimes sync delays resolve within a few minutes.
{% endstep %}
{% endstepper %}

#### Changes Not Syncing After a Connection Drop

Taskade has no offline editing mode. When the connection drops, Taskade holds your last edits in memory and syncs them when you reconnect.

* **Network Restoration**: Make sure your internet connection is fully restored
* **Keep the tab open**: Do not close or reload the page until your edits sync
* **Copy unsaved text**: If an edit does not sync, copy it before you reload, then paste it back
* **Version History**: Use project version history to recover lost changes

### Missing or Corrupted Data

**Recover lost or corrupted project data:**

#### Missing Projects or Tasks

1. **Check Trash/Archive**: Look in archived or deleted items
2. **Search Function**: Use the global search to locate missing content
3. **Version History**: Access project version history to recover deleted items
4. **Team Member Check**: Ask team members if they moved or deleted the content
5. **Backup Recovery**: Contact support for data recovery from backups

#### Formatting Issues

* **Copy-Paste Problems**: Avoid pasting complex formatting from other applications
* **Character Encoding**: Look for special characters that can cause display problems
* **File Corruption**: Re-upload corrupted files or attachments
* **Browser Rendering**: Try viewing the content in a different browser

## Performance Issues

### Slow Loading Times

**Optimize Taskade performance:**

#### Browser Optimization

{% stepper %}
{% step %}
#### Update Browser

Ensure you're using the latest version of your browser.
{% endstep %}

{% step %}
#### Clear Cache

Clear browser cache, cookies, and stored data for Taskade.
{% endstep %}

{% step %}
#### Disable Extensions

For a short time, turn off browser extensions that can interfere.
{% endstep %}

{% step %}
#### Check Resources

Close unnecessary tabs and applications to free up system resources.
{% endstep %}
{% endstepper %}

#### Network Optimization

* **Bandwidth Check**: Test your internet speed and connection quality
* **VPN Issues**: Try disabling VPN if you're using one
* **Firewall Settings**: Ensure Taskade isn't blocked by firewall or security software
* **DNS Issues**: Try switching to public DNS servers (8.8.8.8 or 1.1.1.1)

### High CPU or Memory Usage

**Reduce resource consumption:**

#### Browser Resource Management

* **Tab Management**: Close unnecessary Taskade tabs and projects
* **Extension Conflicts**: Identify and disable resource-heavy browser extensions
* **Memory Leaks**: Restart your browser periodically to clear memory leaks
* **Hardware Acceleration**: Enable or disable hardware acceleration in browser settings

#### Project Optimization

* **Large Projects**: Break down very large projects into smaller, manageable ones
* **Media Files**: Optimize or compress large images and attachments
* **Complex Automations**: Make complex automation workflows simpler, because they can use many resources
* **Real-time Features**: Temporarily disable real-time collaboration if not needed

## AI and Automation Issues

### AI Agents Not Responding

**Troubleshoot AI agent problems:**

#### Agent Configuration Issues

{% stepper %}
{% step %}
#### Check Agent Status

Verify the agent is active and properly configured.
{% endstep %}

{% step %}
#### Review Permissions

Ensure the agent has necessary permissions for the requested actions.
{% endstep %}

{% step %}
#### Test Simple Queries

Try basic questions to test if the agent is responsive at all.
{% endstep %}

{% step %}
#### Check Knowledge Base

Verify the agent's knowledge base is properly loaded and accessible.
{% endstep %}
{% endstepper %}

#### Response Quality Issues

* **Training Data**: Ensure the agent has sufficient and relevant training data
* **Prompt Clarity**: Use clear, specific prompts and questions
* **Context Limits**: Break down complex requests into smaller parts
* **Model Choice**: Try another AI model in the agent settings, or keep the default Auto

### Automation Failures

**Debug automation workflow problems:**

#### Trigger Issues

* **Trigger Conditions**: Verify trigger conditions are properly configured
* **Event Detection**: Check if the triggering events are actually occurring
* **Permission Problems**: Ensure automation has necessary permissions
* **Rate Limiting**: Check if automation is hitting API rate limits

#### Action Failures

* **Integration Status**: Verify all integrated services are connected and authorized
* **Data Mapping**: Check if data is properly mapped between automation steps
* **Run Logs**: Open the automation's **Runs** tab to see the data and the error for each step
* **Dependency Issues**: Ensure all required data and resources are available

## When Taskade Organizes Your Work but Does Not Do It

If Taskade only holds your lists, add AI agents and automations that do the work. You can also build an app with Taskade Genesis.

Taskade Genesis turns one prompt into a live, hosted app with its own data, AI agents and automations.

* **AI agents** answer questions and write drafts from the projects and files that you add as knowledge. Read [AI Agents Getting Started](../genesis-living-system-builder/ai-features/ai-agents-getting-started.md).
* **Automations** run the next steps for you when a trigger fires, for example a schedule or a new task. Read [Chapter 4: Automation](index/04_automation.md).

### Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **CRM with an AI agent:** [Build a CRM for my business that tracks every lead and deal, add an AI agent that tells me which deals need a follow-up, and email me that list every Monday morning.](https://www.taskade.com/create?prompt=Build+a+CRM+for+my+business+that+tracks+every+lead+and+deal%2C+add+an+AI+agent+that+tells+me+which+deals+need+a+follow-up%2C+and+email+me+that+list+every+Monday+morning.)
* **KPI dashboard with an AI agent:** [Build a KPI dashboard for my business with sales, costs, and active customers, add an AI agent that explains what changed this week, and email me a summary every Monday.](https://www.taskade.com/create?prompt=Build+a+KPI+dashboard+for+my+business+with+sales%2C+costs%2C+and+active+customers%2C+add+an+AI+agent+that+explains+what+changed+this+week%2C+and+email+me+a+summary+every+Monday.)
* **Overdue invoice automation:** [Build an automation that runs every morning at 8am. For each invoice more than 7 days past due, draft a reminder, a firmer one if it is over 30 days late, and ask me to approve it before it goes out.](https://www.taskade.com/create?prompt=Build+an+automation+that+runs+every+morning+at+8am.+For+each+invoice+more+than+7+days+past+due%2C+draft+a+reminder%2C+a+firmer+one+if+it+is+over+30+days+late%2C+and+ask+me+to+approve+it+before+it+goes+out.)

<figure><img src="https://www.taskade.com/newsletters/uploads/1/nl-1110-prompt-demo.gif" alt="Taskade Genesis turns a one-sentence prompt into a live CRM app with leads, deals and follow-up dates."><figcaption><p>Taskade Genesis turns the prompt "Build a CRM for my business with leads, deals and follow-up dates." into a live CRM app (sample data).</p></figcaption></figure>

### Clone a ready app

Clone an App Kit from the [Taskade App Factory](https://www.taskade.com/apps), then ask Taskade EVE to change it:

* [Neon CRM Dashboard](https://www.taskade.com/apps/all/neon-crm-dashboard-nsrm12wns3e1cgni)
* [Sales Pipeline Dashboard](https://www.taskade.com/apps/all/sales-pipeline-dashboard-j1n0746e1z0olf6r)
* [Overdue Invoice Chaser](https://www.taskade.com/apps/all/overdue-invoice-chaser-x5fx6vls0v5484g7)

## Mobile App Issues

### Mobile App Problems

**Resolve mobile-specific issues:**

#### App Performance

{% stepper %}
{% step %}
#### Update App

Ensure you're using the latest version of the Taskade mobile app.
{% endstep %}

{% step %}
#### Restart App

Force close and restart the Taskade app.
{% endstep %}

{% step %}
#### Restart Device

Restart your mobile device to clear memory and refresh connections.
{% endstep %}

{% step %}
#### Reinstall App

Uninstall and reinstall the app if problems persist.
{% endstep %}
{% endstepper %}

#### Sync Issues on Mobile

* **Background Sync**: Enable background app refresh for Taskade
* **Data Connection**: Ensure you have a stable cellular or Wi-Fi connection
* **Storage Space**: Free up device storage space if running low
* **Battery Optimization**: Disable battery optimization for Taskade to prevent sync interruption

### Mobile-Specific Features

**Troubleshoot mobile feature problems:**

#### Widget Issues

* **Widget Setup**: Remove and re-add widgets if they're not displaying correctly
* **Permissions**: Grant necessary permissions for widgets to function
* **iOS Shortcuts**: Recreate Siri shortcuts if they stop working
* **Android Widgets**: Clear widget cache and data if experiencing issues

#### Notification Problems

* **Permission Settings**: Check notification permissions for Taskade
* **Do Not Disturb**: Verify Do Not Disturb settings aren't blocking notifications
* **Battery Optimization**: Disable battery optimization for consistent notifications
* **Notification Categories**: Check individual notification category settings

## Integration Issues

### Third-Party Service Integration

**Resolve integration problems:**

#### Connection Issues

{% stepper %}
{% step %}
#### Re-authorize Service

Disconnect and reconnect the third-party service integration.
{% endstep %}

{% step %}
#### Check Service Status

Verify the third-party service is operational and accessible.
{% endstep %}

{% step %}
#### Update Permissions

Ensure Taskade has necessary permissions for the integrated service.
{% endstep %}

{% step %}
#### Test Credentials

Verify your credentials for the third-party service are still valid.
{% endstep %}
{% endstepper %}

#### Data Transfer Issues

* **API Limits**: Check if you've exceeded API rate limits for the integrated service — see the [REST API guide](../apis-living-system-development/comprehensive-api-guide/README.md) for rate limits and error handling
* **Data Format**: Ensure data formats are compatible between services
* **Field Mapping**: Verify field mapping is correctly configured
* **Sync Frequency**: Adjust sync frequency if experiencing timeout issues

### Calendar Integration Problems

**Fix calendar sync issues:**

#### Google Calendar

* **Permission Scope**: Ensure Taskade has calendar read/write permissions
* **Calendar Selection**: Verify you're syncing with the correct calendar
* **Two-way Sync**: Check if changes in both directions are syncing properly (two-way sync needs a paid workspace)
* **Time Zone**: Ensure time zone settings match between Taskade and Google Calendar

#### Outlook Integration

* **Account Type**: Verify you're using the correct Microsoft account type
* **Exchange Settings**: Check Exchange server settings if using corporate Outlook
* **Sync Conflicts**: Correct calendar sync conflicts when they occur
* **Recurring Events**: Test that recurring events sync properly

## Workspace and Collaboration Issues

### Team Collaboration Problems

**Resolve multi-user issues:**

#### Permission Issues

{% stepper %}
{% step %}
#### Check User Roles

Verify team members have appropriate roles and permissions.
{% endstep %}

{% step %}
#### Review Workspace Settings

Check workspace-level permissions and access controls.
{% endstep %}

{% step %}
#### Test Individual Access

Test each user's access to specific projects and features.
{% endstep %}

{% step %}
#### Update Permissions

Adjust permissions as needed and notify affected users.
{% endstep %}
{% endstepper %}

#### Real-time Collaboration Issues

* **Conflict Resolution**: Manually resolve editing conflicts between team members
* **Version Control**: Use version history to track and resolve conflicting changes
* **Communication**: Ensure team members communicate about simultaneous editing
* **Browser Compatibility**: Verify all team members are using supported browsers

### Sharing and Access Problems

**Fix sharing and access issues:**

#### Link Sharing

* **Link Generation**: Regenerate sharing links if they're not working
* **Permission Levels**: Verify sharing links have appropriate permission levels
* **Expiration Dates**: Check if sharing links have expired
* **Domain Restrictions**: Ensure domain restrictions aren't blocking access

#### Guest Access

* **Email Verification**: Ensure guests verify their email addresses
* **Account Creation**: Help guests create accounts if required
* **Browser Support**: Verify guests are using supported browsers
* **Firewall Issues**: Check if corporate firewalls are blocking guest access

## Advanced Troubleshooting

### Network and Connectivity

**Diagnose network-related issues:**

#### Corporate Network Issues

* **Firewall Configuration**: Work with IT to whitelist Taskade domains and ports
* **Proxy Settings**: Configure proxy settings if required by your organization
* **SSL Certificate**: Ensure SSL certificates are properly configured
* **Content Filtering**: Check if content filters are blocking Taskade features

#### DNS and Routing Issues

* **DNS Resolution**: Test DNS resolution for Taskade domains
* **Traceroute**: Use traceroute to identify network routing issues
* **CDN Problems**: Try accessing Taskade from different geographic locations
* **ISP Issues**: Contact your ISP if experiencing persistent connectivity problems

### Browser Developer Tools

**Use browser tools for advanced debugging:**

#### Console Errors

{% stepper %}
{% step %}
#### Open Developer Tools

Press F12 or right-click and select "Inspect Element".
{% endstep %}

{% step %}
#### Check Console Tab

Look for error messages in the Console tab.
{% endstep %}

{% step %}
#### Note Error Details

Copy error messages and share with support if needed.
{% endstep %}

{% step %}
#### Clear Errors

Refresh the page and see if errors persist.
{% endstep %}
{% endstepper %}

#### Network Tab Analysis

* **Failed Requests**: Identify failed network requests and their status codes
* **Load Times**: Analyze resource loading times to identify bottlenecks
* **CORS Errors**: Check for Cross-Origin Resource Sharing issues
* **API Responses**: Examine API response data for debugging

### Taskade Blocked by Your Network

**Symptoms:** Taskade.com won't load on one network but works on another — for example, it loads on cellular data but not on office or home Wi-Fi, or colleagues can reach it while you can't.

**Root cause:** Some internet service providers or network security tools mistakenly block Taskade domains. This is uncommon but happens with certain network or content-filtering configurations.

{% stepper %}
{% step %}
#### Test on a different network

Switch to mobile data, a hotspot, or another Wi-Fi network. If Taskade loads, the original network is blocking it.
{% endstep %}

{% step %}
#### Ask your ISP or IT to allowlist Taskade

This is the most reliable long-term fix. Request that `*.taskade.com` (all subdomains) be added to their allowlist.
{% endstep %}

{% step %}
#### Use an encrypted DNS resolver as an interim workaround

Install CloudFlare's free app from [1.1.1.1](https://1.1.1.1/), follow the setup for your operating system, then reopen Taskade and retest.
{% endstep %}
{% endstepper %}

{% hint style="info" %}
A general-purpose VPN can also bypass the block, but coordinating an allowlist with your ISP or IT department is the cleanest fix.
{% endhint %}

### Video or Audio Not Working in Calls

Taskade has no built-in video or audio calls now. Taskade removed them on January 19, 2026, so a camera or microphone problem in a Taskade call no longer applies. Use these steps to keep your meetings next to your work:

{% stepper %}
{% step %}
#### Start the call in your video call app

Start the meeting in the video call app of your team. You set camera and microphone access in that app and in your browser or system settings, not in Taskade.
{% endstep %}

{% step %}
#### Share the meeting link in the project

Paste the meeting link into a task or a comment in the project. Your team then finds the link next to the work that the meeting is about.
{% endstep %}

{% step %}
#### Write the notes and the action items in Taskade

After the call, write the notes in the project. Make each action item a task, assign it, and give it a due date. You can also add the project to an AI agent as knowledge.
{% endstep %}

{% step %}
#### Replace an old call link

A call link that Taskade made before January 19, 2026 does not start a call now. Start a new meeting in your video call app and share its link.
{% endstep %}
{% endstepper %}

To talk with your team inside Taskade, add comments to tasks and mention people with @. See [Collaboration](../genesis-living-system-builder/workspaces/collaboration.md) for the collaboration features of Taskade.

These login scenarios go beyond standard email, password, and 2FA issues.

#### Login Redirects or Loops

If the login page keeps reloading or bounces you back after signing in:

* Clear all cookies for taskade.com, then retry.
* Confirm you're on the official `taskade.com` URL.
* Ensure JavaScript and cookies are enabled, and temporarily disable privacy or security extensions.

#### SSO / SAML

For organizations using Single Sign-On (available on the Business, Max, and Enterprise plans):

* **Domain login flow**: Enter your work email, continue, complete your company's normal sign-in, and you'll be redirected back to Taskade.
* **Not provisioned**: If access is denied, your identity provider possibly does not have you in Taskade yet. Contact your IT administrator.
* **Provider downtime or conditional access**: SSO failures often originate with the identity provider; your admin can confirm configuration and status.

See [Account Management](../account-management/README.md) for SSO/SAML setup details.

### What Works Offline

Taskade is cloud-based and needs a live connection to open your workspaces, apps, and projects. There is no offline editing mode. If your connection drops, Taskade holds the changes from the moments before the drop in memory and tries to sync them when you reconnect.

{% hint style="info" %}
If you see "Looks like an error occurred processing your request, please try again later", check your connection and click **Retry**. If that does not help, restart the app and flush your DNS cache.
{% endhint %}

### If You Suspect Your Account Is Compromised

Unlike a locked or suspended account, this is about regaining control if you see unexpected changes or sign-ins.

{% stepper %}
{% step %}
#### Change your password immediately

Use the password reset flow to set a new, unique password.
{% endstep %}

{% step %}
#### Enable two-factor authentication

Add 2FA for an extra layer of protection, and store the backup codes somewhere safe.
{% endstep %}

{% step %}
#### Review recent activity

Check for unfamiliar changes or sign-ins, and revert anything unexpected.
{% endstep %}

{% step %}
#### Secure reused credentials and contact support

Update any other accounts that shared the same password, then report the activity to support@taskade.com.
{% endstep %}
{% endstepper %}


## Getting Help

### Self-Service Resources

**Additional help resources:**

* **📚 Help Center**: Articles at [taskade.com/learn](https://www.taskade.com/learn)
* **🎥 Video Tutorials**: Step-by-step video guides for common tasks
* **💬 Community Forum**: Connect with other users and share solutions
* **📖 Documentation**: Complete feature documentation and guides

### Contact Support

**When to contact our support team:**

#### Before Contacting Support

1. **Try Basic Troubleshooting**: Follow the relevant steps in this guide
2. **Gather Information**: Note error messages, browser version, and steps to reproduce
3. **Check Status Page**: Verify there are no known service issues
4. **Document the Issue**: Take screenshots or screen recordings if helpful

#### Support Channels

* **📧 Email Support**: [support@taskade.com](mailto:support@taskade.com)
* **💬 Live Chat**: Available in-app during business hours
* **📞 Phone Support**: Available for Enterprise customers
* **🎫 Ticket System**: Submit detailed support requests through the help center

#### Information to Include

* **Account Details**: Your email address and workspace name
* **Browser/Device**: Browser version, operating system, and device type
* **Error Messages**: Exact error messages and when they occur
* **Steps to Reproduce**: Detailed steps that lead to the issue
* **Screenshots**: Visual documentation of the problem

{% hint style="info" %}
**Response Times**: We typically respond to support requests within 24 hours on business days. Enterprise customers receive priority support with faster response times.
{% endhint %}

## Preventive Measures

### Best Practices

**Prevent common issues:**

#### Regular Maintenance

* **Browser Updates**: Keep your browser updated to the latest version
* **Cache Clearing**: Regularly clear browser cache and cookies
* **Extension Management**: Periodically review and update browser extensions
* **Account Security**: Use strong passwords and enable two-factor authentication

#### Data Management

* **Regular Backups**: Export important projects regularly as backups
* **Version Control**: Use version history features to track important changes
* **Access Review**: Regularly review team member access and permissions
* **Integration Monitoring**: Periodically test and maintain third-party integrations

### Performance Optimization

**Maintain optimal performance:**

* **Project Organization**: Keep projects organized and avoid overly complex structures
* **Media Management**: Optimize file sizes and remove unnecessary attachments
* **Automation Efficiency**: Design efficient automation workflows to reduce resource usage
* **Team Training**: Ensure team members follow best practices for collaboration

## Frequently asked questions

### How do I fix a Taskade Genesis app that stopped working?

If a Taskade Genesis build stops on a temporary error, click **Try again**. If the preview shows an app error, click **Fix with AI**, and Taskade EVE tries a repair. To go back, open **Version history** and click **Restore Version** on a version that works ([Debugging Genesis Apps](../genesis-living-system-builder/genesis/debugging-genesis-apps.md)).

### Why did my AI agent stop with a credits message?

An AI request stops when the workspace has too few AI credits, and Taskade shows a message. On a paid plan, buy a credit pack, upgrade, or turn on Auto Top-Up ([Credits & Billing](../account-management/credits-and-billing.md)). On Free, Taskade asks you to upgrade.

## Related Pages

* [Stability Issues](https://help.taskade.com/en/articles/8958636-stability-issues) in the Taskade help center.
* [Troubleshooting Your App](https://help.taskade.com/en/articles/11972868-troubleshooting-your-app) in the Taskade help center, for Taskade Genesis apps.
* [Build an app with Taskade Genesis](https://www.taskade.com/create) on taskade.com.

---

_Step-by-step guides on taskade.com/learn: [Performance & Connectivity Guide](https://www.taskade.com/learn/account/stability-issues), [Offline Mode & Sync Behavior](https://www.taskade.com/learn/account/offline), [Access Taskade From Any Network](https://www.taskade.com/learn/account/isp-blocked)._
