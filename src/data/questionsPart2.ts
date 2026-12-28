import { SECTION_BY_QUESTION_ID } from './sections';
import type { Question } from './types';

type RawQuestion = Omit<Question, 'section'>;

const RAW_PART_2: RawQuestion[] = [
  {
    id: 46,
    question:
      'Universal Containers is building an Agentforce Service Agent to help customers track their purchases. To store the customer\'s order number during the conversation, the Agentforce Specialist creates and initializes a variable in Agent Script using the declaration order_id: string = "", omitting the mutable keyword. During testing, the agent attempts to update this variable with the user\'s order number via the @utils.setVariables utility. What is the result of this variable declaration at runtime?',
    options: {
      A: 'The variable defaults to mutable; the mutable keyword is optional and has no effect, allowing the agent to successfully update the variable.',
      B: 'The declaration is a syntax error and the agent will fail to deploy.',
      C: 'The variable is treated as read-only; it cannot be updated by actions or @utils.setVariables at runtime because it lacks the mutable keyword.',
    },
    correctAnswer: 'C',
    explanation:
      'In Agent Script, variables without the mutable keyword are treated as read-only/immutable at runtime and cannot be modified by actions or @utils.setVariables.',
  },
  {
    id: 47,
    question:
      'Universal Containers has deployed a Service Agent to production that handles billing, returns, and technical support across 12 subagents (formerly known as topics). Following a business process change, the Agentforce Specialist updates the Billing subagent instructions to include a new refund escalation path. Within days, the customer experience team reports that billing interactions are intermittently routing to the General FAQ subagent instead. Which approach is most effective in helping to diagnose the cause and confirm the full extent of the impact?',
    options: {
      A: 'Enable Utterance Analysis in the production org to review conversation logs for misrouted interactions, then iteratively adjust the Billing subagent instructions in Agent Builder until the misrouting rate falls below an acceptable threshold.',
      B: "Replicate each suspected failure scenario manually in Agentforce Builder's Conversation Preview, document the subagent selection results, and update the Billing subagent instructions before redeploying the agent.",
      C: 'Re-run the stored test suite in Agentforce Testing Center against the modified agent, review Subagent Pass % and Action Pass % metrics to isolate regressions, then extend the suite to cover the refund escalation path.',
    },
    correctAnswer: 'C',
    explanation:
      'Re-running the stored regression test suite in Agentforce Testing Center and checking Subagent Pass % and Action Pass % systematically isolates regressions and confirms impact.',
  },
  {
    id: 48,
    question:
      'What is a valid option for Omni-Channel routing for a messaging channel?',
    options: {
      A: 'Agentforce Service Agent',
      B: 'Autolaunched flow',
      C: 'Agentforce Employee Agent',
    },
    correctAnswer: 'A',
    explanation:
      'Omni-Channel messaging channel routing supports routing incoming customer conversations directly to an Agentforce Service Agent.',
  },
  {
    id: 49,
    question:
      'In a knowledge-based data library, which capability does enabling the "Filter by Knowledge Data Categories" option provide?',
    options: {
      A: 'It applies custom metadata from the selected data categories to the knowledge articles, aiming to enhance search relevance.',
      B: 'It organizes the indexed knowledge articles into separate sections based on their assigned data categories.',
      C: 'It limits the indexed articles to only those belonging to selected data categories, thereby improving indexing precision.',
    },
    correctAnswer: 'C',
    explanation:
      'Enabling "Filter by Knowledge Data Categories" restricts indexing to only the Knowledge articles within the selected data categories, improving precision and relevance.',
  },
  {
    id: 50,
    question:
      'Which element should an Agentforce Specialist use in an Omni-Flow to route conversations to an agent?',
    options: {
      A: 'Route Conversation',
      B: 'Route Work',
      C: 'Route to Agent',
    },
    correctAnswer: 'B',
    explanation:
      'In an Omni-Channel Flow, the "Route Work" element is used to route messaging sessions and conversations to an Agentforce Service Agent.',
  },
  {
    id: 51,
    question:
      'A company needs to ensure customers always receive answers based on the most current version of support documentation. What should an Agentforce Specialist recommend?',
    options: {
      A: 'Use a file-based Agentforce Data Library (ADL) and enable the version management setting to ensure the agent always retrieves the latest document.',
      B: 'Use a knowledge-based Agentforce Data Library (ADL); knowledge articles have native versioning built in, so agents automatically retrieve the current published version.',
      C: 'Use either Agentforce Data Library (ADL) type; both automatically serve the most recent content once the search index rebuilds.',
    },
    correctAnswer: 'B',
    explanation:
      'Salesforce Knowledge articles include native versioning and publication lifecycle, so a knowledge-based ADL automatically indexes and serves the latest published version.',
  },
  {
    id: 52,
    question:
      "Universal Containers' Agentforce Service Agent has been live for 4 weeks. Agent Optimization in Agentforce Observability shows the main support intent cluster scoring low quality, with score reasons citing ambiguous subagent match. The Session Trace confirms the reasoning engine is consistently selecting the wrong subagent on most turns. What is the most viable solution to resolve the issue?",
    options: {
      A: 'Refine the classification descriptions and scope of the competing subagents to eliminate the semantic overlap that is causing the reasoning engine to misroute.',
      B: 'Use the intent cluster data from Agent Optimization to identify the most frequently misrouted intents and add new subagents with tightly scoped classification descriptions for each.',
      C: "Extend the agent's data library with additional knowledge articles covering the misrouted intent scenarios identified in Agent Optimization.",
    },
    correctAnswer: 'A',
    explanation:
      'Ambiguous subagent matching is caused by overlapping classification descriptions and scopes; refining them eliminates semantic overlap so the reasoning engine routes accurately.',
  },
  {
    id: 53,
    question:
      'A service manager wants to use Salesforce Prompt Builder to help agents summarize customer case notes after a support call. The summary should:\n• Capture the customer\'s issue, troubleshooting steps taken, and next actions.\n• Be no longer than five sentences.\n• Use plain language (no technical jargon).\n• If no next action is identified, the summary should explicitly state "No next action required."\nWhich key prompt constructs meet this requirement?',
    options: {
      A: 'Role, Task, LLM Clarity Score, and Format',
      B: 'Role, Task, Token Size Limit, and Format',
      C: 'Task, Context, Constraints, and Format',
    },
    correctAnswer: 'C',
    explanation:
      'Defining the Task (summarize case notes), Context (customer issue/steps/next actions), Constraints (max 5 sentences, plain language, fallback phrase), and Format meets all requirements.',
  },
  {
    id: 54,
    question: 'What happens when a chunk of text is vectorized?',
    options: {
      A: 'It creates numerical representations of chunk content to enable meaning-based retrieval.',
      B: 'It encrypts the content so it can be stored securely within Data 360 data spaces.',
      C: 'It reduces the file size of the original document to reduce Data 360 costs.',
    },
    correctAnswer: 'A',
    explanation:
      'Vectorization converts text chunks into high-dimensional numerical embeddings that capture semantic meaning for similarity-based retrieval.',
  },
  {
    id: 55,
    question:
      'Universal Containers needs to ground a new Agentforce agent with structured data stored in an external system without duplicating it in Data 360. This approach is necessary to ensure real-time data accuracy and minimize storage costs. Which Data 360 concept should the team use to accomplish this?',
    options: {
      A: 'Establish a semantic index for external content.',
      B: 'Utilize Zero Copy to access external data without ingestion.',
      C: 'Configure a data stream to import the data into Data 360.',
    },
    correctAnswer: 'B',
    explanation:
      'Data 360 Zero Copy federation lets Salesforce query and ground agents on external structured data in real time without copying or ingesting it.',
  },
  {
    id: 56,
    question:
      "Universal Containers (UC) has deployed several specialized Agentforce Employee Agents such as IT Support, HR Assistant, and Procurement to assist with internal tasks. Recently, UC's help desk has reported a high volume of failed interactions because employees are frequently selecting the incorrect agent to handle their requests (for example, asking the HR Assistant agent to reset a network password). UC wants to improve the user experience, scale their deployment, and centralize control without requiring employees to guess which agent to use. Which architectural approach should the Agentforce Specialist recommend to resolve this issue?",
    options: {
      A: "Create a custom validation rule on the Agent Session object to prevent users from submitting prompts that do not match the selected agent's system instructions.",
      B: 'Implement a Single Org Multi-Agent (SOMA) to act as a unified, central entry point that interprets user intent and routes the request to the appropriate specialized capabilities.',
      C: 'Deploy a standalone Multi-Agent architecture where each specialized agent prompts the user to verify their specific department and role before proceeding with the conversation.',
    },
    correctAnswer: 'B',
    explanation:
      'A Single-Org Multi-Agent (SOMA) architecture provides a single central orchestrator entry point that interprets intent and routes requests to the right specialized capability automatically.',
  },
  {
    id: 57,
    question:
      'The support team at Coral Cloud Resorts needs to create a Flex prompt template that summarizes complex case histories for agent handoffs. The goal is to ensure summaries are concise and follow a specific three-part structure: Issue, Steps Taken, and Next Action. What should an Agentforce Specialist recommend to ensure consistent data output?',
    options: {
      A: 'Use chain-of-thought reasoning.',
      B: 'Define the desired output structure with explicit headings in the instruction.',
      C: 'Use a prompt template-triggered flow to format responses.',
    },
    correctAnswer: 'B',
    explanation:
      'Explicitly specifying the required headings (Issue, Steps Taken, Next Action) in the prompt instructions ensures consistent, structured output.',
  },
  {
    id: 58,
    question:
      'Universal Containers operates a customer self-service portal supported by an Agentforce Service Agent. The compliance team maintains a Salesforce Knowledge base of published product compliance guidelines, service terms, and regulatory procedures, updated regularly by subject matter experts. What is the most efficient approach to ensure the agent retrieves only current published content using semantic understanding of customer questions, and that outdated articles are never surfaced?',
    options: {
      A: 'Build a subagent action (formerly known as a topic action) using a Salesforce flow to query the Knowledge articles data model object (DMO) at runtime and return matching content to the agent, ensuring the agent always retrieves live article data directly from the Knowledge object when responding to customer questions.',
      B: 'Create an Agentforce Data Library connected to the Salesforce Knowledge base, filtered to published articles only, enabling the agent to ground responses using retrieval-augmented generation (RAG) powered semantic retrieval that automatically reflects Knowledge updates without requiring agent reconfiguration.',
      C: 'Configure a custom retriever in Einstein Studio connected to a Data 360 search index, applying filters to restrict',
    },
    correctAnswer: 'B',
    explanation:
      'Connecting an Agentforce Data Library directly to Salesforce Knowledge (filtered to published articles) provides managed RAG semantic retrieval that automatically stays in sync with Knowledge updates.',
  },
  {
    id: 59,
    question:
      'An Agentforce Specialist is preparing to upload several PDF policy documents to a new file-based Agentforce Data Library. To leverage advanced processing with Intelligent Context, how should the Agentforce Specialist proceed?',
    options: {
      A: 'Upload up to five PDFs that are 100 MB or less to allow the system to evaluate the optimal indexing configuration.',
      B: 'Upload up to five PDFs that are 10 MB or less to allow the system to evaluate the optimal indexing configuration.',
      C: 'Manually enable Intelligent Context in Data 360 prior to uploading the PDF files.',
    },
    correctAnswer: 'B',
    explanation:
      'Intelligent Context in file-based Agentforce Data Libraries evaluates up to five sample PDFs of 10 MB or less to determine the optimal chunking and indexing configuration.',
  },
  {
    id: 60,
    question:
      "Universal Containers is building a custom agent and creating a new Apex action that accepts a collection of text values (such as a list of product names) as an input parameter. The Agentforce Specialist is configuring the action's metadata in Agentforce Assets and needs to properly map this input so the reasoning engine can pass the list of strings correctly. When defining this input, which complex_data_type_name should the Agentforce Specialist use?",
    options: {
      A: 'lightning_stringType',
      B: 'apex_String',
      C: 'lightning_textType',
    },
    correctAnswer: 'C',
    explanation:
      'In Agentforce Assets metadata, lightning_textType is the complex_data_type_name used to map string/text parameters for the reasoning engine.',
  },
  {
    id: 61,
    question:
      'Universal Containers has been building an agent using Canvas. It has created an "Issue Refund" action. Business rules dictate that refunds can only be issued if the customer\'s Account_Tier is "Platinum". Currently, the agent relies on its system instructions to check the tier, but it occasionally hallucinates authorization and attempts to call the refund action for Standard customers, resulting in backend errors. How should the Agentforce Specialist use filters to deterministically ensure the agent cannot process the "Issue Refund" action unless the customer meets the criteria?',
    options: {
      A: "Update the agent's system instructions with a strict rule to manually filter out any refund requests if the customer's account tier is not Platinum.",
      B: 'Apply a text filter to the Agent Session that automatically blocks the word "refund" from the user\'s prompt unless they are a Platinum customer.',
      C: 'Configure an Action Condition filter on the "Issue Refund" action so that it is only available to the agent when Account_Tier equals "Platinum".',
    },
    correctAnswer: 'C',
    explanation:
      'An Action Condition filter deterministically controls action visibility so the "Issue Refund" action is only available to the reasoning engine when Account_Tier equals "Platinum".',
  },
  {
    id: 62,
    question:
      'Universal Containers wants to systematically validate agent responses before deployment using a scalable testing process. Which Testing Center approach should the company implement?',
    options: {
      A: 'Upload a structured CSV test file and run batch test cases in Testing Center.',
      B: 'Manually interact with the agent in Builder until responses seem correct.',
      C: 'Use pilot users in production to flag incorrect responses post-launch.',
    },
    correctAnswer: 'A',
    explanation:
      'Agentforce Testing Center supports uploading structured CSV test files to run scalable, repeatable batch evaluations before deployment.',
  },
  {
    id: 63,
    question:
      'Cloud Kicks uses a third-party agent for research and an Agentforce agent for customer service. Which purpose-built protocol allows cross-vendor agents to communicate?',
    options: {
      A: 'Model Context Protocol (MCP)',
      B: 'Application Programming Interface (API)',
      C: 'Agent-to-Agent (A2A)',
    },
    correctAnswer: 'C',
    explanation:
      'The Agent-to-Agent (A2A) protocol is purpose-built for cross-vendor, agent-to-agent communication and task collaboration.',
  },
  {
    id: 64,
    question:
      'Universal Containers (UC) is deploying several prompt templates to assist its support agents using Salesforce\'s standard foundation models. Leadership requires the generated responses to consistently reflect an empathetic and highly professional tone. UC only permits the use of standard foundational large language models (LLMs). What is the most effective prompt engineering technique the Agentforce Specialist should implement in Prompt Builder to fulfill this requirement?',
    options: {
      A: 'Configure the prompt template tone with a dataset of past interactions using different writing styles, intensifiers, and punctuation to permanently alter the LLM default tone.',
      B: 'Include a direct instruction asking the LLM to role-play as a specific character (for example, "Act as an empathetic customer support agent") to provide context and establish the tone.',
      C: "Include multiple-choice picklist questions within the prompt template to systematically test and correct the LLM's understanding of the desired context before generating the output.",
    },
    correctAnswer: 'B',
    explanation:
      'Giving the LLM a clear role-play/persona instruction (e.g., "Act as an empathetic customer support agent") reliably establishes tone and style with standard foundation models.',
  },
  {
    id: 65,
    question:
      'An Agentforce Specialist turned on Einstein Generative AI in Setup. Now, the Agentforce Specialist would like to create custom prompt templates in Prompt Builder. However, they cannot access Prompt Builder in the Setup menu. What is causing the problem?',
    options: {
      A: 'The Prompt Template User permission set was not assigned correctly.',
      B: 'The Prompt Template Manager permission set was not assigned correctly.',
      C: 'The large language model (LLM) was not configured correctly in Data 360.',
    },
    correctAnswer: 'B',
    explanation:
      'Creating and managing custom prompt templates in Prompt Builder requires the "Prompt Template Manager" permission set (whereas "Prompt Template User" only allows running templates).',
  },
  {
    id: 66,
    question:
      'Universal Containers has successfully chunked and vectorized its unstructured meeting notes into a Data 360 search index. An Agentforce Specialist needs to connect this data to a prompt template to dynamically refine search criteria and retrieve the most relevant information. How should the specialist achieve this?',
    options: {
      A: 'Create a Flex template referencing a data lake object (DLO).',
      B: 'Create a Flex template referencing a retriever in the prompt template.',
      C: 'Create a Flex template referencing the data model object (DMO).',
    },
    correctAnswer: 'B',
    explanation:
      'Prompt templates connect to Data 360 search indexes through a retriever resource, which dynamically queries and grounds the prompt with the most relevant chunks.',
  },
  {
    id: 67,
    question:
      'Which business requirement best presents a good use case for using Prompt Builder?',
    options: {
      A: 'Forecast future sales trends based on historical data.',
      B: 'Send a quote proposal in reply to a request for a quote.',
      C: 'Identify potential high-value leads based on lead score.',
    },
    correctAnswer: 'B',
    explanation:
      'Drafting personalized text/documents like a quote proposal grounded in CRM data is a prime generative AI use case for Prompt Builder, whereas forecasting and scoring are predictive ML tasks.',
  },
  {
    id: 68,
    question:
      'An Agentforce Specialist is creating a custom agent action. The subagent (formerly known as a topic) is selected correctly, but the action is not. Which component of Action structure in Agent Script helps the large language model (LLM) decide when to use the action?',
    options: {
      A: 'target',
      B: 'label',
      C: 'description',
    },
    correctAnswer: 'C',
    explanation:
      'The reasoning engine uses the action’s description (and parameter descriptions) to understand what the action does and decide when to invoke it.',
  },
  {
    id: 69,
    question:
      'An Agentforce Specialist is evaluating an agent conversation. What is the reason why intents and session metrics within Observability are important to consider?',
    options: {
      A: "To evaluate the agent's overall performance",
      B: "To evaluate why the agent was unable to answer a user's question",
      C: 'To evaluate the deflection rate of the agent',
    },
    correctAnswer: 'A',
    explanation:
      "Intents and session metrics in Agentforce Observability provide a holistic view to evaluate the agent's overall performance across conversations.",
  },
  {
    id: 70,
    question:
      'Universal Containers (UC) is implementing Agentforce Service Agent on Email. UC made an email template and now needs to connect it to a Service Agent. What should an Agentforce Specialist recommend?',
    options: {
      A: 'Create a classic email template that defines the structure of all emails sent by the Agentforce Service Agent.',
      B: 'Use the standard Draft Email Template action.',
      C: 'Create a Lightning email template that defines the structure of all emails sent by the Agentforce Service Agent.',
    },
    correctAnswer: 'C',
    explanation:
      'Agentforce Service Agent on Email uses a Lightning email template to define the structure of emails sent by the agent.',
  },
  {
    id: 71,
    question:
      "A company's support agent is inconsistently executing a mandatory fraud check action before processing refunds. In some conversations the fraud-check fires, but in others the agent skips directly to issuing the refund. Upon review, an Agentforce Specialist recommends placing the instruction guideline with 'run @actions.fraud_check' followed by 'run @actions.process_refund'. What is the effect of this configuration change?",
    options: {
      A: 'The fraud-check action will be more strongly suggested to the LLM, but it may still be skipped if the LLM determines it is not relevant.',
      B: 'The fraud-check action will execute after the LLM check if it missed it, but the agent will lose its ability to use an empathetic tone.',
      C: 'The fraud-check action will be forced to execute before the refund action in every conversation, because procedural instructions provide deterministic control over execution order.',
    },
    correctAnswer: 'C',
    explanation:
      "Procedural 'run' instructions in Agent Script enforce deterministic execution order, guaranteeing that fraud_check always executes before process_refund.",
  },
  {
    id: 72,
    question:
      'Universal Containers is configuring its Agentforce Testing Center to evaluate an agent handling customer complaints. The company wants to assess if the agent successfully demonstrates empathy and follows a proprietary "De-escalation Framework" before offering a resolution. Where should the Agentforce Specialist utilize an LLM-as-judge to achieve an appropriate evaluation?',
    options: {
      A: 'Adjust the fixed criteria of the standard Coherence quality evaluation.',
      B: 'Enable the default Instruction Adherence evaluation which natively uses LLM-as-judge.',
      C: "Create a custom evaluation with a tailored prompt outlining the framework's criteria.",
    },
    correctAnswer: 'C',
    explanation:
      'To evaluate proprietary rubrics like empathy and a custom De-escalation Framework, you create a custom LLM-as-judge evaluation with a tailored prompt.',
  },
  {
    id: 73,
    question:
      "Universal Containers' agent must always look up the customer's account tier and open cases from Salesforce before deciding how to respond. Based on Agent Script flow of control, what is true about executing deterministic actions at the very start of a subagent?",
    options: {
      A: 'Actions can only be guaranteed to run by placing them in the config block.',
      B: 'Only before_reasoning can guarantee the LLM is invoked before an action runs.',
      C: 'The first instruction in reasoning always runs before the LLM is invoked.',
    },
    correctAnswer: 'C',
    explanation:
      'In Agent Script, the config block only stores static metadata (agent_name, default_locale). Procedural instructions placed at the top of reasoning (or before_reasoning) execute deterministically before the LLM is invoked.',
  },
  {
    id: 74,
    question:
      'An Agentforce Specialist is testing an agent with Testing Center. The test results show that an agent correctly identifies the right subagent to handle an utterance, but it fails to select all necessary actions within that subagent. Which evaluation metric specifically identifies this failure?',
    options: {
      A: 'Action Assertion',
      B: 'Response Evaluation',
      C: 'Subagent Assertion',
    },
    correctAnswer: 'A',
    explanation:
      'Action Assertion verifies whether the agent selected and invoked the expected actions within the chosen subagent.',
  },
  {
    id: 75,
    question:
      'Universal Containers (UC) has configured a data library and wants to restrict indexing of knowledge articles to articles that are only publicly available. UC also wants the agent to link sources that the LLM grounded its response on. Which settings should help UC with this?',
    options: {
      A: 'Use Data Categories to categorize publicly available articles to index. Sources are automatically displayed when articles are categorized as Public.',
      B: 'In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article. It is not possible to display sources.',
      C: 'In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article and select Show sources.',
    },
    correctAnswer: 'C',
    explanation:
      'Under Knowledge Settings in the Agentforce Data Library configuration, enabling "Use Public Knowledge Article" restricts indexing to public articles and "Show sources" displays source citations.',
  },
  {
    id: 76,
    question:
      'The compliance team at Universal Containers has determined that a specific customer service prompt must only process data through a secure, self-hosted Amazon Bedrock model and must be prevented from accessing the default OpenAI models. How should the Agentforce Specialist configure this specific model routing?',
    options: {
      A: 'Assign a permission set to the dedicated Agent User that restricts Read access to default LLM metadata records.',
      B: 'Configure a Data 360 Private Connect endpoint that reroutes all Agentforce requests away from the default LLM Gateway.',
      C: 'Register the model as a BYOLLM in Einstein Studio, then explicitly select this model when configuring the prompt template.',
    },
    correctAnswer: 'C',
    explanation:
      'Registering the self-hosted Amazon Bedrock model as a Bring Your Own LLM (BYOLLM) in Einstein Studio lets you explicitly bind that prompt template to the approved model.',
  },
  {
    id: 77,
    question:
      'Cloud Kicks wants its Agentforce Service Agent to retrieve up-to-date factual data from the internet. Which step must an Agentforce Specialist take to ensure the agent uses web search capability properly?',
    options: {
      A: 'Enable the Answer Questions with Knowledge standard action specifically on the General FAQ subagent.',
      B: 'Map the web search retriever to a custom search index in Data 360 before activating the agent.',
      C: 'Remove the default General FAQ subagent and replace its function with a new General Web Search topic.',
    },
    correctAnswer: 'A',
    explanation:
      'Enabling the standard "Answer Questions with Knowledge" action on the General FAQ subagent allows the agent to leverage configured web search/knowledge grounding.',
  },
  {
    id: 78,
    question:
      'Universal Containers (UC) is scaling its Agentforce deployment and needs to securely connect its AI agents to a growing number of external enterprise data systems and local developer environments. Instead of building custom integration logic for each new data source, the Specialist recommends leveraging the Model Context Protocol (MCP). What is the primary purpose of using an open standard like MCP in this scenario?',
    options: {
      A: 'To standardize the secure connection and delivery of context between AI models and various local or remote data sources',
      B: "To replace RAG by storing all external data natively within the LLM's weights",
      C: 'To allow the agent to autonomously negotiate task delegation with third-party agents',
    },
    correctAnswer: 'A',
    explanation:
      'Model Context Protocol (MCP) standardizes how AI models securely connect to and receive context/tools from local or remote data sources without bespoke integrations.',
  },
  {
    id: 79,
    question:
      "An Agentforce Specialist at Universal Containers previously recommended removing superseded mortgage policy documents ingested into Data 360 to prevent retrieval of outdated terms. Legal has now confirmed that all historical versions must remain, as each version remains contractually binding for customers who signed under it. Which revised recommendation should the specialist make?",
    options: {
      A: "Configure a custom retriever with a dynamic filter on policy version metadata, populated at runtime from the customer's Contract record, ensuring retrieval is scoped to the correct version before similarity ranking.",
      B: 'Add the policy version identifier as a prepend field in the search index so every chunk is tagged, enabling the LLM to select the correct version during response generation.',
      C: "Create a separate data stream for each policy version and configure the agent to query the appropriate UDMO corresponding to the customer's contract date.",
    },
    correctAnswer: 'A',
    explanation:
      'Using a custom retriever with a dynamic metadata filter (populated at runtime from the Contract record) scopes vector search to the exact binding policy version before similarity ranking.',
  },
  {
    id: 80,
    question:
      'Universal Containers (UC) wants to incorporate the current order fulfillment status into a prompt for an LLM. The order status is stored in an external ERP system. What is the most appropriate data grounding technique?',
    options: {
      A: 'External Object Record merge fields',
      B: 'Apex merge fields',
      C: 'External Services merge fields',
    },
    correctAnswer: 'A',
    explanation:
      'External Object Record merge fields let Prompt Builder pull real-time data from external systems (such as an ERP via Salesforce Connect) directly into a prompt.',
  },
  {
    id: 81,
    question:
      'Before activating a custom agent action, an Agentforce Specialist wants to evaluate multiple real-world user utterances to ensure the action is being selected appropriately. Which tool should the Specialist recommend?',
    options: {
      A: 'Agentforce Builder',
      B: 'Testing Center',
      C: 'Prompt Builder',
    },
    correctAnswer: 'B',
    explanation:
      'Agentforce Testing Center lets specialists batch-test multiple real-world utterances to verify subagent and action selection accuracy before activation.',
  },
  {
    id: 82,
    question:
      'Universal Containers has deployed Agentforce to handle customer order tracking, returns, and loyalty support. The agent needs to balance conversational flexibility with guaranteed execution of identity verification steps before accessing account information. Which statement correctly describes hybrid reasoning in Agentforce Agent Script?',
    options: {
      A: 'Hybrid reasoning uses multiple LLMs simultaneously, with one handling conversation and another executing deterministic logic through Flow integration.',
      B: 'Hybrid reasoning requires Canvas View for declarative instructions and Script View for procedural instructions.',
      C: 'Hybrid reasoning combines declarative natural language instructions that allow LLM interpretation with procedural instructions using the run prefix that enforce guaranteed execution order.',
    },
    correctAnswer: 'C',
    explanation:
      'Hybrid reasoning in Agent Script blends flexible declarative natural-language instructions with deterministic procedural instructions (using the run prefix).',
  },
  {
    id: 83,
    question:
      'Universal Containers has built a Service Agent grounded on a knowledge data library containing 200 FAQ articles. The team estimates manually authoring test cases for adequate coverage would take 3 weeks. Which step should the Specialist take to generate a comprehensive initial test suite without manual authoring?',
    options: {
      A: 'Upload test cases.',
      B: 'Generate test cases based on the knowledge available to the agent.',
      C: 'Generate test cases based on subagents and actions.',
    },
    correctAnswer: 'B',
    explanation:
      'Agentforce Testing Center can automatically generate synthetic test cases directly from the knowledge articles available to the agent.',
  },
  {
    id: 84,
    question:
      'An Agentforce Specialist is working declaratively on version 4 of a prompt template. A bug is identified in version 3 and requires a hotfix to be deployed to production immediately. The team will deploy this change as a new version. What should the specialist do to ensure their work on version 4 is not lost and does not conflict with the new version?',
    options: {
      A: 'Create a new prompt template with the bug fix, update all references, and delete the old template.',
      B: 'Save their work in version 4, and allow the template to be deployed with a new version 5 containing the fix.',
      C: 'Copy and paste version 4 into a backup file, and allow the other team to overwrite version 4 with the bug-fixed version.',
    },
    correctAnswer: 'B',
    explanation:
      'Prompt templates support immutable version history; saving work in version 4 allows the hotfix to be created and deployed cleanly as version 5 without overwriting version 4.',
  },
  {
    id: 85,
    question:
      'Cloud Kicks has long, complex legal agreements. An agent must retrieve specific clauses often nested within larger sections. Standard chunking fails to capture full context. Which chunking strategy should be used to preserve document structure?',
    options: {
      A: 'Implement a smaller chunk size.',
      B: 'Implement a larger chunk size.',
      C: 'Implement a keyword-based chunking strategy.',
    },
    correctAnswer: 'B',
    explanation:
      'Using a larger chunk size preserves broader surrounding section context for nested clauses in long, complex legal documents.',
  },
  {
    id: 86,
    question:
      'An Agentforce Specialist is setting up Salesforce Knowledge as a data source for a Data Library and must select "Identifying Fields" to help Agentforce locate the right information. The Knowledge article contents are rich, detailed, and quite long. What should the Specialist use as Identifying Fields?',
    options: {
      A: 'The main contents of the article to ensure the most relevant article is used',
      B: 'Any text or text area fields that provide a concise summary of the article',
      C: 'Any standard or custom formula field that contains a suitable concatenated key',
    },
    correctAnswer: 'B',
    explanation:
      'Identifying Fields should be concise text or text area fields (such as Title or Summary) that help locate the right Knowledge article, while long body fields belong in Content Fields.',
  },
  {
    id: 87,
    question:
      'Universal Containers (UC) has built a custom retriever in AI Models (formerly Einstein Studio) to ground AI responses with technical documentation. UC now requires that a summary field from the search index be included in the output to provide a brief overview of each retrieved document. What is the recommended course of action for UC?',
    options: {
      A: 'Create a completely new custom retriever with an entirely revised configuration that incorporates the summary field, and delete the current retriever. Editing the existing retriever is not possible.',
      B: 'Edit the existing retriever version to add the summary field to the list of fields returned by the retriever, save the changes, and activate the new version so that prompt templates use the updated configuration.',
      C: 'Use only the default retriever, which will automatically include all available fields from the search index, including the summary field, without any need to create or manage custom retrievers.',
    },
    correctAnswer: 'B',
    explanation:
      'Custom retrievers in AI Models support versioning—you can edit the retriever to add the summary field to the returned fields, save a new version, and activate it.',
  },
  {
    id: 88,
    question:
      'An Agentforce Specialist is trying to troubleshoot a reported issue from an end user and they do not see the session in the Processed Sessions tab of Agentforce Observability. What should the specialist take into consideration?',
    options: {
      A: 'The agent has not yet been registered in the Observability app so no sessions are processed.',
      B: 'The session is queued to be processed and can be viewed on the Unprocessed Sessions tab.',
      C: 'Sessions are batched on a 24-hour rolling process and the logs must be checked again the next day.',
    },
    correctAnswer: 'B',
    explanation:
      'Recently completed sessions that have not yet finished processing appear in the Unprocessed Sessions tab while queued for processing.',
  },
  {
    id: 89,
    question:
      "Universal Containers is designing an agent to assist with order management and dealer support automation. The agent must verify a dealer's credentials before granting access to order details. The team has already:\n• Declared a variable is_verified to track verification status\n• Configured an action that verifies the dealer's credentials\n• Plans to restrict access to the order details subagent using a guard condition based on is_verified\nWhat must the team do to ensure the order details subagent becomes available only after a dealer is successfully verified?",
    options: {
      A: 'Add an available when: @variables.is_verified = true condition to the order details subagent.',
      B: 'Declare the is_verified variable as immutable so it cannot be modified during the session.',
      C: 'Update the is_verified variable to true after the verification action succeeds using @utils.setVariables.',
    },
    correctAnswer: 'C',
    explanation:
      "The guard condition relies on the variable's value, so the team must update is_verified to true via @utils.setVariables once the verification action succeeds.",
  },
  {
    id: 90,
    question:
      'Universal Containers is implementing a Retrieval Augmented Generation (RAG) solution where the knowledge store contains Spanish articles, but users will query the agent in French and English. The Agentforce Specialist needs to ensure the retriever can accurately find relevant articles despite the language differences. What should the specialist do to meet this requirement?',
    options: {
      A: 'Use the multilingual e5-large embedding model for French and Spanish language users.',
      B: 'Use the multilingual e5-large embedding model for French and English language users.',
      C: 'Use the multilingual e5-large embedding model to handle all languages.',
    },
    correctAnswer: 'C',
    explanation:
      'The multilingual e5-large embedding model maps semantically equivalent text across languages into a shared vector space, enabling cross-lingual retrieval across all languages.',
  },
];

export const QUESTIONS_PART_2: Question[] = RAW_PART_2.map((q) => ({
  ...q,
  section: SECTION_BY_QUESTION_ID[q.id],
}));
