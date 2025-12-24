---
id: physics-simulation-gazebo
title: Physics Simulation with Gazebo
sidebar_label: Physics Simulation with Gazebo
---

# Physics Simulation with Gazebo

## Learning Objectives

- Understand the fundamentals of physics simulation in robotics
- Configure Gazebo for realistic humanoid robot simulation
- Implement gravity, collision detection, and dynamics modeling
- Set up realistic physical properties for humanoid robots

## Introduction to Physics Simulation

Physics simulation is a critical component of robotics development, allowing engineers to test algorithms and behaviors in a safe, controlled environment before deploying to real hardware. For humanoid robotics, accurate physics simulation is essential due to the complex dynamics involved in bipedal locomotion and multi-joint systems.

Gazebo provides a powerful physics engine that can simulate realistic interactions between robots and their environment. It supports multiple physics engines including ODE (Open Dynamics Engine), Bullet, SimBody, and DART (Dynamic Animation and Robotics Toolkit).

## Gazebo Architecture for Humanoid Robots

### Physics Engine Selection

For humanoid robotics, the choice of physics engine significantly impacts simulation accuracy and performance:

- **ODE**: Good balance of accuracy and performance, widely used in ROS community
- **Bullet**: Excellent for complex collision detection and stable contact simulation
- **DART**: Advanced dynamics with support for complex articulated bodies
- **SimBody**: High-fidelity simulation with advanced constraint solving

### Core Components

1. **World Description**: Defines the environment, gravity, lighting, and physics parameters
2. **Robot Models**: URDF files that define the robot's physical properties
3. **Sensors**: Simulated sensors that provide realistic data streams
4. **Actuators**: Joint controllers that drive the robot's movements
5. **Plugins**: Custom code that extends Gazebo's functionality

## Setting Up Gazebo for Humanoid Simulation

### Installation and Dependencies

```bash
# Install Gazebo Garden (recommended for ROS 2 Humble)
sudo apt update
sudo apt install ros-humble-gazebo-*
sudo apt install gazebo
```

### Basic World Configuration

Create a world file to define your simulation environment:

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="humanoid_world">
    <!-- Physics engine configuration -->
    <physics type="ode">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
      <real_time_update_rate>1000.0</real_time_update_rate>
      <gravity>0 0 -9.8</gravity>
    </physics>

    <!-- Environment -->
    <include>
      <uri>model://ground_plane</uri>
    </include>

    <include>
      <uri>model://sun</uri>
    </include>

    <!-- Your humanoid robot will be spawned here -->
  </world>
</sdf>
```

## Gravity and Environmental Physics

### Gravity Configuration

Gravity is fundamental to humanoid robot simulation as it affects balance, locomotion, and interaction with the environment:

```xml
<gravity>0 0 -9.8</gravity>
```

For different planetary environments:
- Earth: `0 0 -9.8` m/s²
- Moon: `0 0 -1.62` m/s²
- Mars: `0 0 -3.71` m/s²

### Environmental Forces

Gazebo can simulate additional environmental forces:

```xml
<physics type="ode">
  <!-- Air resistance parameters -->
  <ode>
    <solver>
      <type>quick</type>
      <iters>10</iters>
      <sor>1.3</sor>
    </solver>
    <constraints>
      <cfm>0.0</cfm>
      <erp>0.2</erp>
      <contact_max_correcting_vel>100.0</contact_max_correcting_vel>
      <contact_surface_layer>0.001</contact_surface_layer>
    </constraints>
  </ode>
</physics>
```

## Collision Detection and Dynamics

### Collision Geometry

For humanoid robots, accurate collision geometry is crucial for stable simulation:

```xml
<link name="link_name">
  <!-- Visual properties for rendering -->
  <visual name="visual">
    <geometry>
      <mesh filename="package://robot_description/meshes/link_name.dae"/>
    </geometry>
  </visual>

  <!-- Collision properties for physics -->
  <collision name="collision">
    <geometry>
      <!-- Use simplified geometry for collision detection -->
      <cylinder radius="0.05" length="0.2"/>
    </geometry>
    <!-- Collision properties -->
    <surface>
      <friction>
        <ode>
          <mu>1.0</mu>
          <mu2>1.0</mu2>
        </ode>
      </friction>
      <contact>
        <ode>
          <kp>1e+16</kp>
          <kd>1e+13</kd>
        </ode>
      </contact>
    </surface>
  </collision>
</link>
```

### Joint Dynamics

Humanoid robots require precise joint dynamics for realistic movement:

```xml
<joint name="hip_joint" type="revolute">
  <parent>torso</parent>
  <child>thigh</child>
  <axis>
    <xyz>0 0 1</xyz>
    <limit>
      <lower>-1.57</lower>
      <upper>1.57</upper>
      <effort>100</effort>
      <velocity>3.14</velocity>
    </limit>
    <dynamics>
      <damping>0.1</damping>
      <friction>0.05</friction>
    </dynamics>
  </axis>
</joint>
```

## Gazebo Plugins for Humanoid Robots

### ros2_control Integration

Modern ROS 2 setups use ros2_control for hardware abstraction:

```xml
<gazebo>
  <plugin filename="libgazebo_ros2_control.so" name="gazebo_ros2_control">
    <parameters>$(find robot_description)/config/humanoid_control.yaml</parameters>
  </plugin>
</gazebo>
```

### Sensor Plugins

Add realistic sensor simulation:

```xml
<gazebo reference="head_camera">
  <sensor name="camera" type="camera">
    <camera>
      <horizontal_fov>1.047</horizontal_fov>
      <image>
        <width>640</width>
        <height>480</height>
        <format>R8G8B8</format>
      </image>
      <clip>
        <near>0.1</near>
        <far>10.0</far>
      </clip>
    </camera>
    <always_on>true</always_on>
    <update_rate>30</update_rate>
    <visualize>true</visualize>
  </sensor>
</gazebo>
```

## Practical Example: Humanoid Balance Simulation

Let's create a complete example that demonstrates physics simulation for humanoid balance:

### World File (humanoid_balance.world)

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="humanoid_balance">
    <!-- Physics configuration -->
    <physics type="ode">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
      <real_time_update_rate>1000.0</real_time_update_rate>
      <gravity>0 0 -9.8</gravity>
      <ode>
        <solver>
          <type>quick</type>
          <iters>100</iters>
          <sor>1.3</sor>
        </solver>
        <constraints>
          <cfm>0.0</cfm>
          <erp>0.2</erp>
          <contact_max_correcting_vel>100.0</contact_max_correcting_vel>
          <contact_surface_layer>0.001</contact_surface_layer>
        </constraints>
      </ode>
    </physics>

    <!-- Environment -->
    <include>
      <uri>model://ground_plane</uri>
    </include>

    <include>
      <uri>model://sun</uri>
    </include>

    <!-- Humanoid robot -->
    <include>
      <uri>model://simple_humanoid</uri>
      <pose>0 0 1 0 0 0</pose>
    </include>
  </world>
</sdf>
```

### Launch File for Simulation

```python
# launch/humanoid_gazebo.launch.py
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch.substitutions import PathJoinSubstitution
from launch_ros.actions import Node
from ament_index_python.packages import get_package_share_directory

def generate_launch_description():
    ld = LaunchDescription()

    # Launch Gazebo
    gazebo = IncludeLaunchDescription(
        PythonLaunchDescriptionSource([
            get_package_share_directory('gazebo_ros'),
            '/launch/gazebo.launch.py'
        ]),
        launch_arguments={
            'world': PathJoinSubstitution([
                get_package_share_directory('humanoid_description'),
                'worlds',
                'humanoid_balance.world'
            ])
        }.items()
    )

    # Robot state publisher
    robot_state_publisher = Node(
        package='robot_state_publisher',
        executable='robot_state_publisher',
        parameters=[{
            'robot_description': open(
                PathJoinSubstitution([
                    get_package_share_directory('humanoid_description'),
                    'urdf',
                    'humanoid.urdf'
                ])
            ).read()
        }]
    )

    # Add actions to launch description
    ld.add_action(gazebo)
    ld.add_action(robot_state_publisher)

    return ld
```

## Performance Optimization

### Simulation Parameters

For stable humanoid simulation, tune these parameters:

- **Max Step Size**: Smaller values (0.001) for stability, larger (0.01) for performance
- **Real-time Factor**: 1.0 for real-time, lower for more stable simulation
- **Solver Iterations**: Higher values for stability (50-200)
- **Contact Parameters**: Adjust kp (spring constant) and kd (damping) for realistic contacts

### Collision Optimization

For complex humanoid models:

1. Use simplified collision meshes
2. Reduce the number of collision elements where possible
3. Use appropriate primitive shapes (boxes, cylinders) instead of complex meshes
4. Implement multi-resolution collision checking

## Troubleshooting Common Issues

### Instability in Simulation

- Increase solver iterations
- Reduce max step size
- Adjust contact parameters (kp, kd)
- Check joint limits and dynamics

### Performance Issues

- Simplify collision geometry
- Reduce update rates for non-critical sensors
- Use appropriate physics engine for your use case
- Limit the number of contacts in the environment

## Exercises

1. Create a simple humanoid model with basic joint dynamics and test in Gazebo
2. Implement a balance controller that maintains the humanoid's upright position
3. Experiment with different physics engine parameters to observe stability differences
4. Add external forces to test the humanoid's response to disturbances