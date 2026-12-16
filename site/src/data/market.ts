/* Market landscape: the big data and AI market by layer, each vendor with a scorecard.
   V(name, icon, caption, [capability, maturity, ecosystem, openness, cost, EU readiness], detail, used here).
   Scores 1-5 are our opinion from public information, not a benchmark or a market ranking. */
import type { MBand, Scores, Vendor } from "./types";

const V = (n: string, ic: string, c: string, s: Scores, d: string, us?: Vendor["us"]): Vendor => ({ n, ic, c, s, d, us });

export const CRIT: [key: string, name: string, plain: string][] = [
  ["cap", "Capability", "How much it can do, and how well"],
  ["mat", "Maturity", "Years in production at large companies; stability"],
  ["eco", "Ecosystem", "How widely used: people, integrations, partners"],
  ["open", "Openness", "Open source or open formats; how easy it is to leave"],
  ["cost", "Cost", "Value for money at company scale (5 = cheap to run)"],
  ["eu", "EU readiness", "EU regions, data residency, sovereignty options"],
];

export const overall = (s: Scores) => Math.round((s.reduce((a, b) => a + b, 0) / s.length) * 10) / 10;

export const MARKET: MBand[] = [
{ id: "cloud", h: "Cloud and compute", sm: "where everything runs", c: "base",
  trend: "Hyperscalers still win on breadth; EU sovereign regions and European clouds grow with data-residency rules.", g: [
  ["Hyperscalers", [
    V("AWS", "aws", "broadest catalogue", [5, 5, 5, 2, 3, 5], "Most services and regions; a European Sovereign Cloud in Germany run by EU staff. Strong data (S3, Glue, Redshift) and AI (Bedrock, SageMaker, AgentCore) offers.", "built"),
    V("Microsoft Azure", "azure", "best with Microsoft 365", [5, 5, 5, 2, 3, 5], "The natural choice when the company runs on Microsoft 365, Entra and Power BI; EU Data Boundary for EU customers."),
    V("Google Cloud", "googlecloud", "strongest data + AI services", [5, 5, 4, 3, 3, 4], "BigQuery, Vertex AI and Gemini are leaders; sovereign options through partners such as T-Systems.", "built"),
    V("Oracle Cloud (OCI)", "oci", "cheap compute and egress", [4, 4, 3, 2, 4, 4], "Low prices and egress, best for Oracle databases; EU Sovereign Cloud regions. Smaller data and AI ecosystem.")]],
  ["Alternatives and portability", [
    V("OVHcloud · STACKIT", "ovh", "European-owned clouds", [3, 4, 2, 4, 4, 5], "Outside US jurisdiction; fewer managed data and AI services, so more is self-run."),
    V("Kubernetes", "kubernetes", "run anything, anywhere", [5, 5, 5, 5, 3, 5], "The portable runtime under most self-hosted data and AI stacks; you pay in people to run it.")]],
]},
{ id: "platform", h: "Data platforms", sm: "store and query the history", c: "data",
  trend: "Lakehouse and warehouse have converged: every platform reads open tables (Iceberg, Delta) and adds AI on top.", g: [
  ["Lakehouse and warehouse", [
    V("Databricks", "databricks", "lakehouse: data, ML, agents", [5, 5, 5, 4, 3, 4], "Spark, SQL, ML, the Unity Catalog and agents in one; runs in the customer's own cloud network; open formats.", "built"),
    V("Snowflake", "snowflake", "easiest SQL warehouse", [5, 5, 5, 3, 3, 4], "Very simple to run; Iceberg tables, Snowpark for Python and Cortex for AI. Compute runs in Snowflake's account."),
    V("Google BigQuery", "googlebigquery", "serverless SQL at any size", [5, 5, 4, 3, 4, 4], "No servers to size; strong ML and Gemini inside SQL. Best when the rest is on Google Cloud."),
    V("Microsoft Fabric", "fabric", "SaaS over OneLake", [4, 3, 4, 3, 3, 5], "One capacity for pipelines, warehouse and Power BI. Younger than the others; priced by capacity."),
    V("Amazon Redshift", "redshift", "AWS-native warehouse", [4, 5, 3, 2, 3, 5], "Solid and well integrated with AWS; ML, governance and notebooks are separate services to glue together."),
    V("ClickHouse", "clickhouse", "real-time analytics", [4, 4, 4, 5, 5, 4], "The fastest open-source OLAP engine for dashboards and logs; less suited to heavy ML.")]],
  ["Open formats and engines", [
    V("Apache Iceberg", "iceberg", "the shared table format", [5, 4, 5, 5, 5, 5], "The open table format almost every engine now reads and writes: one copy of data, many engines."),
    V("Delta Lake", "delta", "Databricks' open format", [5, 5, 4, 5, 5, 5], "Open source; readable as Iceberg through UniForm. The format of this platform's Bronze, Silver and Gold.", "built"),
    V("Apache Spark", "apachespark", "distributed processing", [5, 5, 5, 5, 4, 5], "The standard engine for big batch and streaming jobs, in Python, SQL or Scala.", "built"),
    V("Trino · Starburst · Dremio", "trino", "query data where it lies", [4, 4, 3, 5, 4, 4], "SQL across lakes and databases without copying; a good fit for open-table lakehouses."),
    V("DuckDB · MotherDuck", "duckdb", "analytics on a laptop", [3, 4, 4, 5, 5, 4], "In-process SQL, very fast on small and mid data; great for tests and local work."),
    V("PostgreSQL", "postgres", "the default operational database", [4, 5, 5, 5, 5, 5], "Open source; now also the base of 'lakebase' products and of vector search through pgvector.")]],
]},
{ id: "move", h: "Data movement", sm: "ingest, stream, transform, schedule", c: "gate",
  trend: "Consolidation: connectors, transformation and catalogs are being bought into larger suites.", g: [
  ["Ingestion and CDC", [
    V("Fivetran", "fivetran", "managed connectors", [4, 5, 5, 2, 2, 4], "Hundreds of connectors that just work; priced by rows moved, which grows fast. Merging with dbt Labs (announced 2025)."),
    V("Airbyte", "airbyte", "open-source connectors", [4, 4, 4, 5, 4, 4], "Self-host or cloud; many community connectors of uneven quality."),
    V("Informatica", "informatica", "enterprise integration + MDM", [5, 5, 4, 1, 2, 4], "Deep integration, quality and master data; heavy and expensive. Part of Salesforce since 2025."),
    V("Qlik Replicate · Talend", "qlik", "CDC from SAP and databases", [4, 5, 3, 2, 3, 4], "Strong change data capture, including from SAP; Talend for integration jobs."),
    V("Databricks Auto Loader", "databricks", "new files into Delta", [3, 5, 4, 2, 5, 4], "Picks up only the new files in cloud storage and tracks the schema. Files only: no SaaS or database connectors. Loads this platform's Bronze.", "built"),
    V("Lakeflow Connect", "lakeflow", "Databricks' managed connectors", [4, 3, 3, 2, 4, 4], "Loads SaaS apps and databases (with CDC) straight into Unity Catalog tables; nothing extra to host. Fewer connectors than Fivetran."),
    V("Snowflake Openflow", "snowflake", "Snowflake's managed ingestion", [4, 3, 3, 3, 3, 4], "Built on Apache NiFi; structured and unstructured sources into Snowflake. Recent."),
    V("AWS DMS · AppFlow", "dms", "AWS database CDC and SaaS loads", [3, 5, 3, 2, 4, 5], "DMS copies and follows databases; AppFlow pulls from SaaS apps, SAP included. Basic transformations only."),
    V("Azure Data Factory", "adf", "Microsoft's pipelines", [4, 5, 4, 2, 4, 5], "Many connectors, including SAP CDC, with low-code pipelines; also inside Fabric."),
    V("Google Datastream", "datastream", "Google's serverless CDC", [3, 4, 3, 2, 4, 4], "Follows databases into BigQuery or Cloud Storage; BigQuery Data Transfer Service covers SaaS and scheduled loads."),
    V("Apache NiFi", "nifi", "open-source data flows", [4, 5, 3, 5, 4, 5], "Visual routing from almost any source, with provenance; you run the cluster."),
    V("Debezium", "debezium", "open-source CDC on Kafka", [4, 4, 4, 5, 5, 5], "Streams database changes into Kafka; you run and monitor it."),
    V("SAP Business Data Cloud", "sap", "SAP data with its meaning", [4, 3, 3, 2, 2, 4], "SAP's way to share S/4HANA data with business semantics; partnership with Databricks.", "target")]],
  ["Managed Spark and batch processing", [
    V("Google Managed Spark (Dataproc)", "dataproc", "Spark on Google Cloud", [4, 5, 3, 4, 4, 4], "Managed Service for Apache Spark, formerly Dataproc: clusters or serverless. Processes data once it has landed; it is not an ingestion tool."),
    V("Google Dataflow", "dataflow", "serverless Apache Beam", [5, 5, 3, 3, 3, 4], "One model for batch and streaming, autoscaled; also used to load files and events into BigQuery."),
    V("Amazon EMR", "emr", "Spark on AWS", [4, 5, 4, 4, 4, 5], "Spark, Flink, Trino and Hive on clusters, Kubernetes or serverless; more tuning than Databricks."),
    V("AWS Glue", "glue", "serverless Spark ETL", [4, 5, 4, 3, 4, 5], "Spark jobs, crawlers and the AWS data catalog; simple to start, less control than EMR."),
    V("Databricks job clusters", "databricks", "Spark for each job", [5, 5, 5, 3, 3, 4], "A cluster starts for the job and stops after it, or serverless. Runs this platform's Bronze, Silver and Gold.", "built")]],
  ["Streaming", [
    V("Apache Kafka", "apachekafka", "the event backbone", [5, 5, 5, 5, 4, 5], "The standard log for events between systems; powerful but needs care to run.", "target"),
    V("Confluent", "confluent", "managed Kafka + Flink", [5, 5, 5, 3, 2, 4], "Kafka by its creators, with schema registry, connectors and Flink; IBM agreed to buy it (Dec 2025)."),
    V("Amazon MSK · Kinesis", "msk", "AWS-managed streams", [4, 5, 4, 3, 4, 5], "Kafka or Kinesis without running brokers; AWS only.", "target"),
    V("Redpanda", "redpanda", "Kafka-compatible, lighter", [4, 4, 3, 3, 4, 4], "One binary, lower latency, Kafka API; smaller community."),
    V("Apache Flink", "apacheflink", "stream processing", [5, 5, 4, 5, 4, 5], "Stateful rules and joins on live events; the standard for real-time processing.", "target"),
    V("Pub/Sub · Event Hubs", "pubsub", "Google and Azure streams", [4, 5, 4, 2, 4, 5], "Serverless messaging native to each cloud.")]],
  ["Transform and orchestrate", [
    V("dbt", "dbt", "SQL models, tests, docs", [4, 5, 5, 4, 4, 4], "The industry default for SQL transformations; the open-source core plus a paid cloud."),
    V("SQLMesh", "sqlmesh", "dbt-like, smarter plans", [4, 3, 2, 5, 5, 4], "Virtual environments and change plans; a much smaller community."),
    V("Lakeflow", "lakeflow", "Databricks pipelines", [4, 4, 3, 3, 4, 4], "Declarative pipelines with built-in quality rules inside Databricks; Lakeflow Connect does the ingestion."),
    V("Apache Airflow", "apacheairflow", "the standard scheduler", [5, 5, 5, 5, 4, 5], "Pipelines across any system; managed by Astronomer, AWS and Google, or self-run."),
    V("Dagster", "dagster", "asset-based orchestration", [4, 4, 3, 4, 4, 4], "Thinks in data assets; very good developer experience."),
    V("Databricks Jobs", "databricks", "scheduler inside the platform", [3, 4, 4, 2, 5, 4], "Enough for chains of Databricks jobs; nothing extra to host.", "built")]],
]},
{ id: "trust", h: "Governance and BI", sm: "trust it, find it, read it", c: "people",
  trend: "Catalogs now govern tables, models and AI agents together; BI tools add natural-language questions.", g: [
  ["Catalog and governance", [
    V("Unity Catalog", "uc", "tables, models, functions, agents", [5, 4, 4, 4, 4, 4], "Grants, lineage and audit across data and AI; open-sourced in 2024, richest inside Databricks.", "built"),
    V("Microsoft Purview", "purview", "governance for Microsoft estates", [4, 4, 4, 2, 3, 5], "Data map, classification and compliance across Azure, Fabric and Microsoft 365."),
    V("Google Knowledge Catalog (Dataplex)", "dataplex", "Google's catalog", [4, 4, 3, 2, 4, 4], "Catalog, lineage and quality for BigQuery and Google Cloud Storage."),
    V("Collibra", "collibra", "enterprise data governance", [5, 5, 4, 2, 2, 4], "Business glossary, stewardship workflows, policies; heavy and costly. Belgian origin."),
    V("Alation · Atlan", "atlan", "data catalogs", [4, 4, 3, 2, 3, 4], "Search and documentation for data, with active metadata and lineage.")]],
  ["Data quality", [
    V("Monte Carlo", "montecarlo", "data observability", [4, 4, 3, 2, 2, 3], "Detects broken, late or odd data automatically across the stack."),
    V("Great Expectations · Soda", "gx", "open-source data tests", [3, 4, 4, 5, 5, 5], "Write checks as code and run them in pipelines."),
    V("Databricks quality gates", "databricks", "checks inside the pipeline", [3, 4, 3, 3, 5, 4], "Expectations and Lakehouse Monitoring; this platform runs 12 checks per run.", "built")]],
  ["BI and analytics", [
    V("Power BI", "powerbi", "the most used BI tool", [5, 5, 5, 2, 5, 5], "Cheap per user, strong with Excel and Teams; Copilot for questions in plain words.", "target"),
    V("Tableau", "tableau", "best visual exploration", [5, 5, 4, 2, 2, 4], "The richest charts; part of Salesforce; costly per user."),
    V("Looker", "looker", "governed semantic layer", [4, 5, 3, 2, 3, 4], "LookML defines every metric once; Google Cloud."),
    V("Qlik Sense", "qlik", "associative analytics", [4, 5, 3, 2, 3, 4], "Strong in Europe and in operations; its own in-memory engine."),
    V("ThoughtSpot", "thoughtspot", "search and AI analytics", [4, 4, 2, 2, 2, 4], "Ask in plain words, get a chart; needs a clean model underneath."),
    V("Metabase · Superset", "metabase", "open-source BI", [3, 4, 4, 5, 5, 5], "Free to self-host; fine for internal dashboards, lighter on governance.")]],
]},
{ id: "ml", h: "Machine learning", sm: "train, track, serve, watch", c: "ml",
  trend: "ML platforms merge into data platforms; MLflow is the common thread for tracking and now for agent traces too.", g: [
  ["ML platforms and MLOps", [
    V("Databricks AI", "databricks", "ML next to the data", [5, 4, 4, 3, 3, 4], "Notebooks, feature tables, MLflow, model serving and monitoring on the governed data.", "built"),
    V("Amazon SageMaker", "sagemaker", "AWS ML platform", [5, 5, 4, 2, 3, 5], "Every ML step as a managed service; Unified Studio brings data and ML together."),
    V("Vertex AI", "googlecloud", "Google ML platform", [5, 5, 4, 2, 3, 4], "AutoML, pipelines, feature store and Gemini in one console."),
    V("Azure Machine Learning", "foundry", "Microsoft ML platform", [5, 4, 4, 2, 3, 5], "Training, registry and endpoints; now part of Microsoft Foundry."),
    V("MLflow", "mlflow", "open-source tracking + registry", [4, 5, 5, 5, 5, 5], "The most used way to log runs, register models and trace GenAI apps.", "built"),
    V("Weights & Biases", "weightsandbiases", "experiment tracking", [5, 4, 4, 2, 3, 3], "The nicest experiment UI, popular for deep learning; part of CoreWeave since 2025."),
    V("Dataiku", "dataiku", "low-code + code for teams", [4, 5, 3, 2, 2, 5], "Analysts and data scientists in one tool; strong governance; French origin."),
    V("DataRobot", "datarobot", "automated ML", [4, 5, 3, 1, 2, 4], "AutoML and model governance for business teams; costly."),
    V("Kubeflow", "kubeflow", "ML on Kubernetes", [4, 4, 3, 5, 4, 5], "Open-source pipelines and serving; you run the cluster.")]],
]},
{ id: "models", h: "Generative AI models", sm: "the brains and where to rent them", c: "agent",
  trend: "Frontier models leapfrog each other every few months; small open-weight models handle the cheap, high-volume work.", g: [
  ["Frontier models", [
    V("Anthropic Claude", "claude", "reasoning, code, agents", [5, 4, 5, 1, 3, 4], "Strong at long documents, tool use and coding; on Anthropic, Bedrock, Vertex and Microsoft Foundry, with EU processing options.", "target"),
    V("OpenAI GPT", "openai", "the most used models", [5, 4, 5, 2, 3, 4], "Broad models and tools; Azure OpenAI for EU data residency; some open-weight models too."),
    V("Google Gemini", "googlegemini", "multimodal, long context", [5, 4, 4, 1, 4, 4], "Fast and cheap Flash models, very long context; Vertex EU endpoints. This platform's agent uses Gemini Flash.", "built"),
    V("Mistral", "mistralai", "European models", [4, 4, 3, 4, 4, 5], "French; open-weight and commercial models, EU hosting, on-premises options."),
    V("Cohere", "cohere", "enterprise RAG", [3, 4, 2, 2, 4, 4], "Embeddings, rerank and command models for private deployments.")]],
  ["Open-weight models", [
    V("Meta Llama", "meta", "open weights, many sizes", [4, 4, 4, 4, 5, 4], "Run it anywhere; licence has conditions. Small sizes fit triage and extraction.", "target"),
    V("Gemma · Phi", "googlegemini", "small models", [3, 4, 3, 4, 5, 5], "Google and Microsoft small models for edge and cheap volume work."),
    V("Qwen · DeepSeek", "qwen", "strong Chinese open weights", [4, 3, 4, 5, 5, 2], "Top open-weight scores at low cost; check company policy and data rules before use.")]],
  ["Model platforms and serving", [
    V("Amazon Bedrock", "bedrock", "many models, one AWS API", [5, 4, 4, 2, 3, 5], "Claude, Llama, Mistral and others with guardrails and knowledge bases, in EU regions."),
    V("Microsoft Foundry", "foundry", "Azure's AI platform", [5, 4, 4, 2, 3, 5], "OpenAI and many other models, agents and evaluation in one place."),
    V("Vertex AI Model Garden", "googlecloud", "Gemini and partners", [5, 4, 4, 2, 3, 4], "Gemini, Claude and open models with Google's tooling.", "built"),
    V("Databricks Model Serving", "databricks", "models next to the data", [4, 4, 3, 3, 3, 4], "Serve your own or external models behind one governed endpoint."),
    V("Hugging Face", "huggingface", "the model hub", [4, 4, 5, 5, 4, 5], "Where open models live; inference endpoints and libraries."),
    V("vLLM · Ollama", "vllm", "self-hosted inference", [4, 4, 5, 5, 5, 5], "Run open models on your own GPUs or laptop; no data leaves.")]],
]},
{ id: "retrieval", h: "Retrieval", sm: "find the right passage and link", c: "know",
  trend: "Vector search is now a feature of every database; graphs come back for multi-hop questions (GraphRAG).", g: [
  ["Vector search", [
    V("Pinecone", "pinecone", "managed vector database", [4, 4, 4, 1, 3, 3], "Serverless and simple; closed and US-centred."),
    V("Weaviate", "weaviate", "open-source vector DB", [4, 4, 3, 5, 4, 4], "Hybrid search and modules; Dutch origin."),
    V("Qdrant", "qdrant", "fast open-source vector DB", [4, 4, 3, 5, 5, 4], "Rust, efficient filtering; Berlin origin."),
    V("Milvus · Zilliz", "milvus", "vector search at scale", [4, 4, 3, 5, 4, 3], "Billions of vectors; managed by Zilliz."),
    V("pgvector", "postgres", "vectors in PostgreSQL", [3, 4, 5, 5, 5, 5], "Good enough for most RAG; one database fewer to run."),
    V("Elasticsearch · OpenSearch", "elastic", "hybrid keyword + vector", [4, 5, 5, 4, 3, 4], "Mature search with vectors added; strong for documents."),
    V("Databricks Vector Search", "databricks", "vectors synced from Delta", [4, 3, 3, 2, 3, 4], "Index follows the governed tables, same permissions.", "target")]],
  ["Graph", [
    V("Neo4j", "neo4j", "the leading graph database", [5, 5, 4, 3, 3, 4], "Cypher queries, GraphRAG tooling, managed AuraDB.", "target"),
    V("Amazon Neptune", "neptune", "AWS graph database", [4, 4, 3, 2, 3, 5], "Managed property and RDF graphs; analytics mode for GraphRAG.")]],
]},
{ id: "agents", h: "Agents", sm: "plan, call tools, be watched", c: "agent",
  trend: "MCP became the standard way to plug tools into agents; every cloud now sells an agent runtime and an AI gateway.", g: [
  ["Frameworks", [
    V("LangGraph + LangChain", "langgraph", "the most used agent stack", [5, 4, 5, 5, 5, 5], "Graphs of steps with state, memory and human approval; huge integration list.", "built"),
    V("LlamaIndex", "llamaindex", "RAG-first agents", [4, 4, 4, 5, 5, 5], "Strong document parsing and retrieval; agent workflows."),
    V("CrewAI", "crewai", "role-based multi-agent", [3, 3, 4, 4, 5, 4], "Quick to start with teams of agents; less control."),
    V("Google ADK", "adk", "Google's agent kit", [4, 3, 3, 5, 5, 4], "Open source; native to Vertex Agent Engine and A2A."),
    V("AWS Strands Agents", "strands", "AWS's agent kit", [4, 3, 3, 5, 5, 4], "Open source, model-driven; native to AgentCore."),
    V("Microsoft Agent Framework", "msagent", "Semantic Kernel + AutoGen", [4, 3, 3, 5, 5, 4], "Microsoft's merged agent SDK for .NET and Python."),
    V("OpenAI Agents SDK", "openai", "light agent SDK", [4, 3, 4, 4, 5, 4], "Hand-offs, guardrails and tracing; works with other models too.")]],
  ["Protocols", [
    V("MCP", "mcp", "tools for any agent", [4, 4, 5, 5, 5, 5], "Model Context Protocol: one way for any agent to call any tool; open standard under the Linux Foundation.", "built"),
    V("A2A", "a2a", "agent-to-agent", [3, 2, 3, 5, 5, 5], "Lets agents from different vendors hand work to each other; early.")]],
  ["Runtimes and AI gateways", [
    V("Amazon Bedrock AgentCore", "agentcore", "AWS agent runtime + gateway", [4, 3, 3, 2, 4, 5], "Runtime, memory, identity, tool gateway and observability for any framework.", "built"),
    V("Vertex AI Agent Engine", "googlecloud", "Google agent runtime", [4, 3, 3, 2, 4, 4], "Deploy an agent as code, scale to zero; this platform's agent runs here.", "built"),
    V("Foundry Agent Service", "foundry", "Azure agent runtime", [4, 3, 3, 2, 3, 5], "Hosted agents with Microsoft identity and Teams reach."),
    V("Databricks Agent Bricks", "databricks", "agents on governed data", [4, 3, 3, 2, 3, 4], "Build, evaluate and serve agents next to Unity Catalog; AI Gateway for model calls."),
    V("LiteLLM", "litellm", "open-source LLM gateway", [3, 3, 4, 5, 5, 5], "One API for 100+ models, budgets and fallbacks; self-hosted."),
    V("Kong AI Gateway", "kong", "API gateway for AI", [4, 4, 3, 3, 3, 4], "Rate limits, routing and prompt guards on top of Kong."),
    V("n8n", "n8n", "workflow automation with AI", [3, 4, 4, 4, 5, 5], "Visual flows with AI nodes; self-host; German origin.")]],
  ["Observability and evaluation", [
    V("LangSmith", "langsmith", "traces + evals for LangChain", [5, 4, 4, 2, 3, 3], "Best with LangGraph; datasets, judges, annotation queues."),
    V("Langfuse", "langfuse", "open-source LLM observability", [4, 4, 4, 5, 5, 5], "Traces, prompts and evals; self-host in the EU."),
    V("Arize Phoenix", "phoenix", "open-source traces + evals", [4, 4, 3, 5, 4, 4], "OpenTelemetry-native; Arize for enterprise."),
    V("Braintrust", "braintrust", "evals-first platform", [4, 3, 3, 2, 3, 3], "Fast experiment loops and scoring for prompts and agents."),
    V("MLflow GenAI", "mlflow", "tracing + evaluation", [4, 4, 4, 5, 5, 5], "Traces and LLM judges in the same place as models.", "target"),
    V("Datadog LLM Observability", "datadog", "inside the APM you have", [4, 4, 4, 1, 2, 4], "LLM traces next to the rest of production monitoring."),
    V("Ragas · DeepEval", "ragas", "open-source eval metrics", [3, 3, 4, 5, 5, 5], "Faithfulness, recall and judge metrics as code."),
    V("Evidently", "evidently", "ML + LLM monitoring", [3, 4, 3, 5, 5, 5], "Open-source drift and quality reports.")]],
]},
];
