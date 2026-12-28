import { SECTION_BY_QUESTION_ID } from './sections';
import type { Question } from './types';

type RawQuestion = Omit<Question, 'section'>;

const RAW_PART_3: RawQuestion[] = [
  {
    id: 91,
    question:
      'Universal Containers (UC) recently attended a major trade show and received thousands of new leads from event badge scans. UC is struggling to follow up with each lead in a timely, personalized way. Leadership wants to:\n• Qualify and nurture leads 24/7\n• Provide accurate answers to prospect questions\n• Automatically book meetings with qualified prospects\n• Free up reps to focus on building relationships and closing deals\nWhich Agentforce capability should UC implement to meet these goals?',
    options: {
      A: 'Marketing Agent',
      B: 'Pipeline Management',
      C: 'Lead Nurturing Agent',
    },
    correctAnswer: 'C',
    explanation:
      'The Lead Nurturing Agent is purpose-built to qualify leads 24/7, answer prospect questions, and book meetings automatically.',
  },
  {
    id: 92,
    question:
      "Universal Containers (UC) wants to create a prompt template that consistently extracts a customer's specific product model number and quantity from an email inquiry to draft a response back to the customer. Which best practice should UC implement to achieve this goal?",
    options: {
      A: 'Provide clear, positive instructions and use few-shot examples.',
      B: 'Incorporate open-ended questions to encourage detailed responses.',
      C: 'Use a high temperature setting to increase creative output.',
    },
    correctAnswer: 'A',
    explanation:
      'Clear, positive instructions paired with few-shot examples guide the LLM to extract structured details like model numbers and quantities consistently.',
  },
  {
    id: 93,
    question:
      'An Agentforce Specialist is creating a prompt template to assist service reps in drafting responses to customer complaints. To ensure the responses are empathetic and helpful, what is a key element to include in the prompt template?',
    options: {
      A: 'A list of keywords related to customer complaints',
      B: 'A direct instruction to the LLM to role-play as a character',
      C: "The entire history of the customer's previous interactions with the company",
    },
    correctAnswer: 'B',
    explanation:
      'Directing the LLM to adopt a persona or role (e.g., an empathetic customer support representative) sets the right tone for complaint responses.',
  },
  {
    id: 94,
    question:
      'A customer wants to analyze complete agent interactions, from the initial user request through to the final resolution, to better understand agent behavior and response quality. Which Agentforce feature should an Agentforce Specialist recommend?',
    options: {
      A: 'Agent Inspection',
      B: 'Agent Insights',
      C: 'Agent Optimization',
    },
    correctAnswer: 'A',
    explanation:
      'Agent Inspection provides end-to-end visibility into complete agent interactions from initial request through final resolution.',
  },
  {
    id: 95,
    question:
      'Universal Containers has been building an agent using Canvas. It has created an "Issue Refund" action. Business rules dictate that refunds can only be issued if the customer\'s Account_Tier is "Platinum". Currently, the agent relies on its system instructions to check the tier, but it occasionally hallucinates authorization and attempts to call the refund action for Standard customers, resulting in backend errors. How should the Agentforce Specialist use filters to deterministically ensure the agent cannot process the "Issue Refund" action unless the customer meets the criteria?',
    options: {
      A: "Update the agent's system instructions with a strict rule to manually filter out any refund requests if the customer's account tier is not Platinum.",
      B: 'Apply a text filter to the Agent Session that automatically blocks the word "refund" from the user\'s prompt unless they are a Platinum customer.',
      C: 'Configure an Action Condition filter on the "Issue Refund" action so that it is only available to the agent when Account_Tier equals "Platinum".',
    },
    correctAnswer: 'C',
    explanation:
      'An Action Condition filter ensures the "Issue Refund" action is only exposed to the agent when Account_Tier equals "Platinum".',
  },
  {
    id: 96,
    question:
      'Universal Containers (UC) is tracking web activities in Data 360 for a unified contact. It wants to use that information in a prompt template to help extract insights from the data. Assuming that the Contact object is one of the objects associated with the prompt template, what is a valid way for UC to do this?',
    options: {
      A: 'Call the prompt directly from Data 360 with a web tracking activity included in the prompt definition.',
      B: 'Add the activity records as an enrichment related list to the Contact, then pass the Contact into a prompt template workspace using related list grounding.',
      C: 'Create a prompt template that takes a list of all Data 360 activity records as input to pass to the LLM.',
    },
    correctAnswer: 'B',
    explanation:
      'Data 360 data can be surfaced on the Contact via a Data Cloud enrichment related list and then referenced in Prompt Builder using related list grounding.',
  },
  {
    id: 97,
    question:
      'When configuring a file upload based data library, what are the maximum allowed file sizes for text/HTML files and PDF files, respectively?',
    options: {
      A: 'Up to 4 MB for text/HTML files and up to 100 MB for PDF files',
      B: 'Up to 50 MB for both text/HTML files and PDF files',
      C: 'Up to 100 MB for text/HTML files and up to 4 MB for PDF files',
    },
    correctAnswer: 'A',
    explanation:
      'File upload-based data libraries allow up to 4 MB for text/HTML files and up to 100 MB for PDF files.',
  },
  {
    id: 98,
    question:
      'A customer is authenticated and identified as being either bronze, silver, or gold membership level. Those levels define which subagents or actions are available to perform specific tasks as per level-based entitlements. What is the best way to ensure the agent responds appropriately?',
    options: {
      A: 'Use before_reasoning to set custom variables that will be used in filters and flow logic.',
      B: 'Use after_reasoning to set custom variables that will be used in filters and flow logic.',
      C: 'Use Agent Router to set custom variables that will be used in filters and flow logic.',
    },
    correctAnswer: 'A',
    explanation:
      'Setting custom entitlement variables in before_reasoning ensures filters and flow logic have the customer’s membership tier before the reasoning engine selects subagents or actions.',
  },
  {
    id: 99,
    question:
      'Which feature in the Trust Layer helps to minimize the risks of jailbreaking and prompt injection attacks?',
    options: {
      A: 'Data Masking',
      B: 'Prompt Defense',
      C: 'Secure Data Retrieval and Grounding',
    },
    correctAnswer: 'B',
    explanation:
      'Prompt Defense applies system-level guardrails in the Einstein Trust Layer to mitigate jailbreaking and prompt injection attempts.',
  },
  {
    id: 100,
    question:
      'An Agentforce Specialist at Cloud Kicks wants to build a RAG-powered agent grounded in text-based PDF documents. The specialist wants a quick-start approach that automatically generates all underlying components, including the vector data store, search index, retriever, and standard action. Which feature should the specialist use?',
    options: {
      A: 'Ensemble Retriever',
      B: 'Agentforce Data Library',
      C: 'Search Index',
    },
    correctAnswer: 'B',
    explanation:
      'Agentforce Data Library provides a turnkey RAG setup that automatically provisions the vector store, search index, retriever, and grounding action.',
  },
  {
    id: 101,
    question:
      'Universal Containers operates in a regulated industry and must maintain a complete, turn-by-turn audit trail of every agent interaction. Which Agentforce feature provides full visibility into reasoning engine executions, actions, inputs, outputs, and error messages across an entire agent conversation?',
    options: {
      A: 'Agentforce Session Tracing',
      B: 'Agentforce Optimization',
      C: 'Utterance Analysis',
    },
    correctAnswer: 'A',
    explanation:
      'Agentforce Session Tracing records a turn-by-turn audit trail of reasoning steps, actions, inputs, outputs, and errors for every conversation.',
  },
  {
    id: 102,
    question:
      "Universal Containers operates in a regulated industry and has deployed an Agentforce customer service agent handling thousands of interactions per week. The operations team notices that a significant number of conversations result in unexpected escalations, but cannot identify which subagents or actions are consistently underperforming or misconfigured. Which Agentforce feature allows the team to cluster interaction patterns, identify performance gaps across sessions, and apply quality scoring to pinpoint where the agent's configuration needs improvement?",
    options: {
      A: 'Agentforce Optimization',
      B: 'Agentforce Health Monitoring',
      C: 'Agentforce Session Tracing',
    },
    correctAnswer: 'A',
    explanation:
      'Agentforce Optimization clusters interaction patterns across sessions and applies quality scoring to highlight underperforming subagents and actions.',
  },
  {
    id: 103,
    question:
      'Universal Containers (UC) wants to ground a new prompt template with the User related list. What should UC consider?',
    options: {
      A: 'The User related list is not supported in prompt templates.',
      B: 'The User related list should have View All access.',
      C: 'The User related list needs to be included on the record page.',
    },
    correctAnswer: 'A',
    explanation:
      'User related lists are not supported for related list grounding in Prompt Builder templates.',
  },
  {
    id: 104,
    question:
      'Universal Containers is developing an Agentforce Service Agent to handle a complex, multi-step customer onboarding process. To better organize the conversational logic, the Specialist splits the process across two distinct subagents and places the setup configuration for the second step inside the before_reasoning block of the new subagent. During testing, when the agent transitions to this new subagent mid-conversation, the conversation occasionally stalls or behaves unexpectedly. What is the risk the Specialist must consider regarding the execution timing of before_reasoning?',
    options: {
      A: 'The before_reasoning block will only run once and sets immutable variables.',
      B: 'The before_reasoning block runs at the start of the next turn after a transition.',
      C: 'The before_reasoning block only runs on the very first turn after the agent launches.',
    },
    correctAnswer: 'B',
    explanation:
      'When transitioning to a new subagent mid-conversation, its before_reasoning block executes at the start of the next turn, not immediately during the transition turn.',
  },
  {
    id: 105,
    question:
      'When a verified customer in a help center says, "I want to upgrade my service plan," an AI agent needs to complete the following asks:\n• Verify identity and entitlement\n• Create a new quote\n• Calculate a prorated upgrade amount\n• Escalate to an Account Executive (AE) only if the reorder exceeds US$25,000\nWhich type of agent should an Agentforce Specialist build to support this use case?',
    options: {
      A: 'Service Agent to resolve the case end-to-end and create a new opportunity for the sales team',
      B: 'Employee Agent to orchestrate internal logistics and finance',
      C: 'Sales Agent to handle the upsell and large deal escalation',
    },
    correctAnswer: 'C',
    explanation:
      'Handling service plan upgrades, quoting, prorated upsell calculations, and AE escalation for high-value deals is a Sales Agent use case.',
  },
  {
    id: 106,
    question:
      'Universal Containers (UC) wants users to populate the Description field on the Account record by clicking a button on the record page, with the option to preview, regenerate, or manually edit the output before it is saved. The solution must use declarative tools only. Which type of prompt template should UC use?',
    options: {
      A: 'Field Generation',
      B: 'Flex',
      C: 'Sales Email',
    },
    correctAnswer: 'A',
    explanation:
      'Field Generation prompt templates integrate directly with Lightning Record Page fields, letting users generate, preview, regenerate, and edit values before saving.',
  },
  {
    id: 107,
    question:
      "Universal Containers recently deployed a customer service agent to handle common inquiries. After a month of usage, the support manager wants to analyze the agent's performance. They need to view aggregated metrics such as escalation rate to human agents, average session duration, and which topics have the lowest resolution scores so they can prioritize which agent actions need optimization. Which native Salesforce capability should the Specialist use to provide these insights and guide the optimization strategy?",
    options: {
      A: 'Agentforce Observability, leveraging Agent Analytics dashboards and the Session Tracing Data Model to review aggregate performance and drill into specific underperforming interactions',
      B: 'The Einstein Trust Layer Audit Trail, exporting raw JSON logs to measure token usage and temperature settings of every user session',
      C: 'The Salesforce Optimization report, scheduling a monthly scan to identify deprecated subagents and unused agent actions across the org',
    },
    correctAnswer: 'A',
    explanation:
      'Agentforce Observability combines Agent Analytics dashboards and the Session Tracing Data Model to track escalation rates, session duration, and topic resolution scores.',
  },
  {
    id: 108,
    question:
      'Coral Cloud Resorts wants to cover a broad range of user phrasing when testing its FAQ agent. Which Testing Center functionality supports this need?',
    options: {
      A: 'Uploading only a small set of manually written prompts',
      B: 'AI-generated synthetic test utterances based on natural language variations',
      C: 'Relying on live customer logs to capture phrasing diversity after deployment',
    },
    correctAnswer: 'B',
    explanation:
      'Testing Center can generate AI-powered synthetic test utterances that reflect diverse natural-language phrasing variations.',
  },
  {
    id: 109,
    question:
      'During RAG quality testing, an Agentforce Specialist notices that tabular information from a custom Data 360 Document Ingestion Pipeline is losing its context because the data is scattered across multiple separate chunks. What is the most appropriate approach to resolve this?',
    options: {
      A: "Change the search index's parser from the default to Docking.",
      B: 'Use an ensemble retriever to stitch multiple chunks back together dynamically.',
      C: 'Switch the search index configuration to use only keyword search scoring.',
    },
    correctAnswer: 'A',
    explanation:
      'Tabular data losing context across chunks is an ingestion/parsing issue solved by using the Docling parser on the search index, not an ensemble retriever.',
  },
  {
    id: 110,
    question:
      'Universal Containers is configuring a customer service agent and needs to restrict a specific "Process Refund" action so that it is only visible to the reasoning engine when a customer\'s account is flagged as active. An Agentforce Specialist is writing the available when clause in Agent Script to evaluate the @variables.IsActive variable. Which operator should the Agentforce Specialist use for this condition?',
    options: {
      A: 'The Specialist must use the = operator; Agent Script uses = strictly for comparison in conditionals.',
      B: 'Both = and == are valid and interchangeable; the Specialist can use either operator.',
      C: 'The Specialist must use the == operator; Agent Script uses == for both variable assignment and condition comparison.',
    },
    correctAnswer: 'A',
    explanation:
      'In Agent Script, = is used for comparison in conditional expressions such as available when clauses (while := or = is used for assignment depending on context).',
  },
  {
    id: 111,
    question:
      'Universal Containers is deploying a new customer service agent using Agent Script. The Specialist needs to update conversational state, navigate between different subagents, and hand off conversations to a human agent when necessary. To minimize technical debt, the Specialist wants to implement these capabilities without building any custom backend code. Which statement correctly describes how the Specialist can implement these specific requirements?',
    options: {
      A: 'The Specialist can use @utils.setVariables, @utils.transition, and @utils.escalate directly.',
      B: 'The Specialist can use most utilities directly, but @utils.escalate requires a custom Apex class to define the escalation queue.',
      C: 'The Specialist can use most utilities out of the box, but @utils.transition requires a flow to define the target subagent at runtime.',
    },
    correctAnswer: 'A',
    explanation:
      'Agent Script provides built-in @utils.setVariables, @utils.transition, and @utils.escalate utilities out of the box with no custom backend code required.',
  },
  {
    id: 112,
    question:
      'Universal Containers (UC) wants users to populate the Description field on the Account record by clicking a button on the record page, with the option to preview, regenerate, or manually edit the output before it is saved. The solution must use declarative tools only. Which type of prompt template should UC use?',
    options: {
      A: 'Field Generation',
      B: 'Flex',
      C: 'Sales Email',
    },
    correctAnswer: 'A',
    explanation:
      'Field Generation prompt templates enable declarative, in-place field generation with preview, regenerate, and manual editing before saving.',
  },
  {
    id: 113,
    question:
      'Universal Containers is auditing its AI architecture and needs to ensure that its developers are restricted to using only specifically approved large language models (LLMs). How should an Agentforce Specialist manage and prevent unapproved models from being accessed across the organization?',
    options: {
      A: 'Apply an Attribute-Based Access Control (ABAC) policy within the Einstein Trust Layer to block prompts from routing to unapproved LLMs.',
      B: 'Write a strict system instruction within the Agent Builder stating, "Never use external models for reasoning".',
      C: 'Ensure only approved LLMs are enabled in Model Provider section under Einstein setup.',
    },
    correctAnswer: 'C',
    explanation:
      'Org-wide LLM governance is enforced in Einstein Setup under Model Provider by enabling only approved LLMs.',
  },
  {
    id: 114,
    question:
      "Universal Containers' Agentforce Specialist suspects the Service Agent is systematically misclassifying billing dispute intents under a general enquiry topic, causing incorrect actions to execute. The administrator needs to identify this pattern across production sessions without reviewing individual transcripts. What should the specialist recommend?",
    options: {
      A: 'Enable Session Tracing in Agentforce Observability and query the Data 360 Session Tracing Data Model directly, grouping moments by topic classification API name to surface billing dispute intents routed to the incorrect topic at scale.',
      B: 'Use Agent Optimization in Agentforce Studio, which segments production sessions into moments and generates system intent clusters weekly from cross-session analysis.',
      C: 'Upload a representative set of billing dispute utterances to the Agentforce Testing Center and run a batch test comparing expected versus actual topic classifications to identify the scope of the misclassification pattern across production intents.',
    },
    correctAnswer: 'B',
    explanation:
      'Agent Optimization automatically segments production sessions into moments and generates weekly intent clusters so systematic misrouting patterns surface without manual transcript review.',
  },
  {
    id: 115,
    question:
      "Universal Containers wants to ensure that its AI agent's responses consistently reflect the company's unique brand voice and specific quality standards beyond simple pass or fail checks. How should the Agentforce Specialist configure the Testing Center to evaluate this specific criteria?",
    options: {
      A: 'Enable the Coherence quality evaluation.',
      B: 'Use the default Response Evaluation metric.',
      C: 'Create a custom evaluation using a large language model (LLM) judge.',
    },
    correctAnswer: 'C',
    explanation:
      'Custom LLM-as-judge evaluations in Testing Center allow you to score responses against custom brand voice and qualitative criteria.',
  },
  {
    id: 116,
    question:
      'Universal Containers has multiple Salesforce orgs, each with a unique customer service agent where a verification agent must pass customer identity data to downstream agents handling account modifications. The customer ID must remain secure and persistent across agent handoffs without exposure to large language model (LLM) modification. What is the most appropriate configuration?',
    options: {
      A: "Use the Agent API to start the downstream agent's session and pass the verified customer ID as a read-only context variable, ensuring security and preventing LLM alteration.",
      B: 'Store customer identity information in messaging session variables created by the first agent and have other agents read those same variables.',
      C: 'Implement a custom object to temporarily store verification status and have each agent query it via SOQL actions during execution.',
    },
    correctAnswer: 'A',
    explanation:
      'Starting the downstream session via Agent API and passing the verified customer ID as a read-only context variable keeps it secure and tamper-proof from LLM modification.',
  },
  {
    id: 117,
    question:
      "The sales team at a hotel resort would like to generate a guest summary about each guest's interests and provide recommendations based on the activity preferences captured in each guest profile. They want the summary to be available only on the Contact record page. Which AI capability should the team use?",
    options: {
      A: 'Prompt Builder',
      B: 'Flow Builder',
      C: 'Agentforce Builder',
    },
    correctAnswer: 'A',
    explanation:
      'Prompt Builder (e.g., via a Field Generation or Record Summary prompt template) is ideal for generating a tailored guest summary directly on the Contact record page.',
  },
  {
    id: 118,
    question:
      'Universal Containers wants to allow its service agents to query the current fulfillment status of an order with natural language. There is an existing autolaunched flow to query the information from Oracle ERP, which is the system of record for the order fulfillment process. How should an Agentforce Specialist apply the power of conversational AI to this use case?',
    options: {
      A: 'Create a Flex prompt template in Prompt Builder.',
      B: 'Create a custom agent action which calls a flow.',
      C: 'Configure the Integration Flow standard action in Agentforce Builder.',
    },
    correctAnswer: 'B',
    explanation:
      'Wrapping the existing autolaunched Flow in a custom agent action enables the Agentforce agent to invoke it naturally from conversational user requests.',
  },
  {
    id: 119,
    question:
      'Universal Containers (UC) needs to create a sales email with a custom prompt template. UC needs to ground on the following data:\n• Opportunity Products\n• Events near the customer\n• Tone and voice examples\nHow should UC obtain related items?',
    options: {
      A: 'Create a Flex template that takes the records in question as inputs.',
      B: 'Utilize a standard email template and manually insert the required data fields.',
      C: 'Call a prompt-initiated flow to fetch and ground the required data.',
    },
    correctAnswer: 'C',
    explanation:
      'The answer key for Q119 specifies calling a prompt-initiated flow to fetch and ground the required related data into the sales email prompt template.',
  },
  {
    id: 120,
    question:
      "The VP of Service at Universal Containers (UC) requires a report showing weekly deflection rate trends and escalation volumes for the Agentforce Service Agent over the past 90 days. Which approach should the Agentforce Specialist recommend?",
    options: {
      A: "Enable Agentforce Health Monitoring to configure escalation rate alert thresholds and export the resulting trend data into a Tableau dashboard aligned with the VP of Service's reporting requirements.",
      B: 'Use Agent Analytics within Agentforce Observability, which provides Tableau-powered dashboards with prebuilt deflection rate, escalation volume, and abandonment metrics calculated from agent session data stored in Data 360.',
      C: "Query the OTEL-compliant Session Tracing Data Model in Data 360 using CRM Analytics to build a custom dashboard with deflection rate calculations and week-over-week escalation comparisons tailored to UC's reporting standards.",
    },
    correctAnswer: 'B',
    explanation:
      'Agent Analytics in Agentforce Observability provides prebuilt Tableau-powered dashboards for deflection rate trends, escalation volumes, and abandonment metrics.',
  },
  {
    id: 121,
    question:
      'The Agentforce Specialist for Coral Cloud Resorts wants to create an agent that will automate the resolution of a large portion of guest complaints related to their vacation experiences. The agent will be able to offer upgrades, hotel credit, and other complimentary options. The agent will also be in charge of escalating the case to a human when a guest has suffered a major disruption (such as cancellation). Following Salesforce best practices, which type of agent should the Agentforce Specialist create?',
    options: {
      A: 'Employee Agent with a Flex prompt template',
      B: 'Sales Agent with a Flex prompt template',
      C: 'Service Agent with a Flex prompt template',
    },
    correctAnswer: 'C',
    explanation:
      'Automating external guest complaint resolution, offering service credits/upgrades, and escalating cases to human agents is a Service Agent pattern.',
  },
  {
    id: 122,
    question:
      'Universal Containers is testing an agent with a "Reset Password" action restricted by the guard available when @variables.isVerified = True. During a single conversation turn, the large language model (LLM) successfully sets the isVerified flag to true using @utils.setVariables, but fails to invoke the "Reset Password" action immediately afterward. What must the Agentforce Specialist consider regarding how the reasoning engine evaluates action availability?',
    options: {
      A: "The action is available from the start; the reasoning engine's intent to solve the user's issue automatically overrides the available when guard.",
      B: 'The action becomes available immediately; available when conditions dynamically re-evaluate after every variable change within a single turn.',
      C: "The action remains unavailable for that turn; available when conditions control action visibility to the LLM and evaluate before the reasoning cycle begins, so the action won't be callable until the next turn.",
    },
    correctAnswer: 'C',
    explanation:
      'available when guards are evaluated before the reasoning cycle starts, so an action gated by a newly updated variable only becomes visible on the next turn.',
  },
  {
    id: 123,
    question:
      "At Horizon Insurance, the customer service team is reporting that the agent consistently routes claims intake conversations to the Policy Inquiry subagent (formerly known as a topic), even though user intent clearly indicates a claims-related issue. This misrouting persists despite the user clearly expressing the intent to discuss a claim. The Agentforce Specialist added guard conditions but the problem persists. What is most likely causing this incorrect routing in Horizon Insurance's agent?",
    options: {
      A: 'Procedural instructions requiring Salesforce Flows to route to the correct subagent',
      B: 'Use of global instructions to define subagent routing for agents in compliance-regulated environments',
      C: "Overlap in subagent descriptions and entry conditions between 'Claims Intake' and 'Policy Inquiry' subagents",
    },
    correctAnswer: 'C',
    explanation:
      'Overlapping descriptions and entry conditions between competing subagents confuse the reasoning engine and cause consistent misrouting.',
  },
  {
    id: 124,
    question:
      'Ursa Major Solar is developing a help agent that must answer customer questions by grounding prompts in data from both internal knowledge articles and an external partner portal. The Agentforce Specialist configures the agent to use a Data 360 search index. During testing in the Agentforce Builder, the agent occasionally provides conflicting answers, and the specialist needs to differentiate between these two grounding sources to troubleshoot the responses. Which Data 360 process should the specialist review to ensure the origin of the information is accurately identified and made available?',
    options: {
      A: 'The data harmonization process, where raw data is mapped to data model objects (DMOs) and source metadata is standardized to be queried specifically by hybrid retrieves',
      B: 'The Retrieval-Augmented Generation (RAG) synthesis phase, where the large language model (LLM) automatically uses a semantic retrieve to append the source system tag to the final generated output',
      C: 'The Data 360 retriever function process, where retrieved content can be filtered based on source metadata (such as document type or author) to refine results before they are ranked using semantic or hybrid search',
    },
    correctAnswer: 'C',
    explanation:
      'The Data 360 retriever process supports filtering on source metadata (like document type or origin) before ranking, enabling troubleshooting and source differentiation.',
  },
  {
    id: 125,
    question:
      'An Agentforce Specialist builds a new Service Agent that uses a custom action built on a flow. The agent has been tested in a sandbox and is now ready to deploy. What is a key consideration regarding the activation status of the agent in the production environment?',
    options: {
      A: 'The agent must be manually activated in production, regardless of its status in the sandbox.',
      B: 'The agent will automatically be activated upon successful deployment.',
      C: 'The agent will be activated automatically only if the flow is also active.',
    },
    correctAnswer: 'A',
    explanation:
      'Agents are deployed in an inactive state by default and must be manually activated in the target production environment.',
  },
  {
    id: 126,
    question:
      'An insurance company needs a Service Agent to ground its responses based on company-specific PDFs and a comprehensive knowledge base. Which type of retriever should the Agentforce Specialist use to meet this requirement?',
    options: {
      A: 'Dynamic retriever',
      B: 'Individual retriever',
      C: 'Ensemble retriever',
    },
    correctAnswer: 'C',
    explanation:
      'An Ensemble retriever combines results from multiple underlying retrievers (e.g., uploaded PDFs and Salesforce Knowledge) into a unified, ranked result set.',
  },
  {
    id: 127,
    question:
      "Universal Containers has seen a high adoption rate of a new feature that uses generative AI to populate a summary field of a custom object, Competitor Analysis. All sales users have the same profile, but one user can't see the generative AI-enabled field icon next to the summary field. What is the most likely cause of the issue?",
    options: {
      A: 'The prompt template associated with the summary field is not activated for that user.',
      B: 'The user does not have the Prompt Template User permission set assigned.',
      C: 'The user does not have the Generative AI User permission set assigned.',
    },
    correctAnswer: 'C',
    explanation:
      'Users need the Generative AI User (Einstein Generative AI User) permission set assigned to see and use generative AI field icons in Lightning.',
  },
  {
    id: 128,
    question:
      'What is the correct process to leverage Prompt Builder in a Salesforce org?',
    options: {
      A: 'Select the appropriate prompt template type, develop the prompt within the prompt workspace, select resources to dynamically insert CRM-derived grounding data, pick the model to use, and test and validate the generated responses.',
      B: 'Enable the target object for generative prompting, develop the prompt within the prompt workspace, select records to fine-tune and ground the response, enable the Trust Layer, and associate the prompt to an action.',
      C: 'Select the appropriate prompt template type, select a Salesforce standard prompt, determine the object to associate the prompt, select a record to validate against, and associate the prompt to an action.',
    },
    correctAnswer: 'A',
    explanation:
      'The standard Prompt Builder workflow is: choose template type, author in prompt workspace, bind dynamic CRM grounding resources, select the model, and test/validate.',
  },
  {
    id: 129,
    question:
      'An administrator at Universal Containers has successfully deployed a new Service Agent from a sandbox to production using a change set. The Service Agent uses a prompt template that invokes a Salesforce flow to perform a complex calculation. In production, when users interact with the Service Agent, it fails with an error message every time the flow is supposed to run. The flow was included in the change set and is present in production. What is the most likely cause of this issue?',
    options: {
      A: 'The user in production does not have permission to run the flow.',
      B: 'The change set did not include the dependent Apex classes for the flow.',
      C: 'The flow was not manually activated in the production org after deployment.',
    },
    correctAnswer: 'C',
    explanation:
      'Flows deployed via change set arrive inactive by default in production (unless org-wide flow deployment activation is enabled) and must be activated before the agent can invoke them.',
  },
  {
    id: 130,
    question:
      'What is the correct process to leverage Prompt Builder in a Salesforce org?',
    options: {
      A: 'Select the appropriate prompt template type, develop the prompt within the prompt workspace, select resources to dynamically insert CRM-derived grounding data, pick the model to use, and test and validate the generated responses.',
      B: 'Enable the target object for generative prompting, develop the prompt within the prompt workspace, select records to fine-tune and ground the response, enable the Trust Layer, and associate the prompt to an action.',
      C: 'Select the appropriate prompt template type, select a Salesforce standard prompt, determine the object to associate the prompt, select a record to validate against, and associate the prompt to an action.',
    },
    correctAnswer: 'A',
    explanation:
      'Building in Prompt Builder follows: select template type, write the prompt, add CRM grounding resources, select the LLM, and test/validate outputs.',
  },
  {
    id: 131,
    question:
      'Cloud Kicks wants to integrate its agent with its custom website. The goal is for customers to interact with the custom agent chat interface. Which approach provides the framework for the custom web application to communicate with the agent?',
    options: {
      A: 'Agent API',
      B: 'Model Context Protocol (MCP)',
      C: 'Agent to Agent (A2A)',
    },
    correctAnswer: 'A',
    explanation:
      'Agent API is the framework that allows custom websites and third-party frontends to communicate with an Agentforce agent.',
  },
  {
    id: 132,
    question:
      'Universal Containers is developing an Agentforce Service Agent to handle a complex, multi-step customer onboarding process. To better organize the conversational logic, the Agentforce Specialist splits the process across two distinct subagents and places the setup configuration for the second step inside the before_reasoning block of the new subagent. During testing, when the agent transitions to this new subagent mid-conversation – without requiring user confirmation – the conversation occasionally stalls or behaves unexpectedly. What is the risk the Agentforce Specialist must consider regarding the execution timing of before_reasoning?',
    options: {
      A: 'The before_reasoning block only runs on the very first turn after the agent launches.',
      B: 'The before_reasoning block runs at the next iteration of the reasoning loop.',
      C: 'The before_reasoning block will only run once and sets the immutable variables.',
    },
    correctAnswer: 'B',
    explanation:
      'After a mid-conversation transition to a new subagent, its before_reasoning block runs on the next iteration of the reasoning loop rather than synchronously before the transition completes.',
  },
  {
    id: 133,
    question:
      'Universal Containers (UC) wants to incorporate the current order fulfillment status into a prompt for a large language model (LLM). The order status is stored in the external enterprise resource planning (ERP) system. What is the most appropriate data grounding technique that UC should use?',
    options: {
      A: 'External Services merge fields',
      B: 'REST API merge fields',
      C: 'Apex merge fields',
    },
    correctAnswer: 'A',
    explanation:
      'External Services merge fields (or External Object Record merge fields) allow grounding external ERP data dynamically in Prompt Builder. (Note: the source key mistakenly prints "C. REST API merge fields".)',
  },
  {
    id: 134,
    question:
      'Cloud Kicks has long, complex legal agreements. An Agentforce agent must be able to retrieve specific clauses that are often nested within larger sections. The standard chunking method is failing to capture the full context of these clauses. Which chunking strategy should an administrator use to preserve the structure of the documents?',
    options: {
      A: 'Implement a larger chunk size.',
      B: 'Implement a smaller chunk size.',
      C: 'Implement a keyword-based chunking strategy.',
    },
    correctAnswer: 'A',
    explanation:
      'Implementing a larger chunk size preserves broader document structure and surrounding section context for nested clauses in long legal agreements.',
  },
  {
    id: 135,
    question:
      'Universal Containers has built a Service Agent for its hospitality brand grounded on a knowledge data library containing 200 FAQ articles covering reservations, amenities, and cancellation policies. The project team estimates that manually authoring test cases to achieve adequate knowledge coverage would take 3 weeks. A junior administrator proposes that Testing Center can significantly accelerate this process. Which step should an Agentforce Specialist take to generate a comprehensive initial test suite without manual authoring of individual test cases?',
    options: {
      A: 'Upload test cases.',
      B: 'Generate test cases based on the knowledge available to the agent.',
      C: 'Generate test cases based on subagent (formerly known as a topic) and actions.',
    },
    correctAnswer: 'B',
    explanation:
      'Testing Center can automatically generate a comprehensive initial test suite directly from the Knowledge articles available to the agent.',
  },
];

export const QUESTIONS_PART_3: Question[] = RAW_PART_3.map((q) => ({
  ...q,
  section: SECTION_BY_QUESTION_ID[q.id],
}));
