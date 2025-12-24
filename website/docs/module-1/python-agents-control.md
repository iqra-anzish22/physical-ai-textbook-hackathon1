---
id: python-agents-control
title: Python Agents to Robot Control (rclpy)
sidebar_label: Python Agents Control
---

## Learning Objectives

- Understand how to create Python agents using rclpy
- Learn to interface with robot sensors and actuators
- Link AI decision-making logic to robot control systems
- Implement communication with simulated robot systems
- Understand ROS 2 client libraries for Python

## Introduction to rclpy

rclpy is the Python client library for ROS 2. It provides the standard interface for Python programs to interact with ROS 2. Using rclpy, you can create nodes, publish and subscribe to topics, and provide and call services.

### Setting up a Python Node

To create a Python node using rclpy, you need to:

1. Import the necessary modules
2. Initialize the ROS 2 client library
3. Create a node
4. Spin the node to process callbacks
5. Shutdown when done

## ROS 2 Python Nodes

ROS 2 Python nodes are Python programs that use rclpy to interact with the ROS 2 ecosystem. They can communicate with other nodes, access sensors and actuators, and perform computations.

### Key Components of a Python Node

1. **Node Class**: Inherits from `rclpy.node.Node`
2. **Publishers**: Send messages to topics
3. **Subscribers**: Receive messages from topics
4. **Services**: Provide request/response functionality
5. **Timers**: Execute callbacks at regular intervals

## Linking AI Logic to Sensors and Actuators

The core concept of connecting AI to robot control involves:

1. **Sensing**: Subscribing to sensor topics to receive data from the robot's environment
2. **Processing**: Applying AI algorithms to interpret sensor data and make decisions
3. **Acting**: Publishing commands to actuator topics to control the robot's behavior

### Sensor Integration

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan, Image, Imu
from geometry_msgs.msg import Twist

class AIAgent(Node):
    def __init__(self):
        super().__init__('ai_agent')

        # Subscribe to various sensors
        self.laser_sub = self.create_subscription(
            LaserScan, '/scan', self.laser_callback, 10)
        self.camera_sub = self.create_subscription(
            Image, '/camera/image_raw', self.camera_callback, 10)
        self.imu_sub = self.create_subscription(
            Imu, '/imu/data', self.imu_callback, 10)

        # Publisher for velocity commands
        self.cmd_pub = self.create_publisher(Twist, '/cmd_vel', 10)

        self.get_logger().info('AI Agent initialized')

    def laser_callback(self, msg):
        # Process laser scan data
        self.get_logger().info(f'Laser scan received: {len(msg.ranges)} points')

    def camera_callback(self, msg):
        # Process camera data
        self.get_logger().info(f'Camera image received: {msg.width}x{msg.height}')

    def imu_callback(self, msg):
        # Process IMU data
        self.get_logger().info(f'IMU orientation: {msg.orientation}')

def main(args=None):
    rclpy.init(args=args)
    ai_agent = AIAgent()

    try:
        rclpy.spin(ai_agent)
    except KeyboardInterrupt:
        pass
    finally:
        ai_agent.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Practical Example: AI-Driven Robot Control

Here's a comprehensive example that demonstrates how to connect AI logic to robot control:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist
from nav_msgs.msg import Odometry
import numpy as np
from collections import deque

class AIDrivenController(Node):
    def __init__(self):
        super().__init__('ai_driven_controller')

        # Subscriptions
        self.scan_sub = self.create_subscription(
            LaserScan, '/scan', self.scan_callback, 10)
        self.odom_sub = self.create_subscription(
            Odometry, '/odom', self.odom_callback, 10)

        # Publisher
        self.cmd_pub = self.create_publisher(Twist, '/cmd_vel', 10)

        # Robot state
        self.scan_data = None
        self.position = None
        self.orientation = None

        # AI state
        self.safety_threshold = 0.5  # meters
        self.forward_speed = 0.3
        self.rotation_speed = 0.5
        self.goal_x = 5.0
        self.goal_y = 5.0

        # AI history for decision making
        self.command_history = deque(maxlen=10)

        self.get_logger().info('AI-Driven Controller initialized')

    def scan_callback(self, msg):
        self.scan_data = np.array(msg.ranges)
        # Remove invalid measurements
        self.scan_data = self.scan_data[~np.isnan(self.scan_data)]

        # Process sensor data and make AI decision
        cmd = self.ai_decision_algorithm()
        if cmd is not None:
            self.cmd_pub.publish(cmd)
            self.command_history.append(cmd)

    def odom_callback(self, msg):
        self.position = msg.pose.pose.position
        self.orientation = msg.pose.pose.orientation

    def ai_decision_algorithm(self):
        if self.scan_data is None or len(self.scan_data) == 0:
            return None

        # Find minimum distance to obstacles
        min_distance = np.min(self.scan_data) if len(self.scan_data) > 0 else float('inf')

        cmd = Twist()

        # Safety behavior: stop if too close to obstacles
        if min_distance < self.safety_threshold:
            cmd.linear.x = 0.0
            cmd.angular.z = self.rotation_speed  # Turn to avoid obstacle
            return cmd

        # Navigation behavior: move toward goal
        cmd.linear.x = self.forward_speed
        cmd.angular.z = 0.1  # Small adjustment toward goal

        # Add more sophisticated AI logic here
        # For example: potential fields, A* planning, neural networks, etc.

        return cmd

def main(args=None):
    rclpy.init(args=args)
    controller = AIDrivenController()

    try:
        rclpy.spin(controller)
    except KeyboardInterrupt:
        pass
    finally:
        controller.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## ROS 2 Client Libraries for Python

ROS 2 provides several Python client libraries that facilitate different aspects of robot programming:

- **rclpy**: Core Python client library for ROS 2
- **rclpy.qos**: Quality of Service settings for publishers and subscribers
- **rclpy.action**: Action client and server functionality
- **rclpy.time**: Time and duration utilities

### Quality of Service (QoS) Settings

```python
from rclpy.qos import QoSProfile, QoSDurabilityPolicy, QoSHistoryPolicy, QoSReliabilityPolicy

# Create a custom QoS profile for sensor data
sensor_qos = QoSProfile(
    depth=10,
    history=QoSHistoryPolicy.KEEP_LAST,
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    durability=QoSDurabilityPolicy.VOLATILE
)

# Use it when creating a subscription
self.sensor_sub = self.create_subscription(
    LaserScan, '/scan', self.scan_callback, sensor_qos)
```

## Step-by-Step Tutorial: Basic AI-Robot Integration

Here's a complete step-by-step tutorial for integrating basic AI with robot control:

### Step 1: Create the Node Structure

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist

class BasicAIController(Node):
    def __init__(self):
        super().__init__('basic_ai_controller')

        # Create publisher and subscriber
        self.cmd_publisher = self.create_publisher(Twist, '/cmd_vel', 10)
        self.scan_subscriber = self.create_subscription(
            LaserScan, '/scan', self.scan_callback, 10)

        self.get_logger().info('Basic AI Controller started')
```

### Step 2: Implement the AI Logic

```python
    def scan_callback(self, msg):
        # Simple AI: avoid obstacles and move forward
        min_distance = min([r for r in msg.ranges if not np.isnan(r)])

        cmd = Twist()
        if min_distance < 0.5:  # Obstacle detected
            cmd.linear.x = 0.0
            cmd.angular.z = 0.5  # Turn
        else:
            cmd.linear.x = 0.3  # Move forward
            cmd.angular.z = 0.0

        self.cmd_publisher.publish(cmd)
```

### Step 3: Complete the Node

```python
def main(args=None):
    rclpy.init(args=args)
    ai_controller = BasicAIController()

    try:
        rclpy.spin(ai_controller)
    except KeyboardInterrupt:
        pass
    finally:
        ai_controller.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Exercises

1. Create a Python node that subscribes to a camera topic and processes the images using OpenCV
2. Implement a simple AI algorithm that controls a robot to follow a wall using sensor data
3. Create a node that publishes velocity commands based on a path planning algorithm
4. Implement a behavior that demonstrates the integration of sensor data processing and motor control

## Assessment Questions

1. Explain how rclpy enables Python agents to interact with ROS 2.
2. Describe the process of linking AI decision-making logic to robot control systems.
3. What are the key differences between using sensors and actuators in ROS 2?
4. How would you implement a more sophisticated AI algorithm for robot navigation?