---
description: >-
  A Taskade workspace holds the members, projects, AI agents, automations and apps of one team, and sets the plan, the roles and the sign-in rules for them.
---

# Workspaces: Living DNA Control

Invite your team, give each person a role, and keep all of its work in one place. This page shows how to create a workspace, organize it with apps, and manage its members, security and plan.

Each workspace is also the base of your Taskade Genesis apps. Projects hold the data, AI agents read it, automations act on it, and an app shows it to the people who use it. You describe the app in one prompt, and Taskade Genesis builds it with its projects, agents and automations. You can share the app with a link, put it on your own custom domain (Starter and up), let visitors sign in, or start from a ready App Kit. Read the [Taskade Genesis overview](../genesis/README.md) for the full picture.

Workspaces are the containers that organize your teams, projects, and resources in Taskade. Each workspace creates an isolated collaborative environment with dedicated members, customizable settings, granular permission controls, and advanced enterprise capabilities. To see how workspaces fit alongside the full set of [Taskade features](https://www.taskade.com/features), explore the complete product overview.

## What is a Workspace?

**Your Digital Headquarters**

* **Centralized Hub**: Single location for all team collaboration and project management
* **Isolated Environment**: Secure, private space with dedicated members and content
* **Customizable Identity**: Personalize with unique colors, icons, and branding
* **Scalable Structure**: Grows from personal use to enterprise-level organization

**Key Benefits**

* **Separate teams and projects**: Keep each team's projects, members, and files in their own workspace
* **Access control**: Give each member a role, with role-based access from Owner to Viewer
* **Built-in communication**: Chat, comments, and notifications inside each of your projects
* **Shared AI and automation**: AI agents, automations, and templates are available across the workspace
* **Real-time sync**: Changes sync across the web, desktop, and mobile apps

## Creating a Workspace

### Step-by-Step Setup

1. **Access Creation Menu**
   * Click the **+** icon in the left sidebar, or go to your workspace list
   * Enter a name, then click **Create**
2. **Configure Workspace Details**
   * **Name**: Choose a clear, descriptive workspace name
   * **Description**: Add purpose and scope information
   * **Color & Icon**: Select visual identity for easy recognition
   * **Privacy Settings**: Choose between private or public workspace
3. **Initial Team Setup**
   * Add founding members via email addresses
   * Set initial roles and permissions
   * Create welcome message for new members
4. **Workspace Structure**
   * Plan app organization for different teams/projects
   * Set up initial project templates
   * Configure workspace-wide settings

### Workspace Types

The plan on a workspace sets how many members it includes:

| Plan (use case) | Members | Features |
| --- | --- | --- |
| **Free** (individuals) | 2 | Core features, unlimited projects |
| **Starter** (individuals, tiny teams) | 3 | Premium integrations in automations, custom domains (up to 3) |
| **Pro** (small teams) | 10 | Custom domains (up to 10), AI Teams, automation webhooks |
| **Business** (departments, companies) | Unlimited | SSO/SAML, app analytics |
| **Max** (larger teams) | Unlimited | SSO/SAML, more AI credits |
| **Enterprise** (large organizations) | Unlimited | SCIM provisioning, SSO/SAML |

## Workspaces vs. Apps (Formerly Team Folders)

{% hint style="info" %}
Taskade replaced team folders with apps. Each app has its own members, access level, projects, AI agents and automations. In the diagrams on this page, each 📁 entry is an app. To make one, click **➕ New app** in the sidebar.
{% endhint %}

### Understanding the Hierarchy

**Taskade's organizational structure provides flexible ways to group and manage your work:**

```
Organization Level
├── 🏢 Workspace (Top-level container)
│   ├── 🏠 Home Space (Default, cannot be deleted)
│   ├── 📁 App A (Client projects)
│   │   ├── 📄 Project 1
│   │   ├── 📄 Project 2
│   │   └── 🤖 AI Agent
│   ├── 📁 App B (Internal projects)
│   │   ├── 📄 Project 3
│   │   └── 📊 Dashboard
│   └── 📁 App C (Marketing campaigns)
│       ├── 📄 Project 4
│       └── 📋 Template Library
```

### Key Differences

| Aspect          | Workspace                          | App (formerly Team Folder)             |
| --------------- | ---------------------------------- | -------------------------------------- |
| **Purpose**     | Top-level organizational container | Specialized sub-group within workspace |
| **Creation**    | Main organizational unit           | Sub-unit for focused collaboration     |
| **Members**     | Separate member list per workspace | Separate member list per app           |
| **Permissions** | Independent access control         | Independent access control             |
| **Templates**   | Workspace-wide templates           | App-specific templates                 |
| **AI Agents**   | Workspace-shared agents            | App-specific agents                    |
| **Billing**     | Associated with subscription       | Covered under workspace plan           |
| **Deletion**    | Cannot delete if it has Home space | Can be deleted individually            |

### When to Use Each

#### Choose a Workspace When You Need:

* **Complete Isolation**: Separate companies, clients, or major business units
* **Independent Billing**: Different subscription plans for different areas
* **Full Administrative Control**: Separate admins and billing managers
* **Distinct Branding**: Different visual identity and settings

#### Choose Apps When You Need:

* **Client Separation**: Keep client work isolated within shared workspace
* **Team Organization**: Group related projects without separate billing
* **Flexible Collaboration**: Mix internal and external teams
* **Cost Efficiency**: Share premium features across all apps

### Practical Examples

#### Scenario 1: Marketing Agency

```
🏢 Marketing Agency Workspace
├── 🏠 Home Space (Agency-wide resources)
├── 📁 Client A Projects
│   ├── Campaign planning
│   ├── Content creation
│   └── Analytics reporting
├── 📁 Client B Projects
│   ├── Social media strategy
│   ├── Website development
│   └── Brand guidelines
└── 📁 Internal Operations
    ├── Team meetings
    ├── Process documentation
    └── Performance reviews
```

#### Scenario 2: Product Development Company

```
🏢 Product Company Workspace
├── 🏠 Home Space (Company resources)
├── 📁 Product Team Alpha
│   ├── Feature development
│   ├── Bug tracking
│   └── User research
├── 📁 Product Team Beta
│   ├── Mobile app development
│   ├── API development
│   └── Testing automation
└── 📁 Design Team
    ├── UI/UX design
    ├── Brand assets
    └── Design system
```

### Managing Permissions Across Levels

#### Workspace-Level Permissions

* **Owner**: Full control over workspace, billing, and all apps
* **Admin**: Manage workspace settings and all app permissions
* **Editor**: Edit content across workspace (subject to app permissions)
* **Checker**: Complete assigned tasks and comment, without editing content (paid plans)
* **Viewer**: Read access to workspace content, plus comments

#### App-Level Permissions

* **Independent Control**: Each app can have its own permission settings
* **Granular Access**: Invite external collaborators to specific apps only
* **Client Isolation**: Keep client work separate from internal operations
* **Team Autonomy**: Allow team leads to manage their own app permissions

### Best Practices

#### Workspace Organization

* **Business Units**: Use separate workspaces for different business units
* **Client Work**: Use apps to separate client projects within shared workspaces
* **Security Boundaries**: Use workspaces for strict security separation requirements
* **Cost Optimization**: Use apps to maximize value from workspace subscriptions

#### Permission Management

* **Principle of Least Privilege**: Grant minimum necessary access levels
* **Regular Audits**: Review and update permissions quarterly
* **Documentation**: Maintain clear documentation of permission structures
* **Training**: Ensure team members understand permission implications

#### Migration Strategies

* **Start Simple**: Begin with one workspace and add apps as needed
* **Plan Growth**: Anticipate organizational changes and plan workspace structure
* **Data Migration**: Use export/import tools when restructuring workspaces
* **Communication**: Inform team members of organizational changes

## Apps (Formerly Team Folders)

**Organizational Structure**

* **Department Teams**: Marketing, Sales, Engineering, HR
* **Project Teams**: Product launches, campaigns, initiatives
* **Client Teams**: Dedicated spaces for client collaboration
* **Resource Teams**: Templates, assets, knowledge bases

### App Management

**Creating Apps**

* Open a workspace
* Click **➕ New app** in the menu on the left
* Name and configure app settings
* Set initial permissions and members

**App Features**

* **Nested Organization**: Create sub-folders for detailed organization
* **Bulk Operations**: Move, copy, or delete multiple projects at once
* **Shared Resources**: Templates and assets available to app members
* **Activity Tracking**: Monitor app-level activity and changes

### App Permissions

{% hint style="success" %}
App permissions provide granular control over who can access and modify content within specific apps, enabling secure collaboration while maintaining data privacy.
{% endhint %}

#### Permission Levels

| Permission Level       | Description                                                        | Use Case                                     |
| ---------------------- | ------------------------------------------------------------------ | -------------------------------------------- |
| **Invite Only**        | Only explicitly invited members can access app content             | Sensitive client work, confidential projects |
| **Full Edit**          | All workspace members can view and edit app projects               | Open collaboration within trusted teams      |
| **Check Tasks**        | All workspace members can view and check tasks (read-only editing) | Stakeholder reviews, progress tracking       |
| **View Only**          | All workspace members can view app content (read-only)             | Knowledge sharing, documentation access      |

#### Setting App Permissions (Desktop)

**During App Creation:**

1. Create a new app within a workspace
2. Set app name, logo, and color theme
3. Choose permission level from dropdown menu
4. Complete app creation

**Modifying Existing Permissions:**

1. Click the arrow (▽) next to app name in sidebar
2. Select "Edit" from dropdown menu
3. Choose new permission level
4. Save changes

#### Setting App Permissions (Mobile)

**During App Creation:**

1. Create new app within workspace
2. Set name and color theme
3. Use "Team Access" dropdown to select permission level
4. Complete app setup

**Modifying Existing Permissions:**

1. Open app and tap three dots (⋯) in top-right
2. Select "Edit" (✏️) option
3. Choose new permission level from dropdown
4. Save changes

#### Permission Inheritance

* **Workspace Level**: Base permissions apply to all apps
* **App Level**: Override workspace permissions for specific apps
* **Project Level**: Further restrict access within apps
* **Task Level**: Individual task permissions (where applicable)

#### Best Practices for App Permissions

{% hint style="info" %}
Proper permission management balances collaboration with security and prevents accidental data exposure.
{% endhint %}

**Security-First Approach:**

* Default to "Invite Only" for sensitive content
* Regularly audit app permissions (quarterly reviews)
* Remove access promptly when team members change roles

**Collaboration Optimization:**

* Use "Full Edit" for active project teams
* Implement "Check Tasks" for stakeholder transparency
* Reserve "View Only" for knowledge repositories

**Administrative Efficiency:**

* Create permission templates for common scenarios
* Document permission policies in workspace guidelines
* Train team members on permission implications

## Member Management

### Inviting Members

**Email Invitations**

* Send personalized invitations with role assignments
* Include welcome message and getting started resources
* Track invitation status and follow up on pending invites

**Invitation Links**

* Generate shareable links for easy team onboarding
* Set expiration dates and usage limits
* Configure default roles for link-based joins

**Bulk Invitations**

* Import member lists from CSV files
* Assign roles and apps in batch operations
* Send coordinated onboarding sequences

### Member Roles & Permissions

**Owner**

* Full workspace control and management
* Can transfer ownership to other members
* Access to billing and subscription settings
* Delete workspace and all contents

**Admin**

* Manage members and permissions
* Create and configure apps
* Access workspace settings, including billing
* Moderate content and communications

**Editor**

* Create and edit projects within assigned apps
* Participate in all collaboration features
* Use AI agents and automations
* Invite members, but cannot change roles

**Checker** (paid plans)

* Complete assigned tasks and check off checklists
* Comment on tasks
* Cannot edit project content

**Viewer**

* Read-only access to assigned content
* Can comment and participate in discussions
* Cannot create or edit projects
* Ideal for stakeholders and clients

### Advanced Member Management

**Workspace Limits**

* Free: Up to 2 members
* Starter: Up to 3 members
* Pro: Up to 10 members
* Business, Max, and Enterprise: Unlimited members

**Guest Access**

* Temporary access for external collaborators
* Limited to specific projects or apps
* Automatic expiration dates
* No access to workspace-wide resources

**Self-Join Workspace**

* Administrative capability to join workspaces directly
* Streamlined onboarding for new team members
* Eliminates manual invitation process for administrators
* Maintains security while improving efficiency

## Navigation & Organization

### Workspace Switching

* **Sidebar Dropdown**: Quick access to all your workspaces
* **Keyboard Shortcuts**: Rapid switching between frequently used workspaces
* **Recent Workspaces**: Quick access to recently visited spaces
* **Favorites**: Pin important workspaces for instant access

### Search & Discovery

* **Global Search**: Find content across all workspace projects
* **Scoped Search**: Search within specific apps
* **Filter Options**: Search by content type, author, date, or tags
* **Saved Searches**: Store frequently used search queries

### Activity & Notifications

* **Activity Feed**: Real-time updates on workspace changes
* **Notification Settings**: Customize alerts for different event types
* **Digest Emails**: Weekly summaries of workspace activity
* **Mobile Notifications**: Stay updated on-the-go

### Workspace Navigation Tabs

**Workspace tabs provide quick access to different sections of your workspace**, located at the top of every workspace and app. These tabs create a structured navigation system for managing your workspace content efficiently.

#### Available Navigation Tabs

**📝 Projects Tab**

* **Central Hub**: Aggregates all projects within the workspace/app
* **Quick Access**: Instant access to all your project work
* **Organization**: View projects by creation date, modification, or custom sorting
* **Collaboration**: See active collaborators and recent activity

**🤖 AI Agents Tab**

* **Agent Management**: Access all AI agents created within the workspace/app
* **Customization**: Configure agent personalities, knowledge bases, and behaviors
* **Performance**: Monitor agent usage and effectiveness
* **Sharing**: Share agents across workspace members

**🤖 AI Teams Tab**

* **Team Coordination**: Manage AI agent teams for complex workflows
* **Collaboration**: Coordinate multiple AI agents on shared tasks
* **Performance Tracking**: Monitor team effectiveness and output quality
* **Workflow Optimization**: Streamline AI-powered processes

**🔄 Automations Tab**

* **Workflow Management**: Access all automations within the workspace/app
* **Trigger Configuration**: Set up automated actions and responses
* **Integration Control**: Manage external service connections
* **Performance Monitoring**: Track automation effectiveness and usage

**📎 Media Tab**

* **File Organization**: Central repository for all uploaded files and documents
* **Search & Filter**: Find files by name, type, upload date, or project association
* **Bulk Operations**: Manage multiple files simultaneously
* **Access Control**: Control who can view, download, or edit files

**✅ Tasks Tab**

* **Workspace Overview**: View all tasks within the workspace or app
* **Task Filtering**: Filter by assigned user and due date status
* **Quick Actions**: Check off tasks directly or navigate to project details
* **Progress Tracking**: Monitor task completion across all projects

#### Tab Navigation Features

**Quick Switching**

* **Tab Clicks**: Instant switching between workspace sections
* **Keyboard Shortcuts**: Rapid navigation with keyboard commands
* **Context Preservation**: Maintain your current view when switching tabs
* **Breadcrumb Navigation**: Clear indication of your current location

**Tab Management**

* **Persistent State**: Tabs remember your last viewed section
* **Responsive Design**: Optimized for desktop, tablet, and mobile devices
* **Customizable Layout**: Adjust tab visibility based on workspace needs
* **Performance Optimized**: Fast loading and smooth transitions between tabs

#### Tab-Specific Workflows

**Project Tab Workflows**

* **Project Creation**: Quick project setup from the projects tab
* **Template Application**: Use workspace templates for consistent project structure
* **Bulk Project Operations**: Apply changes across multiple projects
* **Progress Tracking**: Monitor workspace-wide project completion

**AI Agent Tab Workflows**

* **Agent Creation**: Build new AI agents with workspace context
* **Knowledge Integration**: Upload workspace-specific knowledge bases
* **Testing Environment**: Safe space to test and refine AI agents
* **Deployment Management**: Control agent availability across the workspace

**Automation Tab Workflows**

* **Workflow Design**: Create complex automation sequences
* **Integration Setup**: Connect with external services and APIs
* **Testing Phase**: Validate automation logic before deployment
* **Monitoring Dashboard**: Track automation performance and errors

#### Advanced Tab Features

**Tab Permissions**

* **Role-Based Access**: Different tabs visible based on user permissions
* **Content Filtering**: Show relevant content based on user roles
* **Administrative Controls**: Workspace admins can customize tab visibility
* **Audit Logging**: Track who accesses different workspace sections

**Performance Optimization**

* **Lazy Loading**: Tabs load content on demand for faster initial access
* **Caching Strategy**: Frequently accessed content loads instantly
* **Background Sync**: Updates happen without interrupting user workflow
* **Resource Management**: Efficient memory usage for large workspaces

## Workspace Tasks Tab

**The Tasks Tab provides a comprehensive overview of all tasks within your workspace or app**, offering powerful filtering and management capabilities to keep your team organized and on track.

{% hint style="success" %}
Unlike the My Tasks dashboard which shows tasks assigned to you across all workspaces, the Workspace Tasks Tab displays all tasks within a specific workspace or app, giving workspace admins and managers complete visibility into team progress.
{% endhint %}

### Tasks Tab Overview

**Key Features:**

* **Complete Task Visibility**: See all tasks within the workspace/app hierarchy
* **Advanced Filtering**: Filter by assignee, due date status, and project
* **Quick Task Management**: Complete tasks directly from the tab interface
* **Progress Monitoring**: Track completion rates and identify bottlenecks
* **Navigation Integration**: Click tasks to jump directly to project context

### Task Display and Organization

**How Tasks Appear:**

* **Past Tasks**: Completed and overdue tasks for historical reference
* **Current Tasks**: Active tasks without due dates or with future due dates
* **Upcoming Tasks**: Tasks scheduled for completion in the near future
* **Overdue Tasks**: Tasks past their due date, highlighted for attention

**Task Information Shown:**

* **Task Title**: The main task description
* **Assignee**: Who the task is assigned to (if applicable)
* **Due Date**: When the task should be completed
* **Project Context**: Which project the task belongs to
* **Completion Status**: Whether the task is done or still active

### Filtering and Search Capabilities

**Powerful Filtering Options:**

**By Assignee:**

* Filter tasks by specific team members
* View "My Tasks" within the workspace context
* See unassigned tasks that need assignment
* Monitor team member workloads

**By Due Date:**

* **Past Due**: Tasks that should have been completed already
* **Due Today**: Tasks with today's due date
* **Due This Week**: Tasks due within the next 7 days
* **Due This Month**: Tasks due within the next 30 days
* **No Due Date**: Tasks without specified completion dates

**By Status:**

* **Completed**: Finished tasks for progress tracking
* **In Progress**: Active tasks currently being worked on
* **Not Started**: Tasks that haven't been begun yet

### Task Management Actions

**Direct Task Operations:**

**Complete Tasks:**

* ✅ **Quick Check-off**: Mark tasks as complete directly from the Tasks Tab
* 🔄 **Status Updates**: Change task status without opening the project
* 📝 **Progress Notes**: Add completion notes or updates

**Navigate to Projects:**

* 👆 **Click to Navigate**: Click any task to open its parent project
* 📍 **Context Preservation**: Return to the same location in the project
* 🔗 **Deep Linking**: Direct links to specific tasks within projects

**Bulk Operations:**

* **Multi-Select**: Select multiple tasks for batch operations
* **Bulk Assignment**: Assign multiple tasks to team members at once
* **Bulk Due Dates**: Set due dates for multiple tasks simultaneously
* **Bulk Completion**: Mark multiple tasks as complete in one action

### Task Insights and Analytics

**Progress Tracking:**

* **Completion Rates**: Percentage of tasks completed vs. total tasks
* **Team Performance**: Individual and team completion statistics
* **Project Progress**: Progress tracking across different projects
* **Timeline Analysis**: Task completion trends over time

**Productivity Metrics:**

* **Average Completion Time**: How long tasks typically take
* **Overdue Task Analysis**: Identify patterns in missed deadlines
* **Workload Distribution**: Balance of tasks across team members
* **Bottleneck Identification**: Projects or tasks causing delays

### Task Assignment Integration

**Assignment Management:**

* **@Mention Integration**: Assign tasks using @username mentions
* **Keyboard Shortcuts**: Quick assignment with keyboard commands
* **Bulk Assignment Tools**: Assign multiple tasks simultaneously
* **Assignment Notifications**: Automatic notifications to assignees

### Mobile Tasks Tab Experience

**Mobile-Optimized Features:**

* **Touch-Friendly Interface**: Large touch targets for mobile devices
* **Swipe Actions**: Swipe to complete, assign, or navigate to tasks
* **Responsive Filtering**: Mobile-optimized filter controls

### Best Practices for Tasks Tab Usage

**Workspace Management:**

* **Regular Reviews**: Use the Tasks Tab for daily/weekly progress reviews
* **Team Stand-ups**: Leverage for quick status updates during meetings
* **Resource Allocation**: Monitor team workloads to prevent burnout
* **Deadline Tracking**: Identify upcoming deadlines and potential conflicts

**Task Organization:**

* **Consistent Assignment**: Ensure all actionable tasks have assignees
* **Realistic Due Dates**: Set achievable deadlines to maintain credibility
* **Clear Task Titles**: Use descriptive titles for easy identification
* **Regular Cleanup**: Archive completed tasks to reduce clutter

**Team Collaboration:**

* **Shared Visibility**: Use the Tasks Tab for team transparency
* **Progress Communication**: Share completion updates with stakeholders
* **Workload Balancing**: Redistribute tasks when team members are overloaded
* **Success Celebration**: Recognize team achievements and milestones

### Troubleshooting Tasks Tab Issues

**Common Issues and Solutions:**

**Tasks Not Appearing:**

* Verify tasks are within the current workspace/app scope
* Check that tasks have appropriate due dates or assignments
* Ensure proper project permissions and access rights

**Incorrect Filtering:**

* Clear filter selections and reapply
* Check date ranges and assignee selections
* Refresh the page to reset filter state

**Performance Issues:**

* Limit time ranges for large workspaces
* Use specific filters instead of "All Tasks"
* Archive old completed tasks to improve performance

**Sync Problems:**

* Refresh the Tasks Tab to sync with latest changes
* Check internet connectivity for real-time updates
* Verify that changes were properly saved in source projects

### Integration with Other Features

**Workflow Connections:**

* **My Tasks Dashboard**: Personal task view complementing workspace overview
* **Calendar Integration**: Sync due dates with external calendars
* **Automation Triggers**: Use task events to trigger automated workflows
* **AI Agent Integration**: Leverage AI for task prioritization and suggestions

**Export and Reporting:**

* **Task Reports**: Generate workspace task completion reports
* **CSV Export**: Export task data for external analysis
* **API Access**: Programmatic access to task data for custom integrations
* **Dashboard Widgets**: Display task metrics on custom dashboards

## Security & Privacy

### Workspace Privacy Settings

**Private Workspace** (Recommended)

* Invitation-only access
* Content hidden from search engines
* Member list not publicly visible
* Full control over who can join

**Public Workspace**

* Discoverable by other Taskade users
* Public projects visible in search
* Open invitation links
* Suitable for open-source or community projects

### Advanced Security Features

**Two-Factor Authentication**

* Require 2FA for all workspace members
* Enhanced security for sensitive projects
* Integration with authenticator apps

**IP Restrictions** (Enterprise)

* Limit access to specific IP ranges
* Ideal for corporate networks
* Enhanced security compliance

**Audit Logs** (Enterprise)

* Complete activity tracking
* Member action logs
* Compliance reporting
* Data export capabilities

## Workspace Customization

### Visual Identity

* **Custom Colors**: Choose brand colors for workspace theming
* **Icon Selection**: Pick from hundreds of icons or upload custom
* **Logo Upload**: Add company or team logos
* **Theme Settings**: Light/dark mode preferences

### Workspace Settings

* **Default Language**: Set primary language for the workspace
* **Time Zone**: Configure default time zone for scheduling
* **Date Format**: Customize date display preferences
* **Notification Defaults**: Set workspace-wide notification preferences

### Integration Configuration

* **Connected Apps**: Manage third-party integrations
* **API Access**: Configure developer access and tokens
* **Webhook Settings**: Set up external system notifications
* **Enterprise Security**: Advanced authentication and access controls

***

## **Enterprise Security & Compliance**

### **Single Sign-On (SSO) Integration**

SSO/SAML is available on the Business, Max, and Enterprise plans. SCIM provisioning is available on Enterprise. Taskade supports these identity providers:

| **Provider**           | **Protocol** | **Features**                          | **Best For**               |
| ---------------------- | ------------ | ------------------------------------- | -------------------------- |
| **Google Workspace**   | SAML 2.0     | Directory sync, MFA support           | Google-first organizations |
| **Microsoft Azure AD** | SAML 2.0     | Conditional access, device compliance | Microsoft 365 environments |
| **Okta**               | SAML 2.0     | Advanced identity management          | Multi-app enterprises      |
| **Generic SAML**       | SAML 2.0     | Custom identity providers             | Specialized security needs |

### **SSO Setup Process**

**1. Identity Provider Configuration**

* Configure SAML application in your IdP
* Set the ACS URL: `https://www.taskade.com/saml/sso/login/callback`
* Set the SP entity ID (metadata URL): `https://www.taskade.com/saml/sso/metadata`
* Configure attribute mapping for email and name
* Download IdP certificate and metadata

**2. Taskade Configuration**

* Open **Settings → Organization → SAML SSO** in Taskade
* Enter your **Domain**, **SSO URL**, **IDP Issuer** (Entity ID), and **IDP Public Signing Cert**, pick a **Default Workspace** on Business or above, then click **Configure**
* Add the TXT record that Taskade shows at your DNS provider, then click **Verify domain**
* Test the SSO connection with a test user
* Members on your domain then sign in with their work email

**3. User Provisioning**

* **Automatic**: Users created on first SSO login
* **Manual**: Pre-create users with email matching
* **SCIM**: Automated user lifecycle management (Enterprise)

### **SCIM User Provisioning**

Automate user lifecycle management with SCIM 2.0 support:

| **Capability**        | **Description**                     | **Business Benefit**                   |
| --------------------- | ----------------------------------- | -------------------------------------- |
| **Auto-Provisioning** | Create users automatically from IdP | Instant workspace access for new hires |
| **De-provisioning**   | Remove access when users leave      | Immediate security compliance          |
| **Profile Sync**      | Keep user information updated       | Accurate directory information         |
| **Group Management**  | Sync team memberships               | Consistent access across systems       |

### **Advanced Access Controls**

| **Feature**            | **Description**                       | **Use Case**                         |
| ---------------------- | ------------------------------------- | ------------------------------------ |
| **IP Restrictions**    | Limit access to specific IP ranges    | Office-only access policies          |
| **Device Management**  | Control access by device type/status  | BYOD security compliance             |
| **Session Management** | Configure session timeouts and limits | Enhanced security for sensitive data |
| **MFA Enforcement**    | Require multi-factor authentication   | Additional security layer            |

### **Audit & Compliance**

| **Audit Type**             | **Information Tracked**                               | **Retention**         |
| -------------------------- | ----------------------------------------------------- | --------------------- |
| **User Activity**          | Login/logout, project access, data changes            | 1 year (configurable) |
| **Administrative Actions** | Permission changes, user management, settings         | 3 years (compliance)  |
| **Data Access**            | File downloads, sharing actions, exports              | 90 days (privacy)     |
| **Security Events**        | Failed logins, suspicious activity, policy violations | 5 years (security)    |

### **Data Protection & Privacy**

**Encryption Standards**

* **In Transit**: TLS on every connection
* **At Rest**: AES-256 encryption for backups and stored credentials
* **Certificate Management**: Automated renewal and rotation

**Privacy Controls**

* **Data Residency**: Taskade runs in a single AWS region (US East)
* **Data Retention**: Configurable retention policies
* **Right to Deletion**: Data removal on request
* **Data Portability**: Complete data export capabilities

**Compliance Certifications**

* **SOC 2 Type II**: Taskade works toward SOC 2 Type II. The independent audit is not complete, so no SOC 2 report is available yet
* **GDPR**: Practices designed to align with GDPR principles (full compliance in progress)
* **CCPA**: Practices aligned with CCPA requirements (compliance in progress)
* **HIPAA**: Taskade does not offer a HIPAA Business Associate Agreement (BAA). Do not store protected health information in Taskade

See the [Taskade Security page](https://www.taskade.com/security) for current details.

### **Enterprise Administration**

**Centralized Management**

* **Multi-Workspace Control**: Manage multiple workspaces from single admin panel
* **Policy Templates**: Standardized security policies across workspaces
* **Bulk Operations**: Mass user management and permission updates
* **Automated Reporting**: Scheduled compliance and usage reports

**Advanced Monitoring**

* **Real-time Alerts**: Security events and policy violations
* **Usage Analytics**: Detailed workspace and user activity metrics
* **Performance Monitoring**: System health and response times
* **Custom Dashboards**: Executive and administrative reporting views

## Best Practices

### Organization Strategy

* **Clear Naming**: Use descriptive, consistent naming conventions
* **Logical Structure**: Organize apps by function, not just projects
* **Regular Cleanup**: Archive completed projects and remove inactive members
* **Documentation**: Maintain workspace guidelines and onboarding docs

### Security Best Practices

* **Regular Audits**: Review member permissions quarterly
* **Principle of Least Privilege**: Grant minimum necessary access
* **Guest Management**: Regularly review and expire guest access
* **Backup Strategy**: Regular exports of critical workspace data

### Collaboration Optimization

* **Onboarding Process**: Standardized welcome and training for new members
* **Communication Guidelines**: Establish norms for chat, comments, and meetings
* **Template Library**: Maintain shared templates for common project types
* **Feedback Loops**: Regular retrospectives and improvement sessions

## Mobile Workspace Management

### Mobile Features

* **Full Workspace Access**: Complete workspace functionality on mobile
* **Push Notifications**: Real-time alerts for important workspace activity
* **Quick Actions**: Rapid project creation and task management

### Mobile-Specific Tools

* **Voice Commands**: Create tasks and projects using voice input
* **Photo Integration**: Capture and share photos directly to projects
* **Location Services**: Location-based reminders and check-ins
* **Biometric Security**: Fingerprint and face ID for secure access

## Workspace Organization & Management

### Setting Default Workspace

**What is a Default Workspace?** Your default workspace appears first in the sidebar and is the initial landing page when you open Taskade. This streamlines your workflow by prioritizing your most frequently used workspace.

**How to Set Default Workspace:**

1. **Locate Workspace Order**: The top workspace in your sidebar becomes your default
2. **Reorder Workspaces**: Simply drag and drop workspaces to change their position
3. **Automatic Saving**: Changes sync instantly across all your devices

**Benefits:**

* **Faster Access**: Quick entry to your primary workspace
* **Workflow Efficiency**: Start your day in the right context
* **Personalization**: Customize your Taskade experience to match your work patterns

### Reordering Workspaces

**Drag & Drop Reorganization:**

1. **Access Sidebar**: Open Taskade and view your workspace list
2. **Select Workspace**: Click and hold the workspace icon you want to move
3. **Drag to Position**: Drag the workspace up or down the list
4. **Drop to Confirm**: Release to set the new position

**Visual Feedback:**

* **Highlighting**: Selected workspace shows visual indication
* **Position Preview**: See where the workspace will land during drag
* **Smooth Animation**: Fluid movement for better user experience

**Advanced Organization Tips:**

* **Priority Order**: Place most-used workspaces at the top
* **Project Phases**: Group workspaces by current project phases
* **Team Structure**: Organize by team or department importance
* **Personal vs Work**: Separate personal and professional workspaces strategically

## Start with one prompt

Each link opens Taskade with the prompt filled in. Change the words to fit your work.

* **Business app:** [Build an app for my business. Ask me what I need, then add the projects, AI agents and automations.](https://www.taskade.com/create?prompt=Build+an+app+for+my+business.+Ask+me+what+I+need%2C+then+add+the+projects%2C+AI+agents+and+automations.)
* **Team task manager:** [Build a task manager for my team with tasks, owners, due dates and status. Show what is due this week and what is late.](https://www.taskade.com/create?prompt=Build+a+task+manager+for+my+team+with+tasks%2C+owners%2C+due+dates+and+status.+Show+what+is+due+this+week+and+what+is+late.)
* **Client portal with sign-in:** [Build a client portal for my business with client sign-in and private per-user data, so each client sees only their own projects, files and invoices. Add an admin view for my team, and tell me how to test it with a second account.](https://www.taskade.com/create?prompt=Build+a+client+portal+for+my+business+with+client+sign-in+and+private+per-user+data%2C+so+each+client+sees+only+their+own+projects%2C+files+and+invoices.+Add+an+admin+view+for+my+team%2C+and+tell+me+how+to+test+it+with+a+second+account.)

Taskade Genesis builds each app inside a workspace. The app keeps its data in projects that you can open and edit in that workspace.

## Clone a ready app

Clone an App Kit into your workspace, then change it to fit your team. Browse more App Kits in the [Taskade App Factory](https://www.taskade.com/apps).

* [Team Capacity Planner](https://www.taskade.com/apps/all/team-capacity-planner-qttq6maivthotsm4)
* [Client Portal](https://www.taskade.com/apps/all/client-portal-hvtxle0ywh5dqtt2)
* [Project Portal](https://www.taskade.com/apps/all/project-portal-jxoj7dbpp8d2rqdo)

<figure><img src="https://www.taskade.com/static_images/newsletter-gifs/2025-11-05-explore-community-apps.gif" alt="Workspace home with an apps grid, then the Clone this App dialog for a class booking app and its cloned copy"><figcaption><p>Open an app, click Clone, and pick the workspace that gets the copy (sample data). The screen can look different in the current app.</p></figcaption></figure>

## Frequently asked questions

### Does Taskade have role-based permissions for AI agents and apps?

Yes. Each member of a Taskade workspace gets a role, with role-based access from Owner to Viewer: Owner, Admin, Editor, Checker and Viewer. Only Owners and Admins manage members, and the Checker role needs a paid plan.

### What is a space in Taskade?

A space is a container inside a Taskade workspace. Each workspace has a Home space that you cannot delete. Each app (formerly a team folder) is a space with its own members, projects, AI agents and automations.

### Can one Taskade workspace hold projects, AI agents and automations together?

Yes. One Taskade workspace keeps your projects, AI agents, automations, apps and members in one place. Each workspace has its own plan and its own member list.

### What happened to team folders in Taskade?

Taskade replaced team folders with apps. To create an app, click **➕ New app** in the sidebar. Each app has an access level for workspace members: **Invite Only**, **Full Edit**, **Check Tasks** or **View Only**.

***

**Related Features:**

* [Collaboration](collaboration.md) - Team communication and coordination
* [AI Agents](../ai-features/ai-agents-getting-started.md) - Workspace-wide AI assistance
* [Project Views](./project-views.md) - Organizing and visualizing work
* [Mobile Optimization](mobile-optimization.md) - Mobile workspace management
* [Taskade for Teams](teams.md) - Organize people and work in workspaces, apps and projects
* [Workspace DNA](../genesis/workspace-dna.md) - How projects, AI agents and automations work together
* [Add Login & Roles](../run-your-business/add-login-and-roles.md) - Sign-in and roles for the users of an app
* [What is a Workspace?](https://help.taskade.com/en/articles/8958652-what-is-a-workspace) - Help center article
* [What is the difference between a workspace and an app?](https://help.taskade.com/en/articles/8958655-what-is-the-difference-between-a-workspace-and-an-app-folder) - Help center article
* [Taskade pricing](https://www.taskade.com/pricing) - Members and features of each plan

---

_Step-by-step guides on taskade.com/learn: [What is a Workspace?](https://www.taskade.com/learn/account/workspaces), [Roles and Permissions in Taskade](https://www.taskade.com/learn/account/roles-permissions), [Create a Team (Folder)](https://www.taskade.com/learn/projects/team-folders)._
