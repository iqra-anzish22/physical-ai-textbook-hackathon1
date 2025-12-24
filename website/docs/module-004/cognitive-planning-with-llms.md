---
id: cognitive-planning-with-llms
title: "Cognitive Planning with LLMs"
sidebar_label: "Cognitive Planning with LLMs"
---

# Cognitive Planning with Large Language Models

## Introduction

Cognitive planning represents the pinnacle of artificial intelligence in robotics, where large language models (LLMs) serve as the reasoning engine that enables robots to plan complex sequences of actions, reason about their environment, and adapt to novel situations. This module explores how LLMs can be integrated into robotic systems to provide sophisticated cognitive capabilities, bridging the gap between natural language commands and executable robot behaviors.

## Learning Objectives

By the end of this module, you will be able to:

- Understand the role of LLMs in robotic cognitive planning
- Implement planning algorithms that leverage LLM reasoning capabilities
- Design prompt engineering strategies for effective robot planning
- Integrate LLM-based reasoning with traditional robotic planning systems
- Evaluate and validate cognitive planning performance
- Translate natural language commands into executable ROS 2 action sequences

## The Role of LLMs in Robotic Planning

Traditional robotic planning relies on symbolic reasoning, geometric algorithms, and predefined action sequences. While effective for well-structured environments, these approaches struggle with ambiguity, novel situations, and complex multi-step reasoning. LLMs complement these approaches by providing:

- Commonsense reasoning capabilities
- Natural language understanding and instruction following
- Analogical reasoning and transfer learning
- Flexible problem decomposition
- Context-aware decision making

### Cognitive Planning vs. Traditional Planning

Traditional planning approaches in robotics typically involve:

- **Symbolic planning**: Using formal logic to represent states and actions
- **Motion planning**: Computing geometric paths avoiding obstacles
- **Task planning**: Sequencing high-level actions to achieve goals

Cognitive planning with LLMs enhances these approaches by:

- **Natural language understanding**: Processing human instructions in natural language
- **Contextual reasoning**: Understanding implicit information and environmental context
- **Adaptive planning**: Adjusting plans based on new information or unexpected situations
- **Commonsense knowledge**: Leveraging world knowledge for more realistic planning

## Cognitive Planning Architecture

The integration of LLMs into robotic planning typically follows this architecture:

```
Perception → State Representation → LLM Planner → Action Sequencing → Execution Monitoring
```

### State Representation

LLMs require rich, contextual state representations that capture:

- Current robot status (position, battery, capabilities)
- Environmental state (objects, obstacles, affordances)
- Task objectives and constraints
- Historical context and past attempts
- Uncertainty and confidence levels

#### State Serialization for LLMs

LLMs process information in natural language, so robot states must be serialized into text format:

```python
def serialize_robot_state(robot_state):
    """Convert robot state to natural language description for LLM."""
    state_desc = f"""
    ROBOT STATUS:
    - Position: {robot_state['position']}
    - Battery Level: {robot_state['battery']}%
    - Current Task: {robot_state['current_task']}
    - Carrying: {robot_state['carrying'] or 'nothing'}
    - Last Action: {robot_state['last_action']}

    ENVIRONMENT:
    - Known Objects: {', '.join(robot_state['known_objects'])}
    - Navigable Locations: {', '.join(robot_state['navigable_locations'])}
    - Obstacles: {', '.join(robot_state['obstacles'])}
    - Recent Observations: {robot_state['recent_observations']}
    """
    return state_desc.strip()
```

### Planning Interface

The interface between the robot and LLM must translate between:

- Robot-specific state representations and natural language
- High-level goals and detailed action sequences
- Continuous sensor data and discrete planning states
- Real-time constraints and deliberative reasoning

## Implementation Patterns

### Prompt Engineering for Robot Planning

Effective cognitive planning requires careful prompt engineering to guide LLMs toward generating appropriate robot action sequences.

#### System Prompt Design

The system prompt establishes the LLM's role and constraints:

```python
SYSTEM_PROMPT = """
You are an expert cognitive planner for humanoid robots. Your role is to generate safe, efficient, and feasible action sequences that translate natural language commands into executable robot behaviors.

GUIDELINES:
1. Prioritize safety above all else
2. Consider robot capabilities and limitations
3. Account for environmental constraints
4. Generate detailed, step-by-step plans
5. Include error handling and recovery strategies
6. Output in JSON format with clear action sequences
7. If uncertain about feasibility, suggest alternatives or request clarification

ROBOT CAPABILITIES:
- Navigation: move_to(location), navigate_to(object)
- Manipulation: pick_up(object), place_down(object, location), grasp(object)
- Interaction: speak(text), listen(), gesture(action)
- Perception: detect_object(object), locate_object(object)
- Environmental: open(container), close(container), wait(duration)

CONSTRAINTS:
- Robot cannot perform actions beyond its physical capabilities
- Robot must avoid obstacles and unsafe situations
- Robot should conserve battery when possible
- Robot should maintain communication with users when appropriate
"""
```

#### Dynamic Prompt Construction

The prompt should adapt based on current context and available actions:

```python
def create_planning_prompt(robot_state, goal, available_actions, action_history=None):
    """Create a comprehensive planning prompt for the LLM."""
    state_description = serialize_robot_state(robot_state)

    # Include action history if available for context
    history_context = ""
    if action_history:
        recent_actions = action_history[-5:]  # Last 5 actions
        history_context = f"\nRECENT ACTION HISTORY:\n{chr(10).join(recent_actions)}"

    prompt = f"""
{SYSTEM_PROMPT}

CURRENT STATE:
{state_description}

AVAILABLE ACTIONS:
{chr(10).join([f"- {action}" for action in available_actions])}

GOAL:
{goal}

{history_context}

PLANNING INSTRUCTIONS:
1. Analyze the goal and current state
2. Consider potential obstacles and constraints
3. Generate a step-by-step plan
4. Include reasoning for each decision
5. Consider safety and efficiency
6. Output in JSON format as specified

OUTPUT FORMAT:
{{
    "reasoning": "Step-by-step thought process explaining the plan",
    "plan": [
        {{"action": "action_name", "parameters": {{"param1": "value"}}, "reason": "Why this action"}},
        ...
    ],
    "confidence": "high/medium/low",
    "estimated_steps": number,
    "potential_risks": ["risk1", "risk2", ...]
}}

Think carefully and plan thoroughly.
"""
    return prompt
```

### Hierarchical Planning

LLMs excel at hierarchical reasoning, breaking complex tasks into manageable sub-tasks:

- High-level strategic planning
- Mid-level tactical decisions
- Low-level execution details
- Dynamic replanning based on feedback

#### Multi-Level Planning Approach

```python
class HierarchicalLLMPlanner:
    def __init__(self, llm_client):
        self.client = llm_client

    def plan_hierarchical_task(self, high_level_goal, robot_state):
        """Plan a complex task using hierarchical decomposition."""

        # 1. Strategic planning - break down high-level goal
        strategic_plan = self.decompose_goal(high_level_goal, robot_state)

        # 2. Tactical planning - refine each sub-goal
        tactical_plans = []
        for sub_goal in strategic_plan:
            tactical_plan = self.plan_subtask(sub_goal, robot_state)
            tactical_plans.append(tactical_plan)

        # 3. Execution planning - detailed action sequences
        execution_plan = self.create_execution_plan(tactical_plans, robot_state)

        return execution_plan

    def decompose_goal(self, goal, robot_state):
        """Decompose high-level goal into sub-goals."""
        prompt = f"""
        Decompose the following high-level goal into 2-5 high-level sub-goals:

        GOAL: {goal}
        ROBOT STATE: {serialize_robot_state(robot_state)}

        Output format:
        [
            "Sub-goal 1",
            "Sub-goal 2",
            ...
        ]
        """
        response = self.client.generate(prompt)
        return self.parse_sub_goals(response)
```

### Chain-of-Thought Reasoning

LLMs can provide transparent reasoning chains that help understand and debug planning decisions:

```python
def execute_chain_of_thought_planning(goal, robot_state, available_actions):
    """Use chain-of-thought reasoning for transparent planning."""
    prompt = f"""
    Plan the following task step by step, showing your reasoning clearly:

    GOAL: {goal}
    ROBOT STATE: {serialize_robot_state(robot_state)}
    AVAILABLE ACTIONS: {chr(10).join(available_actions)}

    REASONING PROCESS:
    1. What is the goal?
    2. What is the current state?
    3. What are the key challenges?
    4. What is the approach?
    5. What are the step-by-step actions?
    6. How will I verify success?

    Then output the final plan in JSON format.
    """

    response = llm_client.generate(prompt)
    return parse_action_sequence(response)
```

## Integration with ROS 2

### ROS 2 Action Sequence Generation

LLMs can generate action sequences that directly map to ROS 2 services and topics:

```python
class ROS2LLMPlanner:
    def __init__(self, llm_client, ros_node):
        self.client = llm_client
        self.node = ros_node
        self.action_client = ActionClient(self.node, NavigateToPose, '/navigate_to_pose')

    def plan_to_ros_actions(self, natural_language_command, robot_state):
        """Generate ROS 2 action sequences from natural language."""

        available_ros_actions = [
            "NavigateToPose (navigation)",
            "PickUpObject (manipulation)",
            "PlaceObject (manipulation)",
            "DetectObjects (perception)",
            "Speak (interaction)"
        ]

        prompt = self.create_ros_planning_prompt(
            natural_language_command,
            robot_state,
            available_ros_actions
        )

        response = self.client.chat.completions.create(
            model="gpt-4-turbo",
            messages=[
                {"role": "system", "content": self.get_ros_system_prompt()},
                {"role": "user", "content": prompt}
            ],
            temperature=0.1,  # Low temperature for consistency
            max_tokens=1500
        )

        # Parse the response into ROS 2 action calls
        plan_json = json.loads(response.choices[0].message.content)
        ros_action_sequence = self.convert_to_ros_actions(plan_json['plan'])

        return ros_action_sequence

    def convert_to_ros_actions(self, llm_plan):
        """Convert LLM-generated plan to ROS 2 action calls."""
        ros_actions = []

        for step in llm_plan:
            action_type = step['action']
            params = step['parameters']

            if action_type == 'NAVIGATE_TO_LOCATION':
                ros_action = self.create_navigate_action(params['location'])
            elif action_type == 'PICK_UP_OBJECT':
                ros_action = self.create_pickup_action(params['object'])
            elif action_type == 'PLACE_DOWN_OBJECT':
                ros_action = self.create_place_action(params['object'], params['location'])
            else:
                ros_action = self.create_generic_action(action_type, params)

            ros_actions.append(ros_action)

        return ros_actions
```

## Practical Implementation Example

Here's a comprehensive implementation of LLM-based cognitive planning with ROS 2 integration:

```python
import openai
import json
import rclpy
from rclpy.node import Node
from rclpy.action import ActionClient
from geometry_msgs.msg import PoseStamped
from std_msgs.msg import String
from typing import Dict, List, Any, Optional
import time

class CognitivePlannerNode(Node):
    def __init__(self):
        super().__init__('cognitive_planner_node')

        # Initialize LLM client
        self.llm_client = openai.OpenAI(api_key=self.get_parameter('openai_api_key', ''))

        # Robot state tracking
        self.robot_state = {
            'position': {'x': 0.0, 'y': 0.0, 'z': 0.0},
            'battery_level': 100,
            'carrying': None,
            'current_task': None,
            'known_objects': [],
            'navigable_locations': ['kitchen', 'living_room', 'bedroom'],
            'recent_observations': []
        }

        # ROS 2 publishers and subscribers
        self.command_publisher = self.create_publisher(String, '/robot/command', 10)
        self.state_subscriber = self.create_subscription(
            String, '/robot/state', self.state_callback, 10
        )

        # Planning parameters
        self.planning_frequency = 1.0  # Hz
        self.create_timer(1.0/self.planning_frequency, self.planning_callback)

    def state_callback(self, msg):
        """Update robot state from ROS messages."""
        try:
            state_update = json.loads(msg.data)
            self.robot_state.update(state_update)
        except json.JSONDecodeError:
            self.get_logger().error(f"Failed to parse robot state: {msg.data}")

    def plan_task(self, natural_language_command: str) -> List[Dict[str, Any]]:
        """Generate a plan from natural language command using LLM."""

        available_actions = [
            "navigate_to(location)",
            "pick_up(object)",
            "place_down(object, location)",
            "detect_objects()",
            "wait(duration)",
            "speak(text)"
        ]

        prompt = self._create_planning_prompt(
            natural_language_command,
            self.robot_state,
            available_actions
        )

        try:
            response = self.llm_client.chat.completions.create(
                model="gpt-4-turbo",
                messages=[
                    {"role": "system", "content": self._get_system_prompt()},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3,
                max_tokens=2000
            )

            # Extract plan from response
            plan_text = response.choices[0].message.content

            # Find and parse JSON from response
            json_start = plan_text.find('{')
            json_end = plan_text.rfind('}') + 1
            if json_start != -1 and json_end != 0:
                plan_json = json.loads(plan_text[json_start:json_end])
                return plan_json.get('plan', [])
            else:
                # Fallback: parse from text
                return self._parse_actions_from_text(plan_text)

        except Exception as e:
            self.get_logger().error(f"Planning failed: {e}")
            return []

    def _create_planning_prompt(self, goal: str, robot_state: Dict, available_actions: List[str]) -> str:
        """Create a comprehensive planning prompt."""
        return f"""
        You are a cognitive planner for a humanoid robot. Generate a detailed plan to achieve the specified goal.

        ROBOT STATE:
        Position: ({robot_state['position']['x']}, {robot_state['position']['y']})
        Battery Level: {robot_state['battery_level']}%
        Carrying: {robot_state['carrying'] or 'nothing'}
        Known Locations: {', '.join(robot_state['navigable_locations'])}
        Known Objects: {', '.join(robot_state['known_objects'])}

        AVAILABLE ACTIONS:
        {chr(10).join([f"- {action}" for action in available_actions])}

        GOAL:
        {goal}

        REQUIREMENTS:
        1. Provide step-by-step reasoning
        2. Consider safety and battery constraints
        3. Account for environmental factors
        4. Output in JSON format with clear action sequences
        5. Include reasoning for each decision

        OUTPUT FORMAT:
        {{
            "reasoning": "Detailed thought process",
            "plan": [
                {{"action": "action_name", "parameters": {{"param1": "value"}}, "reason": "Why this action"}},
                ...
            ],
            "confidence": "high/medium/low",
            "estimated_steps": number
        }}

        Think carefully and plan thoroughly.
        """

    def _get_system_prompt(self) -> str:
        """System prompt for the LLM."""
        return """
        You are an expert cognitive planner for humanoid robots. Generate safe, efficient, and feasible action sequences.
        Prioritize safety and feasibility. Consider robot capabilities and environmental constraints.
        Output in JSON format with clear reasoning and action sequences.
        """

    def _parse_actions_from_text(self, text: str) -> List[Dict[str, Any]]:
        """Fallback parser for text responses."""
        # In a real implementation, this would be more sophisticated
        # For now, return an empty list to indicate parsing failure
        self.get_logger().warn("Failed to parse JSON from LLM response, using fallback")
        return []

    def planning_callback(self):
        """Main planning loop."""
        # In a real implementation, this would receive commands from a command queue
        # For this example, we'll use a fixed command
        command = "Go to the kitchen and bring me a cup of water"

        plan = self.plan_task(command)

        if plan:
            self.get_logger().info(f"Generated plan with {len(plan)} steps")

            # Execute the plan (in a real implementation)
            for step in plan:
                self.execute_plan_step(step)
        else:
            self.get_logger().warn("No plan generated")

    def execute_plan_step(self, step: Dict[str, Any]):
        """Execute a single step of the plan."""
        action = step['action']
        params = step.get('parameters', {})

        # Convert to ROS command
        command_msg = String()
        command_msg.data = json.dumps({
            'action': action,
            'parameters': params,
            'reason': step.get('reason', '')
        })

        self.command_publisher.publish(command_msg)
        self.get_logger().info(f"Published command: {action} with {params}")

def main(args=None):
    rclpy.init(args=args)
    planner_node = CognitivePlannerNode()

    try:
        rclpy.spin(planner_node)
    except KeyboardInterrupt:
        pass
    finally:
        planner_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Task Decomposition and Reasoning Techniques

### Multi-Step Task Planning

Complex tasks require sophisticated decomposition and reasoning:

```python
def decompose_complex_task(goal, robot_state):
    """Decompose complex tasks into manageable subtasks."""

    # Identify task type
    task_analysis = analyze_task_type(goal)

    if task_analysis['type'] == 'delivery':
        # Delivery task: navigate -> pick up -> navigate -> place down
        subtasks = [
            {'action': 'navigate_to_pickup', 'target': task_analysis['pickup_location']},
            {'action': 'pick_up_object', 'object': task_analysis['object']},
            {'action': 'navigate_to_delivery', 'target': task_analysis['delivery_location']},
            {'action': 'place_down_object', 'location': task_analysis['delivery_location']}
        ]
    elif task_analysis['type'] == 'assembly':
        # Assembly task: fetch parts -> navigate -> assemble
        subtasks = [
            {'action': 'fetch_part', 'part': part}
            for part in task_analysis['required_parts']
        ] + [
            {'action': 'assemble_parts', 'location': task_analysis['assembly_location']}
        ]
    else:
        # Default: single action or simple sequence
        subtasks = [{'action': 'execute_task', 'goal': goal}]

    return subtasks
```

### Context Awareness and Environmental Understanding

LLMs can maintain context about the environment and adapt plans accordingly:

```python
class ContextAwarePlanner:
    def __init__(self, llm_client):
        self.client = llm_client
        self.context_history = []

    def update_context(self, observation):
        """Update environmental context based on observations."""
        self.context_history.append({
            'timestamp': time.time(),
            'observation': observation,
            'context': self.extract_context(observation)
        })

        # Keep only recent context to manage token usage
        if len(self.context_history) > 20:
            self.context_history = self.context_history[-10:]

    def extract_context(self, observation):
        """Extract relevant context from observations."""
        prompt = f"""
        Extract relevant contextual information from this robot observation:

        OBSERVATION: {observation}

        Extract information about:
        1. Objects present
        2. Environmental changes
        3. Potential obstacles
        4. New opportunities
        5. Relevant context for planning

        Output in JSON format.
        """

        response = self.client.generate(prompt)
        return json.loads(response)

    def plan_with_context(self, goal, current_state):
        """Plan considering historical context."""
        context_summary = self.summarize_context()

        prompt = f"""
        Plan the following task considering the environmental context:

        GOAL: {goal}
        CURRENT STATE: {current_state}
        ENVIRONMENTAL CONTEXT: {context_summary}

        Generate a plan that accounts for the context.
        """

        response = self.client.generate(prompt)
        return self.parse_plan(response)
```

## Integration Strategies

### Hybrid Planning Approaches

Combine LLM cognitive planning with traditional planners:

- Use LLMs for high-level task decomposition
- Apply classical planners for low-level motion planning
- Leverage LLMs for exception handling and adaptation
- Maintain safety and efficiency through traditional methods

### Context Window Management

LLMs have finite context windows, requiring strategies for:

- State compression and summarization
- Memory systems for long-term planning
- Attention focusing on relevant information
- Dynamic context updating during execution

### Real-time Adaptation

Cognitive planning systems must adapt to changing conditions:

- Monitor execution progress
- Detect deviations from plan
- Generate recovery strategies
- Adjust plans based on new information

## Practical Exercises

### Exercise 1: Basic LLM Planning
1. Set up an OpenAI API client for planning
2. Create a simple prompt that converts "Bring me coffee" to action steps
3. Test with various natural language commands

### Exercise 2: ROS 2 Integration
1. Create a ROS 2 node that receives natural language commands
2. Implement LLM-based planning for simple navigation tasks
3. Execute the generated action sequences

### Exercise 3: Context-Aware Planning
1. Implement context tracking for environmental changes
2. Create plans that adapt based on observed changes
3. Test with simulated environmental modifications

## Troubleshooting Common Issues

### Planning Quality Problems
- **Issue**: LLM generates unsafe or infeasible plans
- **Solution**: Implement safety validation layer and improve system prompts
- **Prevention**: Use lower temperature settings and structured output formats

### Context Management Issues
- **Issue**: LLM loses track of environmental state
- **Solution**: Implement state serialization and context summarization
- **Prevention**: Regular state updates and context window management

### Performance Bottlenecks
- **Issue**: Slow planning response times
- **Solution**: Implement caching, precomputed plans, and asynchronous planning
- **Prevention**: Optimize prompt complexity and use appropriate model sizes

## Testing and Validation

Testing cognitive planning systems requires:

- Natural language command validation
- Plan feasibility verification
- Safety constraint checking
- Performance benchmarking
- Edge case handling

## Summary

Cognitive planning with LLMs represents a paradigm shift in robotic autonomy, enabling robots to reason about complex, open-ended tasks using natural language. Success requires careful integration of LLM capabilities with traditional robotic systems, thoughtful prompt engineering, and robust evaluation frameworks. The combination of natural language understanding with ROS 2 action execution enables more intuitive human-robot interaction and more flexible robotic behavior.

## Key Concepts

- **LLM Integration**: Using large language models for high-level reasoning and planning
- **Prompt Engineering**: Crafting effective prompts for robotic planning tasks
- **State Serialization**: Converting robot states to natural language for LLM processing
- **Hierarchical Planning**: Breaking complex tasks into manageable subtasks
- **Context Awareness**: Maintaining environmental and task context for adaptive planning

## Further Reading

- [Voice-to-Action](./voice-to-action.md) - For voice command processing and NLU
- [Capstone: The Autonomous Humanoid](./capstone-the-autonomous-humanoid.md) - For complete system integration examples
- OpenAI API documentation for advanced LLM integration
- ROS 2 documentation for robotic action execution