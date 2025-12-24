---
id: urdf-modeling
title: Humanoid Modeling with URDF
sidebar_label: URDF Modeling
---

## Learning Objectives

- Understand the basics of URDF (Unified Robot Description Format)
- Learn about links, joints, and kinematics in humanoid robots
- Create valid URDF models for humanoid robots
- Prepare robots for both simulation and control
- Understand kinematics in humanoid robots

## Introduction to URDF

URDF (Unified Robot Description Format) is an XML format used in ROS to describe robot models. It defines the physical and visual properties of a robot, including its links (rigid parts), joints (connections between links), and other properties like inertial characteristics and visual appearance.

### Key Concepts

- **Links**: Rigid parts of the robot (e.g., arms, legs, torso)
- **Joints**: Connections between links that allow relative motion
- **Kinematics**: The study of motion without considering forces

## URDF Fundamentals (Links, Joints)

### Links

Links represent rigid bodies in the robot. Each link can have multiple elements:

- **Visual**: How the link appears in visualization tools
- **Collision**: How the link interacts in physics simulation
- **Inertial**: Physical properties for dynamics simulation

```xml
<link name="link_name">
  <visual>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <geometry>
      <box size="1 1 1"/>
      <!-- Other options: cylinder, sphere, mesh -->
    </geometry>
    <material name="color">
      <color rgba="0.8 0.2 0.2 1.0"/>
    </material>
  </visual>

  <collision>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <geometry>
      <box size="1 1 1"/>
    </geometry>
  </collision>

  <inertial>
    <mass value="1.0"/>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
  </inertial>
</link>
```

### Joints

Joints connect links and define how they can move relative to each other:

```xml
<joint name="joint_name" type="joint_type">
  <parent link="parent_link_name"/>
  <child link="child_link_name"/>
  <origin xyz="0 0 0.1" rpy="0 0 0"/>
  <axis xyz="0 0 1"/>
  <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
</joint>
```

## Kinematics in Humanoid Robots

### Forward Kinematics

Forward kinematics calculates the position and orientation of the end effector given joint angles. This is used to determine where the robot's hand or foot is located in space based on the current joint angles.

### Inverse Kinematics

Inverse kinematics calculates the joint angles needed to achieve a desired end-effector position. This is crucial for humanoid robots to reach specific positions or follow trajectories.

## Comprehensive Humanoid URDF Example

Here's a more complete humanoid robot model:

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Base link -->
  <link name="base_link">
    <inertial>
      <mass value="0.0001"/>
      <origin xyz="0 0 0"/>
      <inertia ixx="0.0001" ixy="0" ixz="0" iyy="0.0001" iyz="0" izz="0.0001"/>
    </inertial>
  </link>

  <!-- Torso -->
  <joint name="base_to_torso" type="fixed">
    <parent link="base_link"/>
    <child link="torso"/>
    <origin xyz="0 0 0.5"/>
  </joint>

  <link name="torso">
    <visual>
      <origin xyz="0 0 0.3"/>
      <geometry>
        <box size="0.3 0.2 0.6"/>
      </geometry>
      <material name="light_grey">
        <color rgba="0.7 0.7 0.7 1.0"/>
      </material>
    </visual>
    <collision>
      <origin xyz="0 0 0.3"/>
      <geometry>
        <box size="0.3 0.2 0.6"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5.0"/>
      <origin xyz="0 0 0.3"/>
      <inertia ixx="0.2" ixy="0" ixz="0" iyy="0.3" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Head -->
  <joint name="torso_to_head" type="fixed">
    <parent link="torso"/>
    <child link="head"/>
    <origin xyz="0 0 0.6"/>
  </joint>

  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="light_grey">
        <color rgba="0.7 0.7 0.7 1.0"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.004" ixy="0" ixz="0" iyy="0.004" iyz="0" izz="0.004"/>
    </inertial>
  </link>

  <!-- Left Arm -->
  <joint name="torso_to_left_shoulder" type="revolute">
    <parent link="torso"/>
    <child link="left_upper_arm"/>
    <origin xyz="0.15 0 0.45"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <link name="left_upper_arm">
    <visual>
      <origin xyz="0 0 0.15"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0.15"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <origin xyz="0 0 0.15"/>
      <inertia ixx="0.005" ixy="0" ixz="0" iyy="0.005" iyz="0" izz="0.0005"/>
    </inertial>
  </link>

  <joint name="left_shoulder_to_elbow" type="revolute">
    <parent link="left_upper_arm"/>
    <child link="left_lower_arm"/>
    <origin xyz="0 0 0.3"/>
    <axis xyz="1 0 0"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <link name="left_lower_arm">
    <visual>
      <origin xyz="0 0 0.15"/>
      <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0.15"/>
      <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <origin xyz="0 0 0.15"/>
      <inertia ixx="0.002" ixy="0" ixz="0" iyy="0.002" iyz="0" izz="0.0002"/>
    </inertial>
  </link>

  <!-- Similar structure for right arm, legs, etc. -->
</robot>
```

## Joint Types in URDF

URDF supports several joint types:

- **fixed**: No movement allowed (like welding)
- **continuous**: Continuous rotation around the axis
- **revolute**: Limited rotation around the axis
- **prismatic**: Linear sliding movement
- **planar**: Movement in a plane
- **floating**: 6-DOF movement (no constraints)

## Preparing Robots for Simulation and Control

### Simulation Preparation

When preparing URDF models for simulation:

1. **Include accurate mass and inertia properties**: Essential for realistic physics simulation
2. **Define collision geometries**: Use simpler shapes for better performance
3. **Add Gazebo-specific tags**: Include physics parameters, sensors, and plugins
4. **Verify joint limits and ranges**: Ensure they match the physical robot

Example Gazebo-specific tags:

```xml
<gazebo reference="link_name">
  <material>Gazebo/Blue</material>
  <mu1>0.2</mu1>
  <mu2>0.2</mu2>
  <kp>1000000.0</kp>
  <kd>1.0</kd>
</gazebo>
```

### Real-World Control Preparation

For real-world control:

1. **Ensure URDF matches the physical robot**: Dimensions, joint limits, and mass properties must be accurate
2. **Include accurate kinematic parameters**: Essential for proper control
3. **Add sensor definitions**: Include IMU, cameras, LIDAR, etc.
4. **Consider adding transmission elements**: Define how actuators connect to joints

Example transmission definition:

```xml
<transmission name="left_shoulder_trans">
  <type>transmission_interface/SimpleTransmission</type>
  <joint name="torso_to_left_shoulder">
    <hardwareInterface>hardware_interface/PositionJointInterface</hardwareInterface>
  </joint>
  <actuator name="left_shoulder_motor">
    <hardwareInterface>hardware_interface/PositionJointInterface</hardwareInterface>
    <mechanicalReduction>1</mechanicalReduction>
  </actuator>
</transmission>
```

## Exercises

1. Create a simple URDF model of a 2-link robotic arm with proper mass and inertia properties
2. Model a simplified humanoid with torso, head, and two arms, including visual and collision properties
3. Add Gazebo-specific tags to your URDF model for simulation
4. Validate your URDF file using the `check_urdf` command and fix any errors

## Assessment Questions

1. Explain the difference between visual, collision, and inertial properties in URDF links.
2. What are the different joint types available in URDF and when would you use each?
3. How do forward and inverse kinematics differ in the context of humanoid robots?
4. What considerations are important when preparing a URDF model for both simulation and real-world control?