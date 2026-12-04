

## 1. Product overview

Build a lightweight, interactive web application to support a collaborative workshop about defining good Key Performance Indicators (KPIs).

The workshop audience consists of Product Managers who will work in small groups. Each group will be assigned an everyday product and will act as the Product Manager responsible for its success.

The application should guide participants through:

1. Understanding their assigned product and its business context.
    
2. Identifying customers, problems, and desired outcomes.
    
3. Defining meaningful KPIs.
    
4. Documenting KPI calculations, baselines, targets, and measurement frequency.
    
5. Presenting their proposed KPIs to the entire workshop.
    
6. Participating in a group discussion and challenging each other's KPIs.
    

The primary goal is educational. Participants should learn how to distinguish meaningful outcome-oriented KPIs from vanity metrics, activity metrics, and output measurements.

## 2. User roles

There are two types of users.

### Workshop participant

- Can view the workshop introduction.
    
- Can access their assigned product workspace.
    
- Can read product specifications and business context.
    
- Can answer discovery questions.
    
- Can create, edit, and delete KPIs.
    
- Can save their team's work.
    
- Can view other teams' presentations when they are shared.
    

### Workshop facilitator

- Can access all product workspaces.
    
- Can view and edit all teams' work.
    
- Can switch between teams.
    
- Can view all submitted KPIs.
    
- Can manage presentation status.
    
- Can facilitate group discussion.
    
- Can reset the workshop for another session.
    

Authentication is not required for the initial version. Use a simple workshop-wide access model with team workspaces. Avoid introducing unnecessary user management.

## 3. Workshop products

Create three predefined products. Each product should have its own workspace, specifications, questions, and KPI definitions.

### Product A: Smart Home Thermostat

**Product description**

A smart thermostat helps homeowners maintain a comfortable indoor temperature while optimizing energy consumption. It learns household preferences, automatically adjusts temperatures, and provides energy usage insights.

**Business context**

The company sells smart thermostats to homeowners. Its business depends on customer satisfaction, product adoption, recurring engagement, and the perceived value of energy savings.

**Target customers**

- Homeowners looking to reduce energy costs.
    
- People interested in smart home automation.
    
- Environmentally conscious households.
    
- People who want to maintain a comfortable home without constantly adjusting the temperature.
    

**Problems the product solves**

- Maintaining a comfortable indoor temperature.
    
- Avoiding unnecessary energy consumption.
    
- Reducing the need for manual thermostat adjustments.
    
- Understanding household energy usage.
    

**Potential product outcomes**

- Customers maintain comfortable indoor temperatures.
    
- Customers reduce energy consumption.
    
- Customers spend less time manually adjusting settings.
    
- Customers successfully use automated temperature management.
    

**Discovery questions**

1. Who is the primary customer?
    
2. What does a comfortable home mean?
    
3. How would we know whether customers are saving energy?
    
4. Is lower energy consumption always a positive outcome?
    
5. How can we measure whether automation is working?
    
6. What would make customers stop using the smart features?
    
7. How do we balance comfort and energy efficiency?
    

**Potential KPI ideas (facilitator reference only)**

- Percentage of time the home stays within the user's desired temperature range.
    
- Average energy consumption per day, adjusted for outdoor temperature.
    
- Percentage of users who achieve their energy-saving goals.
    
- Percentage of automated temperature adjustments manually overridden.
    
- Percentage of customers actively using automated scheduling after 90 days.
    

### Product B: Food Delivery App

**Product description**

A mobile application that allows customers to order food from local restaurants and have it delivered to their homes. Customers can browse restaurants, place orders, track deliveries, and provide feedback.

**Business context**

The company operates a food delivery marketplace connecting customers, restaurants, and delivery drivers. Its success depends on customer satisfaction, order reliability, restaurant participation, and sustainable delivery economics.

**Target customers**

- People who want convenient food delivery.
    
- Busy professionals and families.
    
- Restaurants looking to reach more customers.
    
- Delivery drivers looking for flexible earning opportunities.
    

**Problems the product solves**

- Finding and ordering food conveniently.
    
- Connecting customers with local restaurants.
    
- Delivering food within an expected timeframe.
    
- Providing visibility into order status.
    
- Making the ordering experience reliable.
    

**Potential product outcomes**

- Customers receive the food they ordered.
    
- Orders arrive within the promised delivery window.
    
- Customers have a positive ordering experience.
    
- Customers return to place additional orders.
    
- Restaurants receive reliable orders and delivery support.
    

**Discovery questions**

1. What does a successful delivery mean?
    
2. Is faster delivery always better?
    
3. How do we measure customer satisfaction?
    
4. Should we optimize for customers, restaurants, or drivers?
    
5. How do we measure delivery reliability?
    
6. What makes customers order again?
    
7. How can we measure whether the marketplace is economically sustainable?
    

**Potential KPI ideas (facilitator reference only)**

- Percentage of orders delivered within the promised delivery window.
    
- Percentage of orders delivered without missing or incorrect items.
    
- Customer repeat-order rate within 30 days.
    
- Percentage of orders resulting in refunds or complaints.
    
- Average delivery cost per completed order.
    
- Restaurant retention rate.
    

### Product C: Robot Vacuum Cleaner

**Product description**

A robot vacuum cleaner automatically cleans household floors with minimal human intervention. It can navigate rooms, avoid obstacles, follow schedules, return to its charging station, and provide cleaning reports through a mobile application.

**Business context**

The company sells connected robotic vacuum cleaners. Its success depends on cleaning effectiveness, reliability, customer satisfaction, and continued use of automated features.

**Target customers**

- Busy households.
    
- Pet owners.
    
- People who want to reduce time spent cleaning.
    
- People interested in home automation.
    

**Problems the product solves**

- Reducing time spent cleaning floors.
    
- Maintaining a consistently clean home.
    
- Automating routine cleaning tasks.
    
- Minimizing the effort required to maintain a clean household.
    

**Potential product outcomes**

- Floors are consistently clean.
    
- Customers spend less time cleaning manually.
    
- Scheduled cleaning works reliably.
    
- The robot requires minimal human intervention.
    
- Customers continue using the product over time.
    

**Discovery questions**

1. How do we define a clean floor?
    
2. Does the number of cleaning sessions indicate success?
    
3. How much human intervention is acceptable?
    
4. What matters more: cleaning quality, time saved, or reliability?
    
5. How do we measure whether the robot is actually useful?
    
6. What would make customers stop using automatic scheduling?
    
7. How do we balance cleaning effectiveness and battery consumption?
    

**Potential KPI ideas (facilitator reference only)**

- Percentage of scheduled cleaning sessions completed successfully.
    
- Percentage of floor area cleaned per session.
    
- Average number of human interventions required per week.
    
- Percentage of users still using scheduled cleaning after 90 days.
    
- Average time saved per household per week.
    

IMPORTANT: Potential KPI ideas are facilitator reference material. Do not show them to participants during the initial exercise. The purpose is to let teams develop their own KPIs without being influenced by suggested answers.

## 4. Application structure and navigation

The application should have the following main sections:

### A. Workshop home

Display:

- Workshop title: "KPI Workshop: Measuring What Matters"
    
- Short introduction explaining the objective.
    
- Instructions for the exercise.
    
- Three product cards.
    
- Each product card should display its name, image, short description, and assigned team.
    
- A clear entry point into each team's workspace.
    

### B. Product workspace

Each product workspace should have four sections, presented as a step-by-step workflow.

**Step 1: Understand the product**

Display the complete product specification:

- Product description.
    
- Business context.
    
- Target customers.
    
- Problems being solved.
    
- Desired product outcomes.
    

Include a reminder:

"Before defining KPIs, make sure you understand what success means for this product and its customers."

**Step 2: Explore the problem**

Display the product-specific discovery questions.

Allow teams to record their answers using editable text fields.

Questions should be grouped logically:

- Customer and audience.
    
- Customer problems.
    
- Desired outcomes.
    
- Business outcomes.
    
- Trade-offs and constraints.
    

**Step 3: Define KPIs**

Allow teams to create between 3 and 5 KPIs.

Each KPI should have the following fields:

|Field|Description|
|---|---|
|KPI name|Short, descriptive name|
|Objective|What outcome does this KPI measure?|
|Definition|What exactly are we measuring?|
|Calculation|How is the KPI calculated?|
|Unit|Percentage, number, currency, time, etc.|
|Baseline|Current performance or starting point|
|Target|Desired performance|
|Measurement frequency|Daily, weekly, monthly, quarterly|
|Rationale|Why is this KPI important?|

Provide an "Add KPI" action.

Teams should be able to edit and remove KPIs.

Display the KPIs as individual cards or a structured table.

**Step 4: Challenge your KPIs**

Ask teams to reflect on their choices.

Display the following questions:

- Are we measuring an outcome or just activity?
    
- Could we improve this KPI while making the product worse?
    
- Does this KPI measure customer value or business value?
    
- Can the team actually influence this KPI?
    
- Could this KPI encourage unwanted behavior?
    
- Are there other KPIs needed to balance this one?
    
- If we could only keep one KPI, which would it be and why?
    

Include a field for teams to record their reflections.

Also include a bonus challenge:

"Identify one metric that might look good on a dashboard but could actually encourage the wrong behavior."

## 5. Team presentation mode

This is a particularly important part of the application.

Each team should have a presentation view that summarizes its work in a clean, readable format.

The presentation should include:

1. Product name and description.
    
2. Target customer.
    
3. Main problem being solved.
    
4. Definition of success.
    
5. Proposed KPIs.
    
6. KPI definitions and calculations.
    
7. Baselines and targets.
    
8. Explanation of why these KPIs were selected.
    
9. Potential risks or unintended behaviors.
    
10. The team's most important KPI.
    

The presentation view should be optimized for sharing on a large screen during the workshop.

Provide a button to enter and exit presentation mode.

## 6. Facilitator dashboard

Create a facilitator view that provides an overview of all teams.

It should show:

- All three products and their assigned teams.
    
- Whether each team has started or completed the exercise.
    
- Number of KPIs defined by each team.
    
- Whether the team is ready to present.
    

The facilitator should be able to:

- Open any team's workspace.
    
- View all proposed KPIs.
    
- Open a team's presentation.
    
- Mark a team as ready to present.
    
- Switch between teams during the discussion.
    

Include a group discussion section where the facilitator can record observations and feedback for each team.

## 7. Group discussion and feedback

After each presentation, participants should discuss and challenge the proposed KPIs.

Provide a discussion area for the facilitator to record:

- Strongest KPI proposed.
    
- KPI that needs improvement.
    
- Potential vanity metrics.
    
- Missing measurements.
    
- Interesting trade-offs.
    
- Suggestions from other teams.
    

Feedback should be associated with the relevant product and team.

Do not implement complicated real-time collaboration in the initial version.

## 8. Important educational principles

The application should reinforce the following principles throughout the experience:

**Outcome vs. output**

A KPI should measure whether an intended outcome is being achieved, not simply how much work has been completed.

**Activity vs. value**

Usage and activity metrics can be useful, but they do not necessarily demonstrate that customers are receiving value.

**Leading vs. lagging indicators**

Help participants understand that some KPIs provide early signals of success, while others measure results after they occur.

**Balanced measurement**

Optimizing one KPI can negatively affect another. Good product measurement considers potential trade-offs.

**Measurability**

Every KPI should have a clear definition and calculation. Avoid ambiguous metrics that different people might interpret differently.

**Actionability**

A KPI should provide information that can help the team make decisions.

## 9. Visual design and user experience

The application should feel like a modern product management tool, not a traditional form or spreadsheet.

Design principles:

- Clean, modern interface.
    
- Simple navigation.
    
- Responsive layout.
    
- Clear visual hierarchy.
    
- Generous spacing.
    
- Readable typography.
    
- Distinct product workspaces.
    
- Clear progress indicators.
    
- Minimal distractions.
    

Use a different visual identity or accent color for each product.

Use product illustrations or photographs:

- Smart home thermostat.
    
- Food delivery application.
    
- Robot vacuum cleaner.
    

The application should work well on desktop screens and be usable on tablets.

Presentation mode should use large, readable typography.

## 10. Data persistence

All team responses, KPIs, and facilitator feedback must persist when the page is refreshed.

For the initial version, use local browser persistence or another lightweight persistence mechanism.

Do not require a backend, database, or user authentication unless necessary.

Structure the data so that a persistent backend can be added later.

The application should support exporting a team's completed work as a printable document or PDF.

## 11. Technical expectations

The implementation should:

- Use a modern frontend framework.
    
- Use reusable components.
    
- Keep product specifications separate from application logic.
    
- Make it easy to add more products later.
    
- Avoid unnecessary dependencies.
    
- Include sensible empty states and validation.
    
- Ensure the application works without external services.
    
- Provide clear setup and run instructions.
    

The agent should choose an appropriate technology stack based on the existing development environment.

## 12. Out of scope for the initial version

Do not build:

- User registration or authentication.
    
- Complex role-based permissions.
    
- Real-time multi-user editing.
    
- AI-generated KPI recommendations.
    
- Integrations with Salesforce or external systems.
    
- Advanced analytics or reporting.
    

Focus on making the workshop experience excellent.

## 13. Definition of done

The application is ready when:

- Participants can access all three product workspaces.
    
- Each workspace displays the correct product specifications and discovery questions.
    
- Teams can record their answers.
    
- Teams can create, edit, and delete 3–5 KPIs.
    
- KPI definitions include calculations, baselines, and targets.
    
- Teams can complete the KPI challenge section.
    
- All work persists after refreshing the page.
    
- The facilitator can view all teams' work.
    
- Each team has a presentation-ready view.
    
- The facilitator can record discussion feedback.
    
- The application can export completed team work.
    
- The application works on desktop and tablet screens.
    

The most important requirement is that the app guides participants to think critically about what success means before they start choosing metrics. It should facilitate learning and discussion, not simply collect numbers.