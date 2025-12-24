# ROS Interface Contract: Digital Twin Simulation

**Feature**: 002-digital-twin-simulation | **Date**: 2025-12-17 | **Plan**: [link to plan.md](../plan.md)

## Overview

This document specifies the ROS 2 interface contracts for the digital twin simulation system. These interfaces enable communication between the simulation components (Gazebo physics, Unity rendering, and sensor simulation) and external systems.

## Message Types

### Sensor Messages

#### LaserScan (sensor_msgs/msg/LaserScan)
```yaml
std_msgs/Header header:
  builtin_interfaces/Time stamp:
    int32 sec
    uint32 nanosec
  string frame_id
float32 angle_min: -2.356194496154785
float32 angle_max: 2.356194496154785
float32 angle_increment: 0.004366380628205836
float32 time_increment: 0.0
float32 scan_time: 0.0
float32 range_min: 0.1
float32 range_max: 30.0
float32[] ranges: # Array of distances
float32[] intensities: # Array of intensities
```

**Usage**: LiDAR sensor simulation data from both Gazebo and Unity
**Publishing Node**: DigitalTwinSensorSimulator
**Subscribing Nodes**: Perception algorithms, mapping systems
**Frequency**: 5-20 Hz depending on sensor configuration

#### Image (sensor_msgs/msg/Image)
```yaml
std_msgs/Header header:
  builtin_interfaces/Time stamp:
    int32 sec
    uint32 nanosec
  string frame_id
uint32 height: 480
uint32 width: 640
string encoding: "rgb8" or "mono8" or "32FC1" for depth
uint8 is_bigendian: 0
uint32 step: width * bytes_per_pixel
uint8[] data: # Image data array
```

**Usage**: Camera and depth sensor simulation
**Publishing Node**: DigitalTwinCameraSimulator
**Subscribing Nodes**: Computer vision algorithms, visualization
**Frequency**: 15-30 Hz for RGB, 10-15 Hz for depth

#### Imu (sensor_msgs/msg/Imu)
```yaml
std_msgs/Header header:
  builtin_interfaces/Time stamp:
    int32 sec
    uint32 nanosec
  string frame_id
geometry_msgs/Quaternion orientation:
  float64 x
  float64 y
  float64 z
  float64 w
float64[9] orientation_covariance: # 3x3 covariance matrix
geometry_msgs/Vector3 angular_velocity:
  float64 x
  float64 y
  float64 z
float64[9] angular_velocity_covariance: # 3x3 covariance matrix
geometry_msgs/Vector3 linear_acceleration:
  float64 x
  float64 y
  float64 z
float64[9] linear_acceleration_covariance: # 3x3 covariance matrix
```

**Usage**: IMU sensor simulation with realistic noise models
**Publishing Node**: DigitalTwinIMUSimulator
**Subscribing Nodes**: State estimation, control systems
**Frequency**: 100-200 Hz

### Robot Control Messages

#### JointState (sensor_msgs/msg/JointState)
```yaml
std_msgs/Header header:
  builtin_interfaces/Time stamp:
    int32 sec
    uint32 nanosec
  string frame_id
string[] name: # Joint names
float64[] position: # Joint positions [rad]
float64[] velocity: # Joint velocities [rad/s]
float64[] effort: # Joint efforts [Nm]
```

**Usage**: Joint state reporting from digital twin simulation
**Publishing Node**: DigitalTwinRobotStatePublisher
**Subscribing Nodes**: Visualization, control systems
**Frequency**: 50-100 Hz

#### Twist (geometry_msgs/msg/Twist)
```yaml
geometry_msgs/Vector3 linear:
  float64 x: # Linear velocity in x direction [m/s]
  float64 y: # Linear velocity in y direction [m/s]
  float64 z: # Linear velocity in z direction [m/s]
geometry_msgs/Vector3 angular:
  float64 x: # Angular velocity around x axis [rad/s]
  float64 y: # Angular velocity around y axis [rad/s]
  float64 z: # Angular velocity around z axis [rad/s]
```

**Usage**: Velocity commands for robot base motion
**Publishing Node**: Robot controllers, teleoperation interfaces
**Subscribing Nodes**: Digital twin simulation controllers
**Frequency**: 10-50 Hz

## Service Interfaces

### GetModelState (gazebo_msgs/srv/GetModelState)
```yaml
string model_name
string relative_entity_name
---
gazebo_msgs/ModelState model_state
bool success
string status_message
```

**Usage**: Query the state of a model in the simulation
**Server Node**: Gazebo simulation server
**Client Nodes**: State monitoring and validation systems

### SetModelState (gazebo_msgs/srv/SetModelState)
```yaml
gazebo_msgs/ModelState model_state
---
bool success
string status_message
```

**Usage**: Set the state of a model in the simulation (for testing)
**Server Node**: Gazebo simulation server
**Client Nodes**: Testing and validation systems

## Action Interfaces

### FollowJointTrajectory (control_msgs/action/FollowJointTrajectory)
```yaml
# Goal
trajectory_msgs/JointTrajectory trajectory
control_msgs/JointTolerance[] path_tolerance
control_msgs/JointTolerance[] goal_tolerance
builtin_interfaces/Duration goal_time_tolerance

# Result
control_msgs/FollowJointTrajectory_Result
  int8 error_code
  string error_string

# Feedback
control_msgs/FollowJointTrajectory_Feedback
  trajectory_msgs/JointTrajectoryPoint desired
  trajectory_msgs/JointTrajectoryPoint actual
  trajectory_msgs/JointTrajectoryPoint error
```

**Usage**: Send joint trajectory commands to the simulated robot
**Server Node**: Digital twin robot controller
**Client Nodes**: Motion planning systems

## Topic Namespaces

### Sensor Topics
- `/digital_twin/sensors/lidar/scan` - LiDAR data
- `/digital_twin/sensors/camera/rgb/image_raw` - RGB camera data
- `/digital_twin/sensors/camera/depth/image_raw` - Depth camera data
- `/digital_twin/sensors/imu/data` - IMU data
- `/digital_twin/sensors/odom` - Odometry data

### Control Topics
- `/digital_twin/joint_states` - Current joint states
- `/digital_twin/cmd_vel` - Velocity commands
- `/digital_twin/joint_group_position_controller/commands` - Joint position commands

### TF Frames
- `world` - World coordinate frame
- `base_link` - Robot base frame
- `sensor_frame` - Individual sensor frames
- `camera_rgb_optical_frame` - Camera optical frame
- `imu_link` - IMU sensor frame

## Quality of Service (QoS) Settings

### Sensor Data (High Frequency)
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last
- **Depth**: 1
- **Deadline**: None
- **Lifespan**: None

### Control Commands (Medium Frequency)
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last
- **Depth**: 10
- **Deadline**: None
- **Lifespan**: None

### State Information (Medium Frequency)
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last
- **Depth**: 1
- **Deadline**: None
- **Lifespan**: None

## Validation Criteria

### Performance Requirements
- **Latency**: Sensor data delivery < 10ms
- **Throughput**: Support up to 1000 Hz message rate
- **Jitter**: < 1ms variation in message timing
- **Reliability**: > 99.9% message delivery rate

### Data Quality Requirements
- **Accuracy**: Simulated sensor data matches configured noise models
- **Consistency**: Synchronized timestamps across all sensors
- **Range**: Data values within specified physical limits
- **Units**: All measurements in standard SI units

### Interface Compliance
- **Backward Compatibility**: Maintain compatibility with ROS 2 Humble
- **Standard Types**: Use only standard ROS message types where possible
- **Documentation**: All interfaces fully documented with examples
- **Validation**: Automated tests for message format compliance
```