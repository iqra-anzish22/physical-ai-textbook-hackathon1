---
id: ros2-fundamentals
title: ROS 2 Fundamentals for Physical AI
sidebar_label: ROS 2 Fundamentals
---

## Learning Objectives

- Understand the core architecture of ROS 2
- Learn about nodes, topics, and services
- Grasp the role of ROS 2 as middleware in embodied intelligence
- Create simple publisher/subscriber nodes
- Distinguish between topics and services

## Introduction to ROS 2 Architecture

ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It's a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.

### What is ROS 2?

ROS 2 is the next generation of the Robot Operating System, designed to address the limitations of the original ROS while maintaining its core principles. It provides:

- A distributed system for communication between processes
- Tools for debugging, testing, and visualizing robot systems
- A package management system for sharing code
- Hardware abstraction for various sensors and actuators

### The Robotic Nervous System

Think of ROS 2 as the "nervous system" of a robot. Just as the nervous system connects sensory organs (eyes, ears, touch) to the brain and motor systems (muscles), ROS 2 connects sensors, AI algorithms, and actuators in a robot system. This allows AI cognition to be effectively connected to robot control.

## Nodes

In ROS 2, a node is an executable that uses ROS 2 to communicate with other nodes. Nodes are the fundamental building blocks of a ROS 2 program. Each node typically handles a specific task in the robot's operation.

### Node Lifecycle

Nodes in ROS 2 have a well-defined lifecycle:

1. **Unconfigured**: Initial state after creation
2. **Inactive**: Configured but not executing
3. **Active**: Running and processing callbacks
4. **Finalized**: Shutting down

### Creating a Node

Here's a simple example of a ROS 2 node:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalNode(Node):

    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalNode()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Topics

Topics are named buses over which nodes exchange messages. ROS 2 uses a publish/subscribe messaging model where nodes can publish messages to a topic and subscribe to topics to receive messages.

### Key Characteristics of Topics

- **Asynchronous communication**: Publishers and subscribers don't need to be synchronized
- **Broadcast-style (one-to-many)**: One publisher can send to many subscribers
- **Data-driven**: Messages flow when data changes
- **Type-safe**: Messages must match a predefined type

### Topic Communication Pattern

```
[Publisher Node] ----> [Topic: /sensor_data] ----> [Subscriber Node 1]
                      [Topic: /sensor_data] ----> [Subscriber Node 2]
                      [Topic: /sensor_data] ----> [Subscriber Node 3]
```

## Services

Services provide a request/reply communication pattern. A service client sends a request message to a service server and waits for a response.

### Key Characteristics of Services

- **Synchronous communication**: Client waits for response
- **One-to-one interaction**: One client communicates with one server
- **Request-response pattern**: Client sends request, server sends response
- **Type-safe**: Both request and response types are predefined

### Service Communication Pattern

```
[Client Node] ---- Request ----> [Service Server Node]
[Client Node] <--- Response ---- [Service Server Node]
```

## The Role of ROS 2 as Middleware

ROS 2 serves as middleware in embodied intelligence systems, meaning it sits between the AI algorithms and the robot hardware. This provides several benefits:

- **Abstraction**: AI developers don't need to worry about low-level hardware details
- **Modularity**: Different components can be developed and tested independently
- **Reusability**: Components can be reused across different robot platforms
- **Scalability**: Systems can be expanded with new sensors and actuators

## Practical Example: Understanding Topics vs Services

### Topics (Asynchronous, Broadcast)
```python
# Publisher
publisher = node.create_publisher(String, 'robot_status', 10)
msg = String()
msg.data = 'Robot is operational'
publisher.publish(msg)

# Multiple subscribers can listen
subscriber1 = node.create_subscription(String, 'robot_status', callback1, 10)
subscriber2 = node.create_subscription(String, 'robot_status', callback2, 10)
```

### Services (Synchronous, Request/Response)
```python
# Service Server
srv = node.create_service(AddTwoInts, 'add_two_ints', add_two_ints_callback)

def add_two_ints_callback(request, response):
    response.sum = request.a + request.b
    return response

# Service Client
client = node.create_client(AddTwoInts, 'add_two_ints')
request = AddTwoInts.Request()
request.a = 2
request.b = 3
future = client.call_async(request)
```

## Exercises

1. Create a simple publisher node that publishes "Hello World" messages to a topic
2. Create a subscriber node that listens to the topic and logs the received messages
3. Create a service server and client that perform a simple calculation
4. Implement a node that acts as both a publisher and subscriber

## Assessment Questions

1. What is the main difference between topics and services in ROS 2?
2. Explain how ROS 2 serves as middleware connecting AI cognition to robot control.
3. Describe the publish-subscribe communication pattern and give an example of when it would be appropriate.
4. What are the advantages of using ROS 2 as middleware in embodied intelligence systems?