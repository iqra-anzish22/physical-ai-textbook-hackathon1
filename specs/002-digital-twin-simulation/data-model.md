# Data Model: Digital Twin Simulation for Humanoid Robotics

**Feature**: 002-digital-twin-simulation | **Date**: 2025-12-17 | **Plan**: [link to plan.md](./plan.md)

## Overview

This document defines the data structures and models used in the Digital Twin Simulation for Humanoid Robotics educational module. The focus is on educational content structures rather than runtime data models, as this is a documentation project for teaching digital twin concepts.

## Educational Content Structure

### Module Entity
```yaml
Module:
  id: string (e.g., "module-2")
  title: string (e.g., "The Digital Twin (Gazebo & Unity)")
  description: string
  audience: array of strings
  focus: string
  chapters: array of Chapter
  prerequisites: array of string
  learning_objectives: array of string
  duration: estimated time in hours
```

### Chapter Entity
```yaml
Chapter:
  id: string (e.g., "physics-simulation-gazebo")
  title: string
  description: string
  module_id: string
  content_type: "mdx"
  topics: array of string
  learning_objectives: array of string
  exercises: array of Exercise
  examples: array of Example
  assets: array of Asset
```

### Exercise Entity
```yaml
Exercise:
  id: string
  title: string
  description: string
  difficulty: "beginner" | "intermediate" | "advanced"
  estimated_time: minutes
  prerequisites: array of string
  objectives: array of string
  steps: array of string
  validation_criteria: array of string
```

## Simulation Data Models

### Gazebo World Configuration
```yaml
GazeboWorld:
  name: string
  physics_engine: "ode" | "bullet" | "dart" | "simbody"
  gravity: [float, float, float] # x, y, z components
  max_step_size: float
  real_time_factor: float
  real_time_update_rate: float
  sdf_version: string
  models: array of GazeboModel
  plugins: array of Plugin
```

### Gazebo Model Configuration
```yaml
GazeboModel:
  name: string
  links: array of Link
  joints: array of Joint
  static: boolean
  canonical_link: string
  inertial: Inertial
  plugins: array of Plugin
```

### Unity Simulation Configuration
```yaml
UnitySimulation:
  scene_name: string
  robot_prefabs: array of string
  lighting_settings: LightingSettings
  physics_settings: PhysicsSettings
  rendering_pipeline: string
  ros_connection: ROSConnectionSettings
  sensors: array of UnitySensor
```

### Sensor Simulation Models

#### LiDAR Sensor
```yaml
LiDARSensor:
  name: string
  type: "ray" | "gpu_ray"
  parent_link: string
  scan:
    horizontal:
      samples: integer
      resolution: float
      min_angle: float
      max_angle: float
    vertical:
      samples: integer
      resolution: float
      min_angle: float
      max_angle: float
  range:
    min: float
    max: float
    resolution: float
  noise:
    type: "gaussian"
    mean: float
    stddev: float
  update_rate: float
  frame_id: string
```

#### Depth Camera
```yaml
DepthCamera:
  name: string
  type: "depth"
  parent_link: string
  camera:
    horizontal_fov: float
    image:
      width: integer
      height: integer
      format: string
    clip:
      near: float
      far: float
  noise:
    type: "gaussian"
    mean: float
    stddev: float
  update_rate: float
  frame_id: string
```

#### IMU Sensor
```yaml
IMUMsg:
  name: string
  type: "imu"
  parent_link: string
  always_on: boolean
  update_rate: float
  imu:
    noise:
      type: "gaussian"
      mean: float
      stddev: float
      bias_mean: float
      bias_stddev: float
  frame_id: string
```

## Content Asset Models

### Code Example
```yaml
CodeExample:
  id: string
  title: string
  language: "xml" | "csharp" | "python" | "bash" | "yaml" | "other"
  description: string
  file_path: string
  complexity: "simple" | "intermediate" | "complex"
  use_case: string
  dependencies: array of string
```

### Diagram/Asset
```yaml
Asset:
  id: string
  title: string
  file_path: string
  type: "image" | "diagram" | "video" | "interactive"
  description: string
  alt_text: string
  tags: array of string
```

## Educational Metadata

### Learning Objective
```yaml
LearningObjective:
  id: string
  text: string
  bloom_level: "remember" | "understand" | "apply" | "analyze" | "evaluate" | "create"
  module_id: string
  chapter_id: string
  assessment_methods: array of string
```

### Assessment Question
```yaml
AssessmentQuestion:
  id: string
  type: "multiple_choice" | "short_answer" | "practical" | "essay"
  question_text: string
  correct_answer: string | array
  distractors: array of string  # for multiple choice
  difficulty: "beginner" | "intermediate" | "advanced"
  learning_objective_id: string
  estimated_time: minutes
```

## Navigation Structure

### Sidebar Category
```yaml
SidebarCategory:
  type: "category"
  label: string
  items: array of (string | SidebarCategory)
  collapsed: boolean
  collapsible: boolean
```

### Documentation Page
```yaml
DocumentationPage:
  id: string
  title: string
  sidebar_label: string
  description: string
  tags: array of string
  related_pages: array of string
  prerequisites: array of string
  learning_objectives: array of string
```

## Validation Schema

### Content Validation Rules
```yaml
ValidationRules:
  required_fields:
    - "id"
    - "title"
    - "learning_objectives"
  format_rules:
    - id: "alphanumeric_with_hyphens"
      pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"
    - title: "not_empty"
      pattern: ".+"
  content_rules:
    - learning_objectives: "minimum_count_3"
      min: 3
    - exercises: "minimum_count_1_per_chapter"
      min: 1
    - examples: "recommended_count_2_to_5"
      recommended_min: 2
      recommended_max: 5
```

## Relationship Mappings

### Module to Chapter Relationship
- One Module contains Many Chapters
- Each Chapter belongs to exactly One Module
- Chapters have sequential order within Module

### Chapter to Exercise Relationship
- One Chapter contains Many Exercises
- Each Exercise belongs to exactly One Chapter
- Exercises have difficulty progression within Chapter

### Sensor to Simulation Relationship
- One Simulation can have Many Sensors
- Each Sensor belongs to exactly One Simulation (in this context)
- Sensors can be shared across different simulation scenarios