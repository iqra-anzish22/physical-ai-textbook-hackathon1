import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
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
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'module-2/physics-simulation-gazebo',
        'module-2/high-fidelity-interaction-unity',
        'module-2/sensor-simulation'
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac)',
      items: [
        'module-3-ai-robot-brain/index',
        'module-3-ai-robot-brain/nvidia-isaac-sim',
        'module-3-ai-robot-brain/isaac-ros',
        'module-3-ai-robot-brain/nav2-humanoid-navigation',
        'module-3-ai-robot-brain/summary'
      ],
    },
    {
      type: 'category',
      label: 'Module 004: Vision-Language-Action (VLA)',
      items: [
        'module-004/module-004',
        'module-004/voice-to-action',
        'module-004/cognitive-planning-with-llms',
        'module-004/capstone-the-autonomous-humanoid',
        'module-004/summary'
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
