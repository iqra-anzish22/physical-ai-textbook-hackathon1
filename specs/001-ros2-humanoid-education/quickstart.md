# Quickstart: ROS 2 Education Documentation

## Prerequisites
- Node.js v18 or higher
- npm or yarn package manager
- Git for version control

## Setup Instructions

### 1. Clone or Initialize the Repository
```bash
# If starting fresh
mkdir ros2-education-docs
cd ros2-education-docs
npm init -y

# Or if working with existing repo
git clone <repository-url>
cd <repository-name>
```

### 2. Install Docusaurus
```bash
npm install @docusaurus/core@latest @docusaurus/preset-classic@latest
```

### 3. Initialize Docusaurus
```bash
npx create-docusaurus@latest website classic
# Or if updating existing project, add to your current package.json
```

### 4. Create the Module 1 Structure
```bash
# Create docs directory if it doesn't exist
mkdir -p docs/module-1

# Create the 4 module files
touch docs/module-1/ros2-fundamentals.md
touch docs/module-1/python-agents-control.md
touch docs/module-1/urdf-modeling.md
touch docs/module-1/practical-applications.md
```

### 5. Configure Sidebar
Update or create `sidebars.js`:
```javascript
module.exports = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System',
      items: [
        'module-1/ros2-fundamentals',
        'module-1/python-agents-control',
        'module-1/urdf-modeling',
        'module-1/practical-applications'
      ],
    },
  ],
};
```

### 6. Update Configuration
In `docusaurus.config.js`, ensure proper configuration:
```javascript
module.exports = {
  title: 'ROS 2 Education for Humanoid Robotics',
  tagline: 'Connecting AI Cognition to Robot Control',
  // ... other config
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
        },
        // ... other preset config
      },
    ],
  ],
};
```

### 7. Run Development Server
```bash
npm run start
```

The documentation site will be available at http://localhost:3000

## Adding Content to Modules

Each markdown file should follow this structure:

```markdown
---
id: page-id
title: Page Title
sidebar_label: Sidebar Title
---

## Learning Objectives
- Objective 1
- Objective 2

## Content
Your educational content here...

## Exercises
1. Exercise description
2. What to do
3. Expected outcome
```

## Building for Production
```bash
npm run build
```

## Deployment
The built site can be deployed to GitHub Pages, Netlify, or any static hosting service.