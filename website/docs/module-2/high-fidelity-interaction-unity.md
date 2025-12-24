---
id: high-fidelity-interaction-unity
title: High-Fidelity Interaction with Unity
sidebar_label: High-Fidelity Interaction with Unity
---

# High-Fidelity Interaction with Unity

## Learning Objectives

- Understand Unity's role in creating high-fidelity digital twins for robotics
- Implement realistic rendering and visualization for humanoid robots
- Create intuitive human-robot interaction interfaces
- Integrate Unity with ROS 2 for bidirectional communication

## Introduction to Unity for Robotics

Unity has emerged as a leading platform for creating high-fidelity digital twins in robotics due to its powerful rendering capabilities, physics simulation, and extensive asset ecosystem. For humanoid robotics, Unity provides photorealistic visualization that can simulate real-world lighting, textures, and environmental conditions.

The Unity Robotics Hub provides essential tools for bridging Unity and ROS 2, including the ROS-TCP-Connector and sample projects that demonstrate best practices for robot simulation and visualization.

## Unity Robotics Setup

### Installation Requirements

1. **Unity Hub**: Download from unity.com to manage Unity installations
2. **Unity Editor**: Version 2021.3 LTS or later recommended
3. **Unity Robotics Hub**: Contains ROS integration packages
4. **ROS 2 Bridge**: For communication between Unity and ROS 2

### Unity ROS TCP Connector

The Unity ROS TCP Connector enables communication between Unity and ROS 2:

```csharp
using Unity.Robotics.ROSTCPConnector;

public class RobotController : MonoBehaviour
{
    ROSConnection ros;

    void Start()
    {
        ros = ROSConnection.instance;

        // Subscribe to ROS topics
        ros.Subscribe<JointStateMsg>("joint_states", OnJointStateReceived);

        // Publish to ROS topics
        InvokeRepeating("SendRobotCommand", 0.0f, 0.1f);
    }

    void OnJointStateReceived(JointStateMsg jointState)
    {
        // Update robot visualization based on joint states
        UpdateRobotPose(jointState.position);
    }

    void SendRobotCommand()
    {
        // Send commands to ROS
        ros.Send("cmd_vel", new TwistMsg());
    }
}
```

## Creating Realistic Robot Models

### Importing Robot Models

Unity supports various 3D model formats (FBX, OBJ, DAE) that can be exported from CAD software or converted from URDF:

```csharp
public class RobotModelLoader : MonoBehaviour
{
    public string robotUrdfPath;

    void Start()
    {
        LoadRobotModel();
    }

    void LoadRobotModel()
    {
        // Load robot model from URDF or other formats
        // Apply materials and textures for realistic appearance
        // Set up joint constraints for accurate kinematics
    }
}
```

### Material and Texture Optimization

For photorealistic rendering:

1. **PBR Materials**: Use Physically Based Rendering materials for realistic lighting
2. **High-Resolution Textures**: Apply 4K textures for detailed robot surfaces
3. **Normal Maps**: Add surface detail without increasing polygon count
4. **Specular Maps**: Control reflectivity and shininess properties

### Lighting and Environment

Unity's lighting system can simulate various environmental conditions:

```csharp
public class EnvironmentLighting : MonoBehaviour
{
    public Light sunLight;
    public Gradient dayNightCycle;

    void Update()
    {
        // Simulate day/night cycles
        // Adjust lighting based on time of day
        // Apply realistic shadows and reflections
    }
}
```

## Human-Robot Interaction Interfaces

### UI Design for Robot Control

Create intuitive interfaces for human-robot interaction:

```csharp
using UnityEngine.UI;
using Unity.Robotics.ROSTCPConnector.ROSGeometry;

public class RobotControlPanel : MonoBehaviour
{
    public Slider linearVelocitySlider;
    public Slider angularVelocitySlider;
    public Button emergencyStopButton;
    public Text robotStatusText;

    void Start()
    {
        linearVelocitySlider.onValueChanged.AddListener(OnLinearVelocityChanged);
        angularVelocitySlider.onValueChanged.AddListener(OnAngularVelocityChanged);
        emergencyStopButton.onClick.AddListener(OnEmergencyStop);
    }

    void OnLinearVelocityChanged(float value)
    {
        // Send velocity command to robot
        var twist = new TwistMsg();
        twist.linear = new Vector3Msg { x = value };
        ROSConnection.instance.Send("cmd_vel", twist);
    }

    void OnAngularVelocityChanged(float value)
    {
        // Send angular velocity command
        var twist = new TwistMsg();
        twist.angular = new Vector3Msg { z = value };
        ROSConnection.instance.Send("cmd_vel", twist);
    }

    void OnEmergencyStop()
    {
        // Send emergency stop command
        var twist = new TwistMsg();
        twist.linear = new Vector3Msg { x = 0, y = 0, z = 0 };
        twist.angular = new Vector3Msg { x = 0, y = 0, z = 0 };
        ROSConnection.instance.Send("cmd_vel", twist);
    }
}
```

### VR/AR Integration

For immersive human-robot interaction:

```csharp
using UnityEngine.XR;
using UnityEngine.XR.ARFoundation;

public class VRInteraction : MonoBehaviour
{
    public GameObject robotPrefab;
    public Camera vrCamera;

    void Update()
    {
        if (Input.GetButtonDown("Fire1")) // Trigger pressed
        {
            // Raycast from VR controller to interact with robot
            RaycastHit hit;
            if (Physics.Raycast(vrCamera.transform.position, vrCamera.transform.forward, out hit))
            {
                if (hit.collider.CompareTag("RobotPart"))
                {
                    // Handle robot interaction in VR
                    HandleRobotInteraction(hit.collider.gameObject);
                }
            }
        }
    }

    void HandleRobotInteraction(GameObject robotPart)
    {
        // Send ROS command based on VR interaction
        // Update robot state in Unity
        // Provide haptic feedback
    }
}
```

## Sensor Simulation in Unity

### Camera Simulation

Unity can simulate various camera sensors:

```csharp
public class CameraSensor : MonoBehaviour
{
    public Camera unityCamera;
    public int imageWidth = 640;
    public int imageHeight = 480;
    public float fov = 60f;

    RenderTexture renderTexture;
    Texture2D texture2D;

    void Start()
    {
        SetupCamera();
    }

    void SetupCamera()
    {
        renderTexture = new RenderTexture(imageWidth, imageHeight, 24);
        unityCamera.targetTexture = renderTexture;
        unityCamera.fieldOfView = fov;

        texture2D = new Texture2D(imageWidth, imageHeight, TextureFormat.RGB24, false);
    }

    void Update()
    {
        if (Time.frameCount % 30 == 0) // Send image every 30 frames
        {
            SendCameraImage();
        }
    }

    void SendCameraImage()
    {
        // Capture image from Unity camera
        RenderTexture.active = renderTexture;
        texture2D.ReadPixels(new Rect(0, 0, imageWidth, imageHeight), 0, 0);
        texture2D.Apply();

        // Convert to ROS image format and send
        byte[] imageBytes = texture2D.EncodeToJPG();
        // Send via ROS TCP connector
    }
}
```

### LiDAR Simulation

Simulate LiDAR sensors using Unity's raycasting system:

```csharp
public class LidarSensor : MonoBehaviour
{
    public int numberOfRays = 360;
    public float maxRange = 10f;
    public float minRange = 0.1f;
    public float scanFrequency = 10f; // Hz

    void Update()
    {
        if (Time.time % (1f / scanFrequency) < Time.deltaTime)
        {
            PerformLidarScan();
        }
    }

    void PerformLidarScan()
    {
        float[] ranges = new float[numberOfRays];
        float angleStep = 360f / numberOfRays;

        for (int i = 0; i < numberOfRays; i++)
        {
            float angle = i * angleStep * Mathf.Deg2Rad;
            Vector3 direction = new Vector3(
                Mathf.Cos(angle),
                0,
                Mathf.Sin(angle)
            );

            RaycastHit hit;
            if (Physics.Raycast(transform.position, direction, out hit, maxRange))
            {
                ranges[i] = hit.distance;
            }
            else
            {
                ranges[i] = maxRange;
            }
        }

        // Send ranges to ROS as LaserScan message
        SendLidarData(ranges);
    }

    void SendLidarData(float[] ranges)
    {
        // Format and send LaserScan message via ROS TCP connector
    }
}
```

## Unity-ROS 2 Integration Patterns

### Publisher-Subscriber Pattern

Implement ROS communication patterns in Unity:

```csharp
public class UnityRobotBridge : MonoBehaviour
{
    private ROSConnection ros;

    void Start()
    {
        ros = ROSConnection.instance;

        // Publishers
        InvokeRepeating("PublishRobotState", 0f, 0.1f);

        // Subscribers
        ros.Subscribe<TwistMsg>("cmd_vel", OnVelocityCommand);
        ros.Subscribe<JointStateMsg>("joint_commands", OnJointCommand);
    }

    void PublishRobotState()
    {
        // Publish current robot state
        var jointState = new JointStateMsg();
        // Populate joint state data
        ros.Send("joint_states", jointState);
    }

    void OnVelocityCommand(TwistMsg cmd)
    {
        // Handle velocity command
        ApplyVelocityCommand(cmd);
    }

    void OnJointCommand(JointStateMsg cmd)
    {
        // Handle joint position commands
        ApplyJointCommands(cmd);
    }
}
```

### Service Calls

Implement ROS service calls for synchronous operations:

```csharp
public class UnityRobotServices : MonoBehaviour
{
    public void CallRobotService(string serviceName, object request)
    {
        // Send service request and wait for response
        ros.SendServiceMessage<RequestType, ResponseType>(
            serviceName,
            request,
            OnServiceResponse
        );
    }

    void OnServiceResponse(ResponseType response)
    {
        // Handle service response
        ProcessServiceResponse(response);
    }
}
```

## Performance Optimization

### Rendering Optimization

For real-time performance with humanoid robots:

1. **Level of Detail (LOD)**: Use different model complexities based on distance
2. **Occlusion Culling**: Hide objects not visible to the camera
3. **Texture Streaming**: Load textures on-demand
4. **Shader Optimization**: Use efficient shaders for robot materials

### Physics Optimization

1. **Simplified Collision Meshes**: Use simpler meshes for physics calculations
2. **Fixed Timestep**: Maintain consistent physics updates
3. **Joint Limit Optimization**: Use efficient joint constraint solving
4. **Batch Processing**: Process multiple robot parts together

## Practical Example: Unity-ROS Integration

### Complete Robot Visualization System

```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;
using Unity.Robotics.ROSTCPConnector.ROSGeometry;

[RequireComponent(typeof(ArticulationBody))]
public class UnityHumanoidRobot : MonoBehaviour
{
    [Header("ROS Connection")]
    public string rosTopicPrefix = "humanoid_robot";

    [Header("Joint Mapping")]
    public ArticulationBody[] joints;
    public string[] jointNames;

    private ROSConnection ros;
    private float lastUpdateTime;

    void Start()
    {
        ros = ROSConnection.instance;

        // Subscribe to joint commands
        ros.Subscribe<JointStateMsg>(
            rosTopicPrefix + "/joint_commands",
            OnJointCommandsReceived
        );

        // Publish joint states
        InvokeRepeating("PublishJointStates", 0f, 0.05f); // 20 Hz
    }

    void OnJointCommandsReceived(JointStateMsg jointCmd)
    {
        for (int i = 0; i < jointNames.Length; i++)
        {
            int jointIndex = Array.IndexOf(jointCmd.name, jointNames[i]);
            if (jointIndex >= 0 && jointIndex < jointCmd.position.Count)
            {
                // Apply joint position command
                ArticulationDrive drive = joints[i].jointDrive;
                drive.target = jointCmd.position[jointIndex];
                joints[i].jointDrive = drive;
            }
        }
    }

    void PublishJointStates()
    {
        JointStateMsg jointState = new JointStateMsg();
        jointState.name = new List<string>(jointNames);
        jointState.position = new List<double>();
        jointState.velocity = new List<double>();
        jointState.effort = new List<double>();

        foreach (var joint in joints)
        {
            jointState.position.Add(joint.jointPosition[0]);
            jointState.velocity.Add(joint.jointVelocity[0]);
            jointState.effort.Add(joint.jointForce[0]);
        }

        jointState.header = new std_msgs.HeaderMsg();
        jointState.header.stamp = new builtin_interfaces.TimeMsg();
        jointState.header.stamp.sec = (int)Time.time;
        jointState.header.stamp.nanosec = (uint)((Time.time % 1) * 1e9);

        ros.Send(rosTopicPrefix + "/joint_states", jointState);
    }
}
```

## Troubleshooting Common Issues

### Connection Issues

- Verify ROS 2 bridge is running
- Check network connectivity between Unity and ROS
- Confirm correct topic/service names
- Verify message type compatibility

### Performance Issues

- Reduce polygon count for real-time rendering
- Use object pooling for frequently instantiated objects
- Optimize shader complexity
- Limit update frequency for non-critical systems

## Exercises

1. Create a Unity scene with a humanoid robot model and connect it to ROS 2
2. Implement a basic control interface for moving the robot in Unity
3. Simulate camera and LiDAR sensors and verify data transmission to ROS
4. Create a VR interaction system for controlling the humanoid robot