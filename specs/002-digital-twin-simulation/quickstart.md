# Quickstart Guide: Digital Twin Simulation for Humanoid Robotics

**Feature**: 002-digital-twin-simulation | **Date**: 2025-12-17 | **Plan**: [link to plan.md](./plan.md)

## Overview

This quickstart guide provides a fast path to getting started with digital twin simulation for humanoid robotics using Gazebo and Unity. It covers the essential setup steps needed to begin the educational modules on physics simulation, high-fidelity interaction, and sensor simulation.

## Prerequisites

### System Requirements
- Operating System: Ubuntu 22.04 LTS or Windows 10/11
- RAM: 8GB minimum, 16GB recommended
- Storage: 10GB free space
- Graphics: GPU with DirectX 10 or OpenGL 4.5 support (for Unity)

### Software Dependencies
- ROS 2 Humble Hawksbill
- Gazebo Garden or Fortress
- Unity Hub 3.0+ and Unity 2021.3 LTS
- Git
- Node.js v18+ and npm
- Python 3.10+

## Setup Steps

### 1. Install ROS 2 Humble Hawksbill
```bash
# Ubuntu
sudo apt update
sudo apt install software-properties-common
sudo add-apt-repository universe
sudo apt update
sudo apt install ros-humble-desktop
sudo apt install ros-humble-gazebo-ros-pkgs ros-humble-gazebo-dev

# Source ROS 2
source /opt/ros/humble/setup.bash
```

### 2. Install Gazebo
```bash
# Ubuntu
sudo apt install ros-humble-gazebo-ros
sudo apt install gazebo

# Verify installation
gazebo --version
```

### 3. Install Unity
```bash
# Download and install Unity Hub from unity.com
# Through Unity Hub, install Unity 2021.3 LTS
# Install additional modules: Linux Build Support (if on Linux), Windows Build Support
```

### 4. Set up Docusaurus Documentation Site
```bash
# Navigate to project directory
cd /path/to/your/project

# Install dependencies
npm install

# Start development server
npm start
```

### 5. Install Unity Robotics Packages
1. Open Unity Hub and create a new 3D project
2. In Unity, go to Window → Package Manager
3. Install "ROS TCP Connector" package
4. Install "Visual Scripting" if needed for your workflow

## Basic Digital Twin Project Structure

### Gazebo World File (minimal)
```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="digital_twin_world">
    <physics type="ode">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
      <gravity>0 0 -9.8</gravity>
    </physics>

    <include>
      <uri>model://ground_plane</uri>
    </include>

    <include>
      <uri>model://sun</uri>
    </include>
  </world>
</sdf>
```

### Unity ROS Connection (C#)
```csharp
using Unity.Robotics.ROSTCPConnector;

public class DigitalTwinConnection : MonoBehaviour
{
    void Start()
    {
        ROSConnection.instance = GameObject.Instantiate(ROSConnection.instance);
        ROSConnection.instance.rosHostname = "localhost";
        ROSConnection.instance.rosPort = 10000;
    }
}
```

## Module 2 Chapter Structure

### Chapter 1: Physics Simulation with Gazebo
1. Basic Gazebo setup and world creation
2. Implementing gravity and environmental physics
3. Configuring collision detection and dynamics
4. Testing with simple humanoid models

### Chapter 2: High-Fidelity Interaction with Unity
1. Setting up Unity for robotics simulation
2. Creating photorealistic humanoid models
3. Implementing human-robot interaction interfaces
4. Connecting Unity to ROS 2

### Chapter 3: Sensor Simulation
1. Implementing LiDAR simulation in both Gazebo and Unity
2. Creating depth camera simulation
3. Setting up IMU simulation with realistic noise models
4. Validating sensor data quality

## First Exercise: Simple Gazebo Simulation

1. Create a new directory for your simulation:
```bash
mkdir -p ~/ros2_ws/src/digital_twin_simulation
cd ~/ros2_ws
colcon build
source install/setup.bash
```

2. Create a simple robot model (URDF):
```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.2 0.2 0.2"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.2 0.2 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="1" ixy="0" ixz="0" iyy="1" iyz="0" izz="1"/>
    </inertial>
  </link>
</robot>
```

3. Launch Gazebo with your robot:
```bash
gazebo --verbose -slibgazebo_ros_factory.so -slibgazebo_ros_init.so
```

## Common Issues and Solutions

### Gazebo Issues
- **Black screen**: Check graphics drivers and OpenGL support
- **Physics instability**: Reduce max_step_size or adjust solver parameters
- **Model not loading**: Verify model paths and SDF/URDF syntax

### Unity Issues
- **Connection failures**: Check ROS TCP Connector settings and firewall
- **Performance problems**: Reduce scene complexity or adjust rendering settings
- **Asset loading errors**: Verify file paths and permissions

### ROS Integration Issues
- **Topic connection problems**: Verify ROS network configuration
- **Message type mismatches**: Check message definitions and versions
- **Timing issues**: Adjust simulation and real-time factors

## Next Steps

1. Complete the Physics Simulation with Gazebo chapter
2. Move to High-Fidelity Interaction with Unity
3. Implement Sensor Simulation
4. Combine all components into a complete digital twin system

## Useful Commands

### Gazebo
```bash
# Launch with specific world
gazebo /path/to/world.world

# Launch empty world
gazebo

# Check available models
ls /usr/share/gazebo/models
```

### ROS 2
```bash
# Check available topics
ros2 topic list

# Check ROS network
printenv | grep ROS

# Source ROS environment
source /opt/ros/humble/setup.bash
```

### Unity
- Use the Unity Package Manager for additional robotics tools
- Check the Console window for errors during simulation
- Use the Scene view to verify object placement and physics