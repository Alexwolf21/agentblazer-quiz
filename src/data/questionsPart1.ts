import { SECTION_BY_QUESTION_ID } from './sections';
import type { Question } from './types';

type RawQuestion = Omit<Question, 'section'>;

const RAW_PART_1: RawQuestion[] = [
  {
    id: 1,
    question:
      'Universal Containers needs to create Data Cloud reports to understand agent behavior. Which data lake object (DLO) represents an overarching container capturing contiguous interactions with one or more AI agents?',
    options: {
      A: 'AIAgentSession',
      B: 'AIAgentInteraction',
      C: 'AIAgentInteractionMessage',
    },
    correctAnswer: 'A',
    explanation:
      'AIAgentSession is the top-level container DLO that captures a contiguous session of interactions with one or more AI agents, whereas AIAgentInteraction and AIAgentInteractionMessage represent individual turns and messages within a session.',
  },
  {
    id: 2,
    question:
      'Universal Containers (UC) has registered an external service and created a template-triggered prompt flow that invokes the external service to fetch data from a REST API. UC now needs to make the response data from the external service usable inside a prompt template as a merge field when the template runs. How should UC meet this requirement?',
    options: {
      A: "Use the 'Add Prompt Instructions' flow element.",
      B: 'Use External Service Record merge fields.',
      C: 'Convert the JSON to an XML merge field.',
    },
    correctAnswer: 'B',
    explanation:
      'External Service Record merge fields allow data returned from a registered external service to be referenced directly inside a prompt template when it executes.',
  },
  {
    id: 3,
    question:
      'Universal Containers (UC) wants to deploy an Agentforce Service Agent to support customers via a web experience. UC uses a Digital Experience site and wants to enable messaging for logged in users. The customer needs to pass the membership number to the agent for which a pre chat variable is available. What is a required step to connect the agent to the Digital Experience site using Messaging for In-App and Web?',
    options: {
      A: 'Configure MuleSoft to establish a secure API tunnel between the agent and the Digital Experience site.',
      B: 'Configure a messaging Lightning web component using standard or custom Lightning Type for Agentforce.',
      C: 'Create an Omni-Channel flow that routes messages to the agent.',
    },
    correctAnswer: 'B',
    explanation:
      'Connecting an Agentforce Service Agent to a Digital Experience site with Messaging for In-App and Web requires configuring a messaging Lightning Web Component using a standard or custom Lightning Type for Agentforce.',
  },
  {
    id: 4,
    question:
      "Global Finance Corp (GFC) is expanding its Agentforce rollout from a basic customer service agent to a suite of specialized agents handling Fraud Detection, Loan Origination, and Billing. GFC operates entirely within a single, global Salesforce instance. The CIO wants to ensure that as the number of specialized agents scales, the company maintains strict, centralized control over security guardrails and user context, ensuring customers do not have to repeat themselves when their request spans multiple departments. What is a reasonable architectural approach to achieve this level of scalability and control?",
    options: {
      A: "Implement a Multi-Org, Multi-Agent (MOMA) architecture connected via the Agent-to-Agent (A2A) protocol to safely isolate each department's agent.",
      B: 'Deploy a Single-Org, Multi-Agent (SOMA) architecture using a primary Orchestrator agent to manage shared context natively and route sub-tasks to specialized agents.',
      C: 'Use the Model Context Protocol (MCP) to federate multiple external, third-party agents directly into the existing Agentforce Service console.',
    },
    correctAnswer: 'B',
    explanation:
      'When all specialized agents operate within a single Salesforce org and require centralized guardrails and shared user context, a Single-Org, Multi-Agent (SOMA) architecture with a primary Orchestrator agent is the recommended pattern.',
  },
  {
    id: 5,
    question:
      "Universal Containers (UC) uses an agent to handle customer service inquiries. UC recently partnered with an external logistics provider that operates its own autonomous AI agent. When a customer requests a complex international shipping reroute, the UC Agent needs to securely communicate, negotiate routing terms, and delegate execution of the reroute directly to the logistics provider's AI agent. Which open standard multi-agent protocol is specifically designed to facilitate this autonomous task delegation and negotiation between independent AI agents?",
    options: {
      A: 'Agent-to-Agent (A2A) Protocol',
      B: 'Model Context Protocol (MCP)',
      C: 'OpenAPI Specification (OAS)',
    },
    correctAnswer: 'A',
    explanation:
      'The Agent-to-Agent (A2A) Protocol is the open standard designed for independent AI agents across organizations or platforms to communicate, negotiate, and delegate tasks autonomously.',
  },
  {
    id: 6,
    question:
      'Cloud Kicks wants to integrate its agent with its custom website. The goal is for customers to interact with the custom agent chat interface. Which approach provides the framework for the custom web application to communicate with the agent?',
    options: {
      A: 'Agent API',
      B: 'Agent-to-Agent (A2A)',
      C: 'Model Context Protocol (MCP)',
    },
    correctAnswer: 'A',
    explanation:
      'The Agent API provides the programmatic REST/streaming framework for external custom web applications and custom chat UIs to communicate directly with an Agentforce agent.',
  },
  {
    id: 7,
    question:
      'Universal Containers is building an Agentforce Service Agent to handle order cancellations. The Specialist needs to ensure that a critical "Check Cancellation Eligibility" action is executed deterministically on every relevant turn, without relying on the reasoning engine\'s discretion to choose the tool. During a code review, a junior developer asks why the Specialist called the action using the run @actions.name command instead of simply listing the action under the reasoning actions: block. What must the Specialist explain regarding the difference between these two invocation methods?',
    options: {
      A: 'Both patterns execute the action on every turn automatically; the difference is purely syntactic, as the run command is simply the newer notation for Agent Script.',
      B: 'The run command is only valid when nested inside reasoning actions: blocks to pass parameters; the Specialist must list it under reasoning actions: for the LLM to access it.',
      C: 'Listing an action under reasoning actions: makes it a subjective tool that the LLM decides whether to call; calling it with the run command forces guaranteed execution every time.',
    },
    correctAnswer: 'C',
    explanation:
      'Actions listed under reasoning actions: are optional tools the LLM chooses whether to invoke, whereas calling an action with the procedural run command guarantees deterministic execution.',
  },
  {
    id: 8,
    question:
      'Universal Containers (UC) wants to deploy an Agentforce Service Agent to support customers via a web experience. UC uses a Digital Experience site and wants to enable messaging for logged-in users. The customer needs to pass the membership number to the agent for which a pre-chat variable is available. What is a required step to connect the agent to the Digital Experience site using Enhanced chat?',
    options: {
      A: 'Configure a messaging Lightning web component using standard or custom Lightning Type for Agentforce.',
      B: 'Configure MuleSoft to establish a secure API tunnel between the agent and the Digital Experience site.',
      C: 'Create an Omni-Channel flow that routes messages to the agent.',
    },
    correctAnswer: 'A',
    explanation:
      'To connect an Agentforce Service Agent to a Digital Experience site with Enhanced Chat and support custom/pre-chat data, you configure a messaging Lightning Web Component using standard or custom Lightning Types for Agentforce.',
  },
  {
    id: 9,
    question:
      'Universal Containers (UC) is implementing an Agentforce Service Agent to assist customers. The agent must be able to retrieve information from proprietary policy documents stored as PDFs and ensure its responses are grounded exclusively in this approved company data, rather than generic LLM knowledge. The project team requires the fastest and least complex setup possible, minimizing manual configuration of backend data components. Which approach should the Agentforce Specialist take to satisfy these requirements?',
    options: {
      A: "Upload the PDFs to Salesforce Files and configure the agent's Topic Instructions to dynamically read the files at runtime.",
      B: 'Manually upload the PDFs into Data 360 as Unstructured Data Model Object (UDMO) type and select "create a new Agentforce Data Library mapping" option.',
      C: 'Create an Agentforce Data Library (ADL) and upload the PDF policy documents directly to the library.',
    },
    correctAnswer: 'C',
    explanation:
      'Creating an Agentforce Data Library (ADL) and uploading the PDFs directly automates the creation of the search index, retriever, and grounding setup with minimal manual backend configuration.',
  },
  {
    id: 10,
    question:
      'Universal Containers (UC) needs to create a sales email with a custom prompt template. UC needs to ground on the following data:\n• Opportunity Products\n• Events near the customer\n• Tone and voice examples\nHow should UC obtain related items?',
    options: {
      A: 'Utilize a standard email template and manually insert the required data fields.',
      B: 'Create a Flex template that takes the records in question as inputs.',
      C: 'Call a prompt-initiated flow to fetch and ground the required data.',
    },
    correctAnswer: 'B',
    explanation:
      'A Flex prompt template lets you define multiple arbitrary record or resource inputs so you can ground the prompt on Opportunity Products, nearby Events, and tone/voice examples together.',
  },
  {
    id: 11,
    question:
      'An Agentforce Specialist is building a multi-step onboarding workflow using agent actions. The workflow includes four sequential steps: account creation, profile setup, settings configuration, and finalization. After the create_account action executes successfully, the system must immediately send a verification email without requiring an additional user interaction. Which approach should the specialist use to ensure the verification email is automatically triggered after account creation?',
    options: {
      A: 'Add the send_verification logic inside the procedural instructions so it executes before profile setup finishes.',
      B: 'Configure the send_verification action to be available when account_created = True and wait for the agent to call it in the next step.',
      C: "Use the keyword 'run' within the create_account action to chain the send_verification action as a follow-up.",
    },
    correctAnswer: 'C',
    explanation:
      "Using the 'run' keyword chains the follow-up send_verification action deterministically right after create_account completes, without waiting for another reasoning turn or user prompt.",
  },
  {
    id: 12,
    question:
      'An Agentforce Specialist is creating a custom action in Agentforce. Which option is available for the Agentforce Specialist to choose for the custom agent action?',
    options: {
      A: 'Flows',
      B: 'Apex trigger',
      C: 'SOQL',
    },
    correctAnswer: 'A',
    explanation:
      'Custom agent actions in Agentforce can be built on Salesforce Flows, Apex invocable methods, or Prompt Templates—not Apex triggers or raw SOQL.',
  },
  {
    id: 13,
    question:
      'Pinnacle Healthcare is enhancing its agent and Agent Script implementation to improve patient scheduling and care coordination. The head of compliance has identified a need to ensure deterministic behavior for agents when verifying patient information before scheduling appointments. The process must enforce compliance by gating downstream actions (for example, scheduling) until patient verification is complete. What is the most appropriate approach the Agentforce Specialist should recommend while adhering to standard configuration guidelines?',
    options: {
      A: 'Use template expressions in the action descriptions to dynamically display instructions based on the verification status.',
      B: "Use '@utils.setVariables' to update a mutable session variable for patient verification status and gate scheduling actions with 'available when'.",
      C: "Call a custom Apex '@InvocableMethod' to enforce the verification logic and dynamically update the scheduling action availability.",
    },
    correctAnswer: 'B',
    explanation:
      "Updating a mutable session variable via '@utils.setVariables' and gating downstream actions with an 'available when' condition is the standard declarative/Agent Script way to enforce deterministic compliance.",
  },
  {
    id: 14,
    question:
      'Which useful metrics does Agentforce Observability provide to a customer service team related to a Customer Service Agent?',
    options: {
      A: 'Call deflection rates, cost per interaction, and memory consumption',
      B: 'Call deflection rates, productivity, and abandoned session rates',
      C: 'Call deflection rates, abandoned session rates, and user intent ratings',
    },
    correctAnswer: 'B',
    explanation:
      'Agentforce Observability surfaces operational service metrics including call deflection rates, productivity, and abandoned session rates.',
  },
  {
    id: 15,
    question:
      'Cloud Kicks (CK) is developing a prompt template in a sandbox and has created multiple saved versions during testing. CK is now preparing to move the template to production. What is a consideration when deploying the template to production?',
    options: {
      A: 'Deploying a template requires all previous versions to be manually activated before deployment can succeed.',
      B: 'Deploying a template automatically removes all prior versions and replaces them with the deployed version in production.',
      C: 'Deploying a prompt template includes all versions of the prompt template that are in the source org to the target org.',
    },
    correctAnswer: 'C',
    explanation:
      'When deploying a prompt template metadata component from a source org to a target org, all saved versions of that prompt template in the source org are included in the deployment.',
  },
  {
    id: 16,
    question:
      'Universal Containers wants to assign agents to improve department efficiency. Which configuration ensures the right tasks are handled by the right agents?',
    options: {
      A: 'Sales Coach Agent for lead and Service Agent for HR requests, and Support tickets to ensure cases are available',
      B: 'Lead Nurturing Agent for lead qualification, Service Agent for support tickets, Employee Agent for HR requests',
      C: 'One Service Agent to efficiently handle each of these scenarios, which reduces the number of agent types needed for support',
    },
    correctAnswer: 'B',
    explanation:
      'Each Agentforce agent type is purpose-built for its domain: Lead Nurturing Agent for lead qualification, Service Agent for external support tickets, and Employee Agent for internal HR requests.',
  },
  {
    id: 17,
    question:
      "Universal Containers' Service Agent executes a flow action to retrieve Opportunity records. The Opportunity object has an organization-wide default (OWD) of Private. The agent returns no results despite matching records existing and the flow logic being correctly configured. Which resolution strictly adheres to the principle of least privilege?",
    options: {
      A: "Add the required object permissions to the Einstein Service Agent User's permission set and configure appropriate sharing rules.",
      B: 'Set the agent action flow to run in System Mode - without sharing.',
      C: "Change the Opportunity object's OWD to Public Read Only so the Einstein Service Agent User can access records.",
    },
    correctAnswer: 'A',
    explanation:
      'Granting only the required object permissions to the Einstein Service Agent User permission set and using targeted sharing rules preserves least privilege, unlike System Mode without sharing or opening OWD org-wide.',
  },
  {
    id: 18,
    question:
      'Universal Containers (UC) is using related list merge fields in a prompt template associated with an Account object in Prompt Builder. What should UC consider?',
    options: {
      A: 'Prompt generation will yield no response when there is no related list associated with an Account in runtime.',
      B: 'The Activities related list on the Account object is not supported because it is a polymorphic relationship.',
      C: 'If person accounts have been enabled, merge fields will not be available for the Account object.',
    },
    correctAnswer: 'B',
    explanation:
      'In Prompt Builder, the Activities related list on Account is not supported for related list merge fields because Activity relationships are polymorphic.',
  },
  {
    id: 19,
    question:
      "Which part of the Einstein Trust Layer architecture leverages an organization's own data within a large language model (LLM) prompt to confidently return relevant and accurate responses?",
    options: {
      A: 'Dynamic Grounding',
      B: 'Prompt Defense',
      C: 'Data Masking',
    },
    correctAnswer: 'A',
    explanation:
      "Dynamic Grounding enriches the LLM prompt with the organization's own CRM and Data Cloud records so responses are accurate and grounded in real business data.",
  },
  {
    id: 20,
    question:
      "Universal Containers has configured an agent to handle customer return requests. When a customer initiates a return, the agent must calculate a specific restocking fee. The agent needs to quote this exact fee to the customer and then reuse that same fee amount when summarizing the final refund. The Agentforce Specialist needs to ensure the agent uses deterministic logic to calculate the fee and consistently reuses the exact same value without guessing or hallucinating. How should the specialist configure the agent to achieve this behavior?",
    options: {
      A: "Execute a flow as an agent action to calculate the fee, and make the flow's output directly available to the agent response. The agent will be able to continue to use this value from memory.",
      B: "Define a context variable for the fee. Execute a flow as an agent action to calculate the fee, and assign the flow's output to that context variable, and have the agent reference that variable in its responses.",
      C: "Provide the mathematical formula for the restocking fee in the agent's system instructions and instruct it to remember the result for reuse.",
    },
    correctAnswer: 'B',
    explanation:
      'Calculating the fee deterministically in a Flow and storing the result in a context variable ensures the exact value is preserved and reused consistently without LLM recalculation or hallucination.',
  },
  {
    id: 21,
    question:
      "Universal Containers (UC) wants to create a prompt template that consistently extracts a customer's specific product model number and quantity from an email inquiry to draft a response back to the customer. Which best practice should UC implement to achieve this goal?",
    options: {
      A: 'Incorporate open-ended questions to encourage detailed responses.',
      B: 'Provide clear, positive instructions and use few-shot examples.',
      C: 'Use a high temperature setting to increase creative output.',
    },
    correctAnswer: 'A',
    explanation:
      'The provided question bank marks A as the answer for Q21 (note: in standard Prompt Builder best practices—and in Q92—providing clear, positive instructions and few-shot examples is recommended for consistent extraction).',
  },
  {
    id: 22,
    question:
      'When configuring a file upload-based data library, what are the maximum allowed file sizes for text/HTML files and PDF files, respectively?',
    options: {
      A: 'Up to 100 MB for text/HTML files and up to 4 MB for PDF files',
      B: 'Up to 50 MB for both text/HTML files and PDF files',
      C: 'Up to 4 MB for text/HTML files and up to 100 MB for PDF files',
    },
    correctAnswer: 'C',
    explanation:
      'File upload-based Agentforce Data Libraries support up to 4 MB for text/HTML files and up to 100 MB for PDF files.',
  },
  {
    id: 23,
    question:
      'Cloud Kicks (CK) recently finished the development of a new prompt template that uses its own large language model (LLM). When trying to deploy the change set, CK is getting an error related to the LLM used in the prompt template. What should the Agentforce Specialist consider?',
    options: {
      A: 'The prompt should specify that it is a custom LLM.',
      B: 'LLM API name should match in sandbox and production.',
      C: 'The prompt template should be deactivated before deployment.',
    },
    correctAnswer: 'B',
    explanation:
      'When deploying a prompt template that references a custom BYOLLM, the LLM API name configured in Einstein Studio must match identically between the sandbox and production orgs.',
  },
  {
    id: 24,
    question:
      'Universal Containers is implementing a customer verification process for its service agent where sensitive account information can only be accessed after the customer passes identity verification. The Agentforce Specialist needs to ensure this security rule is enforced deterministically, preventing the large language model (LLM) from bypassing the verification requirement to execute the account lookup action. What should the specialist configure to manage this deterministic behavior?',
    options: {
      A: 'Configure a Prompt Defense policy in the Einstein Trust Layer to mask the sensitive account data from the reasoning engine until the user successfully completes the verification process.',
      B: 'Store the user\'s verification status in a custom variable and apply an available "when" filter condition to the account lookup action, making the action invisible to the reasoning engine until the variable evaluates to true.',
      C: 'Add explicit natural language instructions within the subagent (formerly known as a topic) definition instructing the large language model (LLM) to always prioritize the customer verification action before proceeding to the account lookup action.',
    },
    correctAnswer: 'B',
    explanation:
      'Using an available "when" filter condition tied to a custom verification status variable hides the account lookup action from the reasoning engine until verification succeeds, enforcing deterministic security.',
  },
  {
    id: 25,
    question:
      "Cloud Kicks (CK) is launching a new partner portal on Experience Cloud. CK wants to provide partners with an agent that can answer questions about product specifications from the knowledge base and allow them to submit a new Lead for a potential customer they've identified. The agent must be accessible only to authenticated partner users on the portal. Which agent type is required to meet this requirement?",
    options: {
      A: 'Service Agent',
      B: 'Sales Agent',
      C: 'Commerce Agent',
    },
    correctAnswer: 'A',
    explanation:
      'An Agentforce Service Agent is designed for external customer and partner portals (Experience Cloud) to answer knowledge questions and execute service/lead actions for portal users.',
  },
  {
    id: 26,
    question:
      "A company built a custom Apex action invoked by an Employee Agent to fetch data from an external API. The callout method uses the current user's Salesforce session ID to authenticate the callout. The external callout works perfectly in the UI, but silently fails when the agent triggers it. What is the architectural best practice to fix this?",
    options: {
      A: "Explicitly extend the Apex class security to the logged-in user's profile.",
      B: 'Ensure the Employee Agent is assigned the AgentforceServiceAgentUserPsg.',
      C: 'Replace the session ID retrieval with a Named Credential.',
    },
    correctAnswer: 'C',
    explanation:
      'Agent-invoked Apex runs in an asynchronous/headless context where a UI session ID is not valid for external callouts; Named Credentials securely manage authentication regardless of session context.',
  },
  {
    id: 27,
    question:
      "An Agentforce Specialist at Universal Containers (UC) is building with no-code tools only. They have many small accounts that are only touched periodically by a specialized sales team, and UC wants to maximize the sales operations team's time. UC wants to help prep the sales team for calls by:\n• Summarizing past purchases\n• Displaying products the contact has shown interest in (with data captured via Data 360)\n• Providing a recap of past email and phone conversations that have transcripts\nWhich approach should the Agentforce Specialist recommend to achieve this goal?",
    options: {
      A: 'Use a prompt template grounded on CRM and Data 360 data using standard foundation models.',
      B: 'Fine-tune the standard foundational model due to the complexity of the data.',
      C: "Deploy UC's own custom foundational model on this data first.",
    },
    correctAnswer: 'A',
    explanation:
      'A no-code prompt template grounded in CRM and Data 360 data using Salesforce standard foundation models meets all summarization requirements without custom model training.',
  },
  {
    id: 28,
    question:
      'Universal Containers needs to create Data 360 reports to understand agent behavior. Which data lake object (DLO) represents a container capturing contiguous interactions with one or more AI agents?',
    options: {
      A: 'AIAgentInteraction',
      B: 'AIAgentSession',
      C: 'AIAgentInteractionMessage',
    },
    correctAnswer: 'B',
    explanation:
      'AIAgentSession is the DLO representing the overarching session container that groups contiguous interactions with one or more AI agents.',
  },
  {
    id: 29,
    question:
      'Universal Containers (UC) needs to ensure that its agent can immediately process customer returns by validating order eligibility before proceeding with the return process. UC wants to maintain a natural conversational flow for customers while ensuring that the order validation step is strictly followed. What should the Agentforce Specialist do to achieve the desired outcome?',
    options: {
      A: 'Use Salesforce Flow to guide the large language model (LLM) in handling order validation and the return process.',
      B: 'Use a custom Apex @InvocableMethod to handle the entire return process.',
      C: 'Use procedural instructions in the Agent Script to enforce the order validation step.',
    },
    correctAnswer: 'C',
    explanation:
      'Procedural instructions in Agent Script enforce strict, deterministic execution of the validation step while allowing declarative instructions to preserve natural conversation.',
  },
  {
    id: 30,
    question:
      "Universal Containers has developed an agent for loan origination workflows that must handle both non-determinism and strict regulatory compliance requirements. The agent needs to ensure that identity verification and credit check steps execute in a precise sequence without deviation. Which statement correctly differentiates these two instruction patterns in Agent Script's hybrid reasoning approach?",
    options: {
      A: 'Declarative instructions require Flow execution for business logic, while procedural instructions are native to Agent Script but cannot access external systems or APIs.',
      B: "Declarative instructions provide conversational flexibility through large language model (LLM) interpretation, while procedural instructions use the '->' prefix to enforce guaranteed execution order with run, if, and transitions.",
      C: 'Declarative instructions only work in Canvas View for visual editing, while procedural instructions require Script View and cannot be represented in the visual interface.',
    },
    correctAnswer: 'B',
    explanation:
      "In Agent Script's hybrid reasoning, declarative instructions give the LLM conversational flexibility, while procedural instructions ('->' prefix with run, if, transitions) guarantee deterministic order.",
  },
  {
    id: 31,
    question:
      'Universal Containers (UC) has a Flex prompt template that has been used for the last 3 months to answer questions based on user input. Now, UC wants to give a PDF as a second input. What is the best approach for the Agentforce Specialist to meet this requirement?',
    options: {
      A: 'Reindex in order to add a new resource to an existing template.',
      B: 'Add a Resource anytime by navigating to the Resources section and configuring inputs.',
      C: 'Discard the current Flex template and create a new one with a resource.',
    },
    correctAnswer: 'B',
    explanation:
      'Flex prompt templates allow you to add or modify inputs anytime from the Resources section without recreating the template.',
  },
  {
    id: 32,
    question:
      'An Agentforce Specialist deployed a Service Agent to an Experience Cloud site and enabled Credential Based User Verification. The specialist notices that all DML record updates are showing the "LastModifiedUser" as the authenticated Community User instead of the Agent User. What should the specialist explain to the business about the effect on audit fields?',
    options: {
      A: 'Credential-Based User Verification has been enabled which in turn respects all sharing and field-level security.',
      B: 'The Flow execution mode for the agent is set to System Context Without Sharing.',
      C: 'Token-Based User Verification has been enabled which in turn respects all sharing and field-level security.',
    },
    correctAnswer: 'A',
    explanation:
      'With Credential-Based User Verification enabled, the agent acts in the context of the verified Community User, so DML audit fields reflect that user and all sharing and field-level security rules are respected.',
  },
  {
    id: 33,
    question:
      'Universal Containers is deploying two agents simultaneously: an internal Sales Productivity Agent for employees and a customer-facing Service Agent on its Experience Cloud site. An Agentforce Specialist is configuring permissions and needs to understand the correct security context for each. Which statement accurately describes the execution model?',
    options: {
      A: "The customer-facing Service Agent inherits the security context of the Experience Cloud site's guest user profile by default, requiring guest profile object permissions for all actions the agent executes.",
      B: "The internal Sales Productivity Agent executes actions using the authenticated Salesforce employee's own permissions, while the customer-facing Service Agent executes actions as a dedicated Einstein Service Agent User with its own permission set.",
      C: 'Both agents execute actions as a dedicated Einstein Service Agent User with its own permission set that is configured as required for the agent.',
    },
    correctAnswer: 'B',
    explanation:
      'Employee-facing agents run under the authenticated employee’s permissions, whereas customer-facing Service Agents execute actions under a dedicated Einstein Service Agent User and its assigned permission set.',
  },
  {
    id: 34,
    question:
      'Universal Containers has configured an agent to handle customer return requests. When a customer initiates a return, the agent must calculate a specific restocking fee. The agent needs to quote this exact fee to the customer and then reuse that same fee amount when summarizing the final refund. The Specialist needs to ensure the agent uses deterministic logic to calculate the fee and consistently reuses the exact same value without guessing or hallucinating. How should the specialist configure the agent to achieve this behavior?',
    options: {
      A: "Define a context variable for the fee. Execute a flow as an agent action to calculate the fee, assign the flow's output to that context variable, and have the agent reference that variable in its responses.",
      B: "Execute a flow as an agent action to calculate the fee, and make the flow's output directly available to the agent response. The agent will be able to continue to use this value from memory.",
      C: "Provide the mathematical formula for the restocking fee in the agent's system instructions and instruct it to remember the result for reuse.",
    },
    correctAnswer: 'A',
    explanation:
      'Storing the deterministic Flow output in a context variable guarantees the agent references the exact same restocking fee across turns without hallucinating.',
  },
  {
    id: 35,
    question:
      'The support team at Coral Cloud Resorts needs to create a Flex prompt template that summarizes complex case histories for agent handoffs. The goal is to ensure summaries are concise and follow a specific three-part structure: Issue, Steps Taken, and Next Action. What should an Agentforce Specialist recommend to ensure consistent data output?',
    options: {
      A: 'Use chain-of-thought reasoning.',
      B: 'Define the desired output structure with explicit headings in the instruction.',
      C: 'Use a prompt template-triggered flow to format responses.',
    },
    correctAnswer: 'B',
    explanation:
      'Specifying the exact output format with explicit headings (Issue, Steps Taken, Next Action) in the prompt instructions ensures consistent, structured summaries.',
  },
  {
    id: 36,
    question:
      'Northern Trail Outfitters is testing an agent connected to an Agentforce Data Library. The agent successfully retrieves the correct data from the library, but delivers the response to the user as raw JSON structures instead of grammatically correct conversational language. Which quality evaluation scores poorly in this scenario?',
    options: {
      A: 'Coherence',
      B: 'Conciseness',
      C: 'Completeness',
    },
    correctAnswer: 'A',
    explanation:
      'Coherence evaluates whether the agent’s response is well-formed, readable, and grammatically natural rather than raw JSON or disjointed text.',
  },
  {
    id: 37,
    question:
      'An Agentforce Specialist wants to troubleshoot an agent that is hallucinating weblinks. The agent has an action that uses a prompt template, which is using a knowledge retriever, to generate the output text that the agent will use. What is an appropriate step to find the root cause of the hallucination behavior?',
    options: {
      A: 'Examine the subagent (formerly known as a topic) name and classification description for hallucination guardrails.',
      B: 'Examine the prompt instructions and contents of the chunks shown in the resolved prompt output.',
      C: 'Examine the subagent instructions (formerly known as a topic instructions) and ensure the word "ALWAYS" is used in the hallucination guardrails.',
    },
    correctAnswer: 'B',
    explanation:
      'Inspecting the resolved prompt output and the retrieved chunks reveals whether the prompt instructions or the retrieved source chunks are causing fabricated links.',
  },
  {
    id: 38,
    question:
      'An Agentforce Specialist at Universal Containers is trying to set up a new Field Generation prompt template. They take the following steps:\n1. Create a new Field Generation prompt template.\n2. Choose Case as the object type.\n3. Select the custom field AI_Analysis__c as the target field.\nAfter creating the prompt template, the Agentforce Specialist saves, tests, and activates it. However, when they go to a case record, the AI Analysis field does not show the (Sparkle) icon on the Edit pencil. When the Agentforce Specialist was editing the field, it was behaving as a normal field. Which critical step did the Agentforce Specialist miss?',
    options: {
      A: 'They forgot to edit the Lightning page layout and associate the field to a prompt template.',
      B: 'They forgot to reactivate the Lightning page layout for the Case object after activating their Field Generation prompt template.',
    },
    correctAnswer: 'A',
    explanation:
      'Field Generation prompt templates must be explicitly bound to the target field in the Lightning Record Page (via Dynamic Forms / Lightning App Builder) for the AI Sparkle icon to appear.',
  },
  {
    id: 39,
    question:
      'In a knowledge-based data library configuration, what is the primary difference between the identifying fields and the content fields?',
    options: {
      A: 'Identifying fields help locate the correct knowledge article, while content fields enrich AI responses with detailed information.',
      B: 'Identifying fields categorize articles for indexing purposes, while content fields provide a brief summary for display.',
      C: 'Identifying fields highlight key terms for relevance scoring, while content fields store the full text of the article for retrieval.',
    },
    correctAnswer: 'A',
    explanation:
      'Identifying fields (like Title or Summary) help locate the relevant Knowledge article, while content fields supply the detailed body text used to ground and enrich AI responses.',
  },
  {
    id: 40,
    question:
      'Before deploying a Retrieval Augmented Generation (RAG) solution into production, an Agentforce Specialist wants to evaluate whether their individual custom retrievers are surfacing the most relevant chunks for specific queries without writing any code. Which tool should the specialist use to test the retriever?',
    options: {
      A: 'The Retriever Playground',
      B: 'Agentforce Testing Center',
      C: 'Data 360 Query Editor',
    },
    correctAnswer: 'A',
    explanation:
      'The Retriever Playground in Einstein Studio / Data 360 lets specialists interactively test queries against individual retrievers and inspect returned chunks with no code.',
  },
  {
    id: 41,
    question:
      'Universal Containers uses Agentforce to manage its customer service operations. However, the company uses a completely separate, third-party AI agent system to manage its warehouse logistics. UC wants the Agentforce customer service agent to be able to seamlessly request shipping reroutes and collaborate autonomously with the warehouse agent. Which open standard protocol is specifically designed to facilitate this exact type of cross-platform collaboration?',
    options: {
      A: 'Model Context Protocol (MCP)',
      B: 'Advanced Data Retrieval (ADR) standard',
      C: 'Agent-to-Agent (A2A) protocol',
    },
    correctAnswer: 'C',
    explanation:
      'The Agent-to-Agent (A2A) protocol enables autonomous, cross-platform collaboration and task delegation between independent AI agents.',
  },
  {
    id: 42,
    question:
      "Universal Containers is building an Agentforce Service Agent to handle password resets. The agent must first verify the customer's identity using an email verification code, then once identity is confirmed the agent must execute the organization's existing password reset Flow. The identity verification subagent is already configured. Which implementation approach should the Agentforce Specialist recommend?",
    options: {
      A: "Create an agent action referencing the password reset Flow, assign it to the identity verification subagent, and call it deterministically from the subagent's reasoning block using Agent Script conditional logic.",
      B: "Create a separate subagent named Password Reset, configure it with an action that invokes the Flow, and pass the identity verification variable as context so the subagent's instructions can reference the verified status before proceeding.",
      C: "Add an instruction to the identity verification subagent directing the agent to trigger the password reset Flow once identity is confirmed, and store the customer's reset intent in a conversation variable so the reasoning engine can reference it when deciding whether to proceed.",
    },
    correctAnswer: 'B',
    explanation:
      'Separating Password Reset into its own dedicated subagent with an action invoking the Flow and passing the verification status as context keeps subagents modular and reusable.',
  },
  {
    id: 43,
    question:
      'Universal Containers (UC) has a new AI project. What should UC consider when adding a related list on the Account page to be used in the prompt template?',
    options: {
      A: 'Prompt Builder must be used to assign the fields from the related list as a JSON format.',
      B: 'After selecting a related list from the Account, use the field picker to choose merge fields in Prompt Builder.',
      C: 'The fields for the related list are based on the default page layout of the Account for the current user.',
    },
    correctAnswer: 'B',
    explanation:
      'In Prompt Builder, after choosing a related list on the Account object, you use the field picker to select the specific merge fields to include in the prompt.',
  },
  {
    id: 44,
    question:
      'Pacific Distribution Co. is implementing a system to manage partner order support and inventory inquiries. The company needs to ensure that large documents are processed effectively to improve retrieval accuracy when agents respond to partner queries. Understanding how documents are broken down and indexed is crucial for this implementation. What is a key characteristic of the chunking process?',
    options: {
      A: 'Chunking breaks large documents into smaller units called passages.',
      B: 'The chunking process returns entire documents to the large language model (LLM) for processing.',
      C: 'Chunking strategies are interchangeable and do not affect the retrieval process.',
    },
    correctAnswer: 'A',
    explanation:
      'Chunking splits large documents into smaller, semantically meaningful passages so vector search can retrieve and pass only the most relevant snippets to the LLM.',
  },
  {
    id: 45,
    question:
      "An Agentforce Specialist at Universal Containers observes that the agent frequently directs customers with clear billing inquiries to the general troubleshooting subagent (formerly known as a topic). This misrouting is causing a spike in average handle time and missing service-level agreement (SLA) targets. The contact center manager requires a solution that is quick to implement but preserves the agent's ability to handle complex, non-linear conversations. What is the most appropriate approach to resolve this?",
    options: {
      A: "Update the agent's global 'System Instructions' to include a list of forbidden keywords for each subagent.",
      B: "Audit subagent instructions for semantic competition and implement deterministic filters to guide the planner's selection.",
      C: "Create a 'Router' sub-flow that uses a Decision element to manually assign every incoming request to a specific subagent.",
    },
    correctAnswer: 'B',
    explanation:
      'Eliminating semantic overlap between subagent descriptions/instructions and adding deterministic filters guides the planner accurately while preserving flexible, non-linear conversation.',
  },
];

export const QUESTIONS_PART_1: Question[] = RAW_PART_1.map((q) => ({
  ...q,
  section: SECTION_BY_QUESTION_ID[q.id],
}));
