---
id: sensor-simulation
title: Sensor Simulation
sidebar_label: Sensor Simulation
---

# Sensor Simulation

## Learning Objectives

- Understand the principles of sensor simulation for digital twins
- Implement realistic LiDAR, depth camera, and IMU simulations
- Configure sensor parameters to match real hardware specifications
- Validate sensor data quality and accuracy in simulation

## Introduction to Sensor Simulation

Sensor simulation is a critical component of digital twin systems, providing realistic data streams that mirror the behavior of physical sensors. For humanoid robotics, accurate sensor simulation enables comprehensive testing of perception algorithms, navigation systems, and control strategies before deployment on real hardware.

The quality of sensor simulation directly impacts the transferability of algorithms from simulation to reality. Well-modeled sensors with appropriate noise characteristics, latency, and limitations help ensure that systems developed in simulation perform reliably when deployed on physical robots.

## LiDAR Simulation

### Principles of LiDAR Simulation

LiDAR (Light Detection and Ranging) sensors are essential for humanoid robots, providing accurate 3D environmental data for navigation, mapping, and obstacle detection. Simulating LiDAR requires modeling:

- **Beam characteristics**: Range, resolution, field of view
- **Noise models**: Measurement uncertainty and systematic errors
- **Environmental factors**: Reflection properties, atmospheric conditions
- **Dynamic effects**: Motion distortion, occlusion

### Unity LiDAR Implementation

```csharp
using UnityEngine;
using System.Collections.Generic;

public class UnityLidarSimulator : MonoBehaviour
{
    [Header("Lidar Configuration")]
    public int verticalBeams = 16;
    public int horizontalBeams = 180;
    public float verticalFOV = 30f; // degrees
    public float horizontalFOV = 360f; // degrees
    public float maxRange = 20f;
    public float minRange = 0.1f;
    public float scanFrequency = 10f; // Hz

    [Header("Noise Parameters")]
    public float rangeNoiseStdDev = 0.02f; // meters
    public float angularNoiseStdDev = 0.001f; // radians

    private RaycastHit[][] scanData;
    private float lastScanTime;
    private List<float> ranges;
    private List<float> intensities;

    void Start()
    {
        InitializeLidar();
    }

    void InitializeLidar()
    {
        scanData = new RaycastHit[horizontalBeams][];
        for (int i = 0; i < horizontalBeams; i++)
        {
            scanData[i] = new RaycastHit[verticalBeams];
        }

        ranges = new List<float>(horizontalBeams * verticalBeams);
        intensities = new List<float>(horizontalBeams * verticalBeams);
    }

    void Update()
    {
        if (Time.time - lastScanTime >= 1f / scanFrequency)
        {
            PerformLidarScan();
            lastScanTime = Time.time;
        }
    }

    void PerformLidarScan()
    {
        ranges.Clear();
        intensities.Clear();

        float verticalAngleStep = verticalFOV / verticalBeams;
        float horizontalAngleStep = horizontalFOV / horizontalBeams;

        for (int h = 0; h < horizontalBeams; h++)
        {
            for (int v = 0; v < verticalBeams; v++)
            {
                float hAngle = (h - horizontalBeams / 2) * horizontalAngleStep * Mathf.Deg2Rad;
                float vAngle = (v - verticalBeams / 2) * verticalAngleStep * Mathf.Deg2Rad;

                Vector3 direction = CalculateLidarDirection(hAngle, vAngle);

                // Add angular noise
                direction = AddAngularNoise(direction, angularNoiseStdDev);

                RaycastHit hit;
                if (Physics.Raycast(transform.position, direction, out hit, maxRange))
                {
                    float range = hit.distance;

                    // Add range noise
                    range = AddRangeNoise(range, rangeNoiseStdDev);

                    ranges.Add(range);
                    intensities.Add(CalculateIntensity(hit));
                }
                else
                {
                    ranges.Add(maxRange);
                    intensities.Add(0f);
                }
            }
        }

        PublishLidarData();
    }

    Vector3 CalculateLidarDirection(float hAngle, float vAngle)
    {
        // Convert spherical coordinates to Cartesian
        Vector3 direction = new Vector3(
            Mathf.Cos(vAngle) * Mathf.Cos(hAngle),
            Mathf.Sin(vAngle),
            Mathf.Cos(vAngle) * Mathf.Sin(hAngle)
        );

        return transform.TransformDirection(direction);
    }

    Vector3 AddAngularNoise(Vector3 direction, float noiseStdDev)
    {
        Vector3 noise = new Vector3(
            Random.NormalSample(0, noiseStdDev),
            Random.NormalSample(0, noiseStdDev),
            Random.NormalSample(0, noiseStdDev)
        );
        return (direction + noise).normalized;
    }

    float AddRangeNoise(float range, float noiseStdDev)
    {
        return Mathf.Max(minRange, range + Random.NormalSample(0, noiseStdDev));
    }

    float CalculateIntensity(RaycastHit hit)
    {
        // Simulate intensity based on surface properties
        // This is a simplified model - real LiDAR intensity depends on
        // material reflectivity, angle of incidence, etc.
        float baseIntensity = 100f;
        float distanceFactor = Mathf.Clamp01(1f - (hit.distance / maxRange));
        return baseIntensity * distanceFactor;
    }

    void PublishLidarData()
    {
        // Format and publish LaserScan message via ROS TCP connector
        var laserScan = new sensor_msgs.LaserScanMsg();
        laserScan.header = new std_msgs.HeaderMsg();
        laserScan.header.stamp = new builtin_interfaces.TimeMsg();
        laserScan.header.stamp.sec = (int)Time.time;
        laserScan.header.stamp.nanosec = (uint)((Time.time % 1) * 1e9);
        laserScan.header.frame_id = "lidar_link";

        laserScan.angle_min = -Mathf.PI;
        laserScan.angle_max = Mathf.PI;
        laserScan.angle_increment = (2 * Mathf.PI) / ranges.Count;
        laserScan.time_increment = 0;
        laserScan.scan_time = 1f / scanFrequency;
        laserScan.range_min = minRange;
        laserScan.range_max = maxRange;

        laserScan.ranges = new List<float>(ranges);
        laserScan.intensities = new List<float>(intensities);

        // Send via ROS connection
        ROSConnection.instance.Send("scan", laserScan);
    }
}
```

### Gazebo LiDAR Implementation

In Gazebo, LiDAR sensors are implemented using the libgazebo_ros_ray_sensor plugin:

```xml
<gazebo reference="lidar_link">
  <sensor name="lidar" type="ray">
    <always_on>true</always_on>
    <update_rate>10</update_rate>
    <ray>
      <scan>
        <horizontal>
          <samples>180</samples>
          <resolution>1</resolution>
          <min_angle>-3.14159</min_angle>
          <max_angle>3.14159</max_angle>
        </horizontal>
        <vertical>
          <samples>16</samples>
          <resolution>1</resolution>
          <min_angle>-0.2618</min_angle>
          <max_angle>0.2618</max_angle>
        </vertical>
      </scan>
      <range>
        <min>0.1</min>
        <max>20.0</max>
        <resolution>0.01</resolution>
      </range>
    </ray>
    <plugin name="lidar_controller" filename="libgazebo_ros_ray_sensor.so">
      <ros>
        <namespace>lidar</namespace>
        <remapping>~/out:=scan</remapping>
      </ros>
      <output_type>sensor_msgs/LaserScan</output_type>
    </plugin>
  </sensor>
</gazebo>
```

## Depth Camera Simulation

### Principles of Depth Camera Simulation

Depth cameras provide both color and depth information, essential for 3D reconstruction, object recognition, and navigation. Key aspects of depth camera simulation include:

- **RGB-D fusion**: Synchronized color and depth data
- **Noise modeling**: Gaussian noise, quantization errors
- **Field of view**: Horizontal and vertical specifications
- **Resolution and frame rate**: Performance vs. quality trade-offs

### Unity Depth Camera Implementation

```csharp
using UnityEngine;
using System.Collections;

public class UnityDepthCamera : MonoBehaviour
{
    [Header("Camera Configuration")]
    public int width = 640;
    public int height = 480;
    public float fov = 60f;
    public float nearClip = 0.1f;
    public float farClip = 10f;

    [Header("Noise Parameters")]
    public float depthNoiseStdDev = 0.01f; // meters
    public float depthQuantization = 0.001f; // meters

    private Camera unityCamera;
    private RenderTexture depthTexture;
    private Texture2D rgbTexture;
    private Texture2D depthTexture2D;

    void Start()
    {
        InitializeCamera();
    }

    void InitializeCamera()
    {
        unityCamera = GetComponent<Camera>();
        unityCamera.fieldOfView = fov;
        unityCamera.nearClipPlane = nearClip;
        unityCamera.farClipPlane = farClip;

        // Create render textures for RGB and depth
        depthTexture = new RenderTexture(width, height, 24, RenderTextureFormat.Depth);
        rgbTexture = new Texture2D(width, height, TextureFormat.RGB24, false);
        depthTexture2D = new Texture2D(width, height, TextureFormat.RFloat, false);

        unityCamera.depthTextureMode = DepthTextureMode.Depth;
    }

    void Update()
    {
        if (Time.frameCount % 30 == 0) // 30 FPS
        {
            CaptureAndPublishData();
        }
    }

    void CaptureAndPublishData()
    {
        // Capture RGB image
        RenderTexture.active = null;
        unityCamera.targetTexture = null;

        // Render to temporary texture to capture RGB
        RenderTexture tempRT = RenderTexture.GetTemporary(width, height);
        unityCamera.targetTexture = tempRT;
        unityCamera.Render();

        RenderTexture.active = tempRT;
        rgbTexture.ReadPixels(new Rect(0, 0, width, height), 0, 0);
        rgbTexture.Apply();

        // Capture depth information
        float[] depthData = ExtractDepthData();

        // Apply noise and quantization
        ApplyDepthNoise(depthData);

        // Publish RGB and depth data
        PublishRgbData();
        PublishDepthData(depthData);

        // Cleanup
        RenderTexture.ReleaseTemporary(tempRT);
        RenderTexture.active = null;
    }

    float[] ExtractDepthData()
    {
        // Extract depth information from the camera's depth buffer
        float[] depthValues = new float[width * height];

        // This is a simplified approach - real implementation would use
        // custom shaders to encode depth information
        for (int i = 0; i < depthValues.Length; i++)
        {
            // In a real implementation, this would read from the depth buffer
            // using custom shaders or post-processing effects
            depthValues[i] = CalculateDepthAtPixel(i % width, i / width);
        }

        return depthValues;
    }

    float CalculateDepthAtPixel(int x, int y)
    {
        // Calculate depth at specific pixel using raycasting or depth buffer
        Ray ray = unityCamera.ViewportPointToRay(new Vector3((float)x / width, (float)y / height, 0));
        RaycastHit hit;

        if (Physics.Raycast(ray, out hit, farClip))
        {
            return hit.distance;
        }
        return farClip; // Max range if no hit
    }

    void ApplyDepthNoise(float[] depthData)
    {
        for (int i = 0; i < depthData.Length; i++)
        {
            if (depthData[i] < farClip)
            {
                // Add Gaussian noise
                float noise = Random.NormalSample(0, depthNoiseStdDev);
                depthData[i] += noise;

                // Apply quantization
                depthData[i] = Mathf.Round(depthData[i] / depthQuantization) * depthQuantization;
            }
        }
    }

    void PublishRgbData()
    {
        // Convert and publish RGB image via ROS
        byte[] rgbBytes = rgbTexture.EncodeToJPG();
        // Send via ROS TCP connector as sensor_msgs/Image
    }

    void PublishDepthData(float[] depthData)
    {
        // Format and publish depth data via ROS
        // This would typically be published as sensor_msgs/Image with 32-bit float format
    }
}
```

## IMU Simulation

### Principles of IMU Simulation

Inertial Measurement Units (IMUs) provide crucial information about robot orientation, acceleration, and angular velocity. IMU simulation must account for:

- **Gyroscope modeling**: Angular velocity with drift and noise
- **Accelerometer modeling**: Linear acceleration including gravity
- **Magnetometer modeling**: Magnetic field measurements for heading
- **Bias and drift**: Time-varying sensor errors
- **Temperature effects**: Performance variations with temperature

### Unity IMU Implementation

```csharp
using UnityEngine;

public class UnityIMUSimulator : MonoBehaviour
{
    [Header("IMU Configuration")]
    public float gyroscopeNoiseDensity = 1.6e-4f; // rad/s/sqrt(Hz)
    public float gyroscopeRandomWalk = 1.6e-5f; // rad/s^2/sqrt(Hz)
    public float accelerometerNoiseDensity = 2.0e-3f; // m/s^2/sqrt(Hz)
    public float accelerometerRandomWalk = 3.0e-3f; // m/s^3/sqrt(Hz)
    public float updateRate = 100f; // Hz

    [Header("Gravity")]
    public Vector3 gravity = new Vector3(0, -9.81f, 0);

    private float lastUpdateTime;
    private Vector3 gyroscopeBias;
    private Vector3 accelerometerBias;
    private Vector3 gyroscopeDrift;
    private Vector3 accelerometerDrift;

    void Start()
    {
        InitializeIMU();
    }

    void InitializeIMU()
    {
        // Initialize biases and drifts
        gyroscopeBias = new Vector3(
            Random.Range(-0.01f, 0.01f),
            Random.Range(-0.01f, 0.01f),
            Random.Range(-0.01f, 0.01f)
        );

        accelerometerBias = new Vector3(
            Random.Range(-0.05f, 0.05f),
            Random.Range(-0.05f, 0.05f),
            Random.Range(-0.05f, 0.05f)
        );
    }

    void Update()
    {
        if (Time.time - lastUpdateTime >= 1f / updateRate)
        {
            SimulateIMU();
            lastUpdateTime = Time.time;
        }
    }

    void SimulateIMU()
    {
        // Get true angular velocity from Unity's physics
        Vector3 trueAngularVelocity = GetTrueAngularVelocity();

        // Get true linear acceleration from Unity's physics
        Vector3 trueLinearAcceleration = GetTrueLinearAcceleration();

        // Apply noise and biases
        Vector3 noisyAngularVelocity = AddGyroscopeNoise(trueAngularVelocity);
        Vector3 noisyLinearAcceleration = AddAccelerometerNoise(trueLinearAcceleration);

        // Publish IMU data
        PublishIMUData(noisyAngularVelocity, noisyLinearAcceleration);
    }

    Vector3 GetTrueAngularVelocity()
    {
        // Calculate angular velocity from Unity's physics
        // This is a simplified approach - real implementation would track
        // the object's rotation over time
        Rigidbody rb = GetComponent<Rigidbody>();
        if (rb != null)
        {
            return rb.angularVelocity;
        }

        // If no rigidbody, approximate from rotation changes
        return Vector3.zero;
    }

    Vector3 GetTrueLinearAcceleration()
    {
        // Calculate linear acceleration from Unity's physics
        Rigidbody rb = GetComponent<Rigidbody>();
        if (rb != null)
        {
            // Remove gravity to get linear acceleration
            return rb.velocity - gravity * Time.deltaTime;
        }

        return -gravity; // Just gravity if no motion
    }

    Vector3 AddGyroscopeNoise(Vector3 trueAngularVelocity)
    {
        // Apply gyroscope noise model
        float dt = 1f / updateRate;

        // Random walk for drift
        gyroscopeDrift += new Vector3(
            Random.NormalSample(0, gyroscopeRandomWalk * Mathf.Sqrt(dt)),
            Random.NormalSample(0, gyroscopeRandomWalk * Mathf.Sqrt(dt)),
            Random.NormalSample(0, gyroscopeRandomWalk * Mathf.Sqrt(dt))
        );

        // Add noise density
        Vector3 noise = new Vector3(
            Random.NormalSample(0, gyroscopeNoiseDensity * Mathf.Sqrt(updateRate)),
            Random.NormalSample(0, gyroscopeNoiseDensity * Mathf.Sqrt(updateRate)),
            Random.NormalSample(0, gyroscopeNoiseDensity * Mathf.Sqrt(updateRate))
        );

        return trueAngularVelocity + gyroscopeBias + gyroscopeDrift + noise;
    }

    Vector3 AddAccelerometerNoise(Vector3 trueLinearAcceleration)
    {
        // Apply accelerometer noise model
        float dt = 1f / updateRate;

        // Random walk for drift
        accelerometerDrift += new Vector3(
            Random.NormalSample(0, accelerometerRandomWalk * Mathf.Sqrt(dt)),
            Random.NormalSample(0, accelerometerRandomWalk * Mathf.Sqrt(dt)),
            Random.NormalSample(0, accelerometerRandomWalk * Mathf.Sqrt(dt))
        );

        // Add noise density
        Vector3 noise = new Vector3(
            Random.NormalSample(0, accelerometerNoiseDensity * Mathf.Sqrt(updateRate)),
            Random.NormalSample(0, accelerometerNoiseDensity * Mathf.Sqrt(updateRate)),
            Random.NormalSample(0, accelerometerNoiseDensity * Mathf.Sqrt(updateRate))
        );

        return trueLinearAcceleration + accelerometerBias + accelerometerDrift + noise;
    }

    void PublishIMUData(Vector3 angularVelocity, Vector3 linearAcceleration)
    {
        // Create and publish sensor_msgs/Imu message
        var imuMsg = new sensor_msgs.ImuMsg();
        imuMsg.header = new std_msgs.HeaderMsg();
        imuMsg.header.stamp = new builtin_interfaces.TimeMsg();
        imuMsg.header.stamp.sec = (int)Time.time;
        imuMsg.header.stamp.nanosec = (uint)((Time.time % 1) * 1e9);
        imuMsg.header.frame_id = "imu_link";

        // Convert Unity coordinates to ROS coordinates (if needed)
        // Unity: X-right, Y-up, Z-forward
        // ROS: X-forward, Y-left, Z-up
        imuMsg.angular_velocity = new geometry_msgs.Vector3Msg
        {
            x = angularVelocity.z,
            y = -angularVelocity.x,
            z = angularVelocity.y
        };

        imuMsg.linear_acceleration = new geometry_msgs.Vector3Msg
        {
            x = linearAcceleration.z,
            y = -linearAcceleration.x,
            z = linearAcceleration.y
        };

        // Covariance matrices (set to appropriate values based on sensor specs)
        for (int i = 0; i < 9; i++)
        {
            imuMsg.angular_velocity_covariance[i] = 0;
            imuMsg.linear_acceleration_covariance[i] = 0;
        }

        // Set diagonal elements based on noise characteristics
        float gyroVar = Mathf.Pow(gyroscopeNoiseDensity * Mathf.Sqrt(updateRate), 2);
        float accelVar = Mathf.Pow(accelerometerNoiseDensity * Mathf.Sqrt(updateRate), 2);

        imuMsg.angular_velocity_covariance[0] = gyroVar;
        imuMsg.angular_velocity_covariance[4] = gyroVar;
        imuMsg.angular_velocity_covariance[8] = gyroVar;

        imuMsg.linear_acceleration_covariance[0] = accelVar;
        imuMsg.linear_acceleration_covariance[4] = accelVar;
        imuMsg.linear_acceleration_covariance[8] = accelVar;

        // Send via ROS connection
        ROSConnection.instance.Send("imu/data", imuMsg);
    }
}
```

## Sensor Fusion and Validation

### Multi-Sensor Integration

For realistic digital twins, multiple sensors must work together:

```csharp
public class SensorFusionManager : MonoBehaviour
{
    public UnityLidarSimulator lidar;
    public UnityDepthCamera depthCamera;
    public UnityIMUSimulator imu;

    void Start()
    {
        // Synchronize sensor timestamps
        // Calibrate sensor positions and orientations
        // Implement sensor fusion algorithms
    }

    void Update()
    {
        // Ensure all sensors are properly synchronized
        // Check for sensor failures or anomalies
        // Validate data consistency across sensors
    }
}
```

### Sensor Validation Techniques

1. **Ground Truth Comparison**: Compare simulated sensor data with known environment parameters
2. **Cross-Sensor Validation**: Verify consistency between different sensor modalities
3. **Temporal Consistency**: Check for realistic changes over time
4. **Statistical Validation**: Ensure sensor noise characteristics match specifications

## Performance Optimization

### Sensor Simulation Optimization

1. **Update Rate Management**: Balance realism with performance
2. **LOD for Sensors**: Reduce simulation complexity when sensors are far from objects
3. **Batch Processing**: Process multiple sensor rays together
4. **Culling**: Skip sensor simulation when not needed

### Memory Management

- Use object pooling for frequently created sensor data
- Optimize texture memory for camera simulation
- Implement efficient data structures for point clouds
- Use compression for high-bandwidth sensor data

## Practical Example: Complete Sensor Suite

### Humanoid Robot Sensor Configuration

```xml
<!-- URDF/SDF configuration for a humanoid robot with complete sensor suite -->
<link name="head">
  <!-- IMU in head for orientation estimation -->
  <inertial>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <mass value="0.1"/>
    <inertia ixx="0.0001" ixy="0" ixz="0" iyy="0.0001" iyz="0" izz="0.0001"/>
  </inertial>

  <visual>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <geometry>
      <sphere radius="0.05"/>
    </geometry>
  </visual>

  <collision>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <geometry>
      <sphere radius="0.05"/>
    </geometry>
  </collision>
</link>

<!-- Depth camera in head -->
<gazebo reference="head">
  <sensor name="head_camera" type="depth">
    <always_on>true</always_on>
    <update_rate>30</update_rate>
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
    <plugin name="camera_controller" filename="libgazebo_ros_openni_kinect.so">
      <ros>
        <namespace>camera</namespace>
      </ros>
      <output_type>sensor_msgs/Image</output_type>
    </plugin>
  </sensor>
</gazebo>

<!-- IMU in head -->
<gazebo reference="head">
  <sensor name="imu" type="imu">
    <always_on>true</always_on>
    <update_rate>100</update_rate>
    <plugin name="imu_controller" filename="libgazebo_ros_imu.so">
      <ros>
        <namespace>imu</namespace>
      </ros>
    </plugin>
  </sensor>
</gazebo>

<!-- 3D LiDAR on head -->
<gazebo reference="head">
  <sensor name="lidar_3d" type="ray">
    <always_on>true</always_on>
    <update_rate>10</update_rate>
    <ray>
      <scan>
        <horizontal>
          <samples>640</samples>
          <resolution>1</resolution>
          <min_angle>-3.14159</min_angle>
          <max_angle>3.14159</max_angle>
        </horizontal>
        <vertical>
          <samples>64</samples>
          <resolution>1</resolution>
          <min_angle>-0.5236</min_angle>
          <max_angle>0.5236</max_angle>
        </vertical>
      </scan>
      <range>
        <min>0.1</min>
        <max>25.0</max>
        <resolution>0.01</resolution>
      </range>
    </ray>
    <plugin name="lidar_3d_controller" filename="libgazebo_ros_ray_sensor.so">
      <ros>
        <namespace>lidar_3d</namespace>
      </ros>
    </plugin>
  </sensor>
</gazebo>
```

## Troubleshooting Common Issues

### Sensor Performance Issues

- **High CPU Usage**: Reduce update rates or simplify sensor models
- **Memory Leaks**: Implement proper resource cleanup for sensor data
- **Synchronization Problems**: Ensure consistent timing between sensors
- **Data Corruption**: Validate message formats and sizes

### Accuracy Issues

- **Noise Characteristics**: Verify noise parameters match real sensors
- **Calibration**: Ensure sensor positions and orientations are accurate
- **Coordinate Frames**: Verify proper TF transformations between sensors
- **Timing**: Check for proper timestamp synchronization

## Exercises

1. Implement a complete sensor suite for a humanoid robot with LiDAR, depth camera, and IMU
2. Validate the sensor data by comparing with ground truth in a known environment
3. Implement sensor fusion to combine data from multiple sensors
4. Create a sensor failure simulation to test robot behavior under sensor degradation