export type Resource = {
    title: string;
    url: string;
    type: 'video' | 'article' | 'course' | 'book' | 'doc';
    isPaid?: boolean;
};

export type QuizQuestion = {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number; // index
    explanation?: string;
};

export type EnrichedTheoryTopic = {
    title: string;
    resources: Resource[];
    quiz: QuizQuestion[];
};

export type Project = {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    deliverables: string[];
};

export type Phase = {
    id: string;
    title: string;
    duration: string; // e.g. "Weeks 1-4"
    description: string;
    focus: string; // "Intuition", "Builder", etc.
    theoryTopics: EnrichedTheoryTopic[];
    project: Project;
};

export const CURRICULUM: Phase[] = [
    {
        id: "phase-1",
        title: "The Intuition",
        duration: "Weeks 1-4",
        focus: "Python, NumPy, Core NN Logic",
        description: "Build the mathematical intuition 'bottom-up' using the MIT/Russian model. No frameworks allowed.",
        theoryTopics: [
            {
                title: "Linear Algebra Basics (Dot product, Matrix mult)",
                resources: [
                    { title: "Essence of Linear Algebra (3Blue1Brown)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", type: "video" },
                    { title: "Khan Academy: Linear Algebra", url: "https://www.khanacademy.org/math/linear-algebra", type: "course" },
                    { title: "Computational Linear Algebra (fast.ai)", url: "https://github.com/fastai/numerical-linear-algebra", type: "course" }
                ],
                quiz: [
                    {
                        id: "la-1",
                        question: "What is the result of the dot product of two orthogonal vectors?",
                        options: ["0", "1", "-1", "It depends on their magnitude"],
                        correctAnswer: 0,
                        explanation: "The dot product of two orthogonal (perpendicular) vectors is always 0."
                    },
                    {
                        id: "la-2",
                        question: "If matrix A is size 3x2 and matrix B is size 2x4, what is the size of the resulting matrix C = A x B?",
                        options: ["2x2", "3x2", "3x4", "Impossible to multiply"],
                        correctAnswer: 2,
                        explanation: "The inner dimensions match (2), so the result takes the outer dimensions (3x4)."
                    }
                ]
            },
            {
                title: "Derivatives & Chain Rule",
                resources: [
                    { title: "Backpropagation Calculus (3Blue1Brown)", url: "https://www.youtube.com/watch?v=tIeHLnjs5U8", type: "video" },
                    { title: "Khan Academy: Multivariable Calculus", url: "https://www.khanacademy.org/math/multivariable-calculus", type: "course" },
                    { title: "The Matrix Calculus You Need For Deep Learning", url: "https://explained.ai/matrix-calculus/", type: "article" }
                ],
                quiz: [
                    {
                        id: "calc-1",
                        question: "What does the Chain Rule allow us to calculate?",
                        options: ["The derivative of a sum of functions", "The derivative of a composite function", "The integral of a product", "The limit of a sequence"],
                        correctAnswer: 1,
                        explanation: "The Chain Rule is used to compute the derivative of a composite function f(g(x))."
                    },
                    {
                        id: "calc-2",
                        question: "In the context of neural networks, what does the gradient represent?",
                        options: ["The direction of steepest ascent", "The direction of steepest descent", "The global minimum", "The learning rate"],
                        correctAnswer: 0,
                        explanation: "The gradient vector points in the direction of the steepest increase of the function. We move opposing it (descent) to minimize loss."
                    }
                ]
            },
            {
                title: "Perceptrons & Activation Functions",
                resources: [
                    { title: "But what is a neural network? (3Blue1Brown)", url: "https://www.youtube.com/watch?v=aircAruvnKk", type: "video" },
                    { title: "Neural Networks and Deep Learning (Ch 1)", url: "http://neuralnetworksanddeeplearning.com/chap1.html", type: "book" },
                    { title: "Introduction to Perceptrons", url: "https://www.youtube.com/watch?v=4Gac5I64LM4", type: "video" }
                ],
                quiz: [
                    {
                        id: "act-1",
                        question: "Why do we use non-linear activation functions?",
                        options: ["To make the math easier", "To ensure positive outputs", "To allow the network to approximate complex non-linear functions", "To speed up training"],
                        correctAnswer: 2,
                        explanation: "Without non-linearities, a deep neural network is mathematically equivalent to a single linear layer."
                    },
                    {
                        id: "act-2",
                        question: "Which activation function squashes the output between 0 and 1?",
                        options: ["ReLU", "Sigmoid", "Tanh", "Linear"],
                        correctAnswer: 1,
                        explanation: "Sigmoid maps any real value into the range (0, 1), often used for probabilities."
                    }
                ]
            },
            {
                title: "Backpropagation from scratch",
                resources: [
                    { title: "Neural Networks from Scratch (Sentdex)", url: "https://www.youtube.com/playlist?list=PLQVvvaa0QuDcjD5BAw2DxE6OF2xiJYAsX", type: "video" },
                    { title: "Yes you should understand backprop (Andrej Karpathy)", url: "https://karpathy.medium.com/yes-you-should-understand-backprop-e2f06eabd496", type: "article" },
                    { title: "CS231n: Backpropagation, Intuitions", url: "https://cs231n.github.io/optimization-2/", type: "course" }
                ],
                quiz: [
                    {
                        id: "bp-1",
                        question: "What is the primary purpose of backpropagation?",
                        options: ["To initialize weights", "To calculate gradients of the loss function with respect to weights", "To make predictions", "To structure the data"],
                        correctAnswer: 1,
                        explanation: "Backpropagation efficiently computes the gradient of the loss function with respect to the weights of the network."
                    }
                ]
            }
        ],
        project: {
            id: "project-daughter-of-alice",
            title: "Daughter of Alice",
            description: "A pure Python/NumPy neural network library built from scratch.",
            technologies: ["Python", "NumPy", "PyTest"],
            deliverables: [
                "Matrix multiplication engine",
                "Backpropagation implementation",
                "95% accuracy on MNIST"
            ]
        }
    },
    {
        id: "phase-2",
        title: "The Builder",
        duration: "Weeks 5-12",
        focus: "Production Engineering & Cloud",
        description: "Shift to the Industrial Standard. Build robust APIs and deploy them using Docker.",
        theoryTopics: [
            {
                title: "CNN Architectures (ResNet, YOLO)",
                resources: [
                    { title: "CS231n: CNN Architectures", url: "https://cs231n.github.io/convolutional-networks/", type: "course" },
                    { title: "YOLOv3 Object Detection Tutorial", url: "https://blog.paperspace.com/how-to-implement-a-yolo-object-detector-in-pytorch/", type: "article" },
                    { title: "Deep Learning for Computer Vision (UMich)", url: "https://web.eecs.umich.edu/~justincj/teaching/eecs498/", type: "course" }
                ],
                quiz: []
            },
            {
                title: "REST API Design (FastAPI)",
                resources: [
                    { title: "FastAPI Official Tutorial", url: "https://fastapi.tiangolo.com/tutorial/", type: "doc" },
                    { title: "TestDriven.io: Developing APIs with FastAPI", url: "https://testdriven.io/blog/fastapi-crud/", type: "article" },
                    { title: "Building Data Science Applications with FastAPI", url: "https://www.youtube.com/watch?v=kCgGjopDfIw", type: "video" }
                ],
                quiz: []
            },
            {
                title: "Docker & Containerization",
                resources: [
                    { title: "Docker Curriculum", url: "https://docker-curriculum.com/", type: "course" },
                    { title: "Docker for Beginners (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo", type: "video" },
                    { title: "Empowering App Development for Developers (Docker Docs)", url: "https://docs.docker.com/get-started/", type: "doc" }
                ],
                quiz: []
            },
            {
                title: "SQL & Database Schemas",
                resources: [
                    { title: "SQLBolt: Interactive SQL Lessons", url: "https://sqlbolt.com/", type: "course" },
                    { title: "Database Design Course (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=jwV91aY5GME", type: "video" },
                    { title: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "doc" }
                ],
                quiz: []
            }
        ],
        project: {
            id: "project-see-food-api",
            title: "See-Food API",
            description: "A production-grade Object Detection API.",
            technologies: ["FastAPI", "PostgreSQL", "Docker Compose", "PyTorch"],
            deliverables: [
                "Image upload endpoint",
                "Async processing queue",
                "Object detection implementation",
                "Full Dockerization"
            ]
        }
    },
    {
        id: "phase-3",
        title: "The Researcher",
        duration: "Weeks 13-20",
        focus: "Complex Systems & Modern Architectures",
        description: "Master the 'System' model (Chinese). Work with Transformers and RAG pipelines.",
        theoryTopics: [
            {
                title: "Transformer Architecture (Attention is All You Need)",
                resources: [
                    { title: "The Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", type: "article" },
                    { title: "Attention Is All You Need (Paper)", url: "https://arxiv.org/abs/1706.03762", type: "doc" },
                    { title: "The Annotated Transformer (Harvard)", url: "https://nlp.seas.harvard.edu/2018/04/03/attention.html", type: "article" }
                ],
                quiz: []
            },
            {
                title: "Vector Embeddings & Databases",
                resources: [
                    { title: "Pinecone: The Learn Center", url: "https://www.pinecone.io/learn/", type: "doc" },
                    { title: "What are Vector Embeddings? (Cloudflare)", url: "https://www.cloudflare.com/learning/ai/what-are-vector-embeddings/", type: "article" },
                    { title: "Vector Databases for Beginners", url: "https://www.youtube.com/watch?v=klTvEWG3oJ4", type: "video" }
                ],
                quiz: []
            },
            {
                title: "RAG Pipelines",
                resources: [
                    { title: "LangChain RAG Tutorial", url: "https://python.langchain.com/docs/use_cases/question_answering/", type: "doc" },
                    { title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", url: "https://arxiv.org/abs/2005.11401", type: "doc" },
                    { title: "Building a RAG Pipeline (DeepLearning.AI)", url: "https://www.deeplearning.ai/short-courses/building-applications-with-vector-databases/", type: "course" }
                ],
                quiz: []
            },
            {
                title: "LLM Evaluation Metrics",
                resources: [
                    { title: "RAGAS: Evaluation Framework", url: "https://docs.ragas.io/en/stable/", type: "doc" },
                    { title: "Evaluating LLM Applications (DeepLearning.AI)", url: "https://www.deeplearning.ai/short-courses/evaluating-debugging-generative-ai/", type: "course" },
                    { title: "The Definitive Guide to LLM Eval", url: "https://www.confident-ai.com/blog/the-definitive-guide-to-llm-evaluation-metrics-and-benchmarks", type: "article" }
                ],
                quiz: []
            }
        ],
        project: {
            id: "project-scholars-nexus",
            title: "Scholar's Nexus",
            description: "A RAG system that ingests PDFs and answers questions with citations.",
            technologies: ["LangChain", "Vector DB (Chroma/Pinecone)", "Next.js", "OpenAI API"],
            deliverables: [
                "PDF Ingestion Pipeline",
                "Citation-backed answers",
                "Evaluation script for answer quality"
            ]
        }
    },
    {
        id: "phase-4",
        title: "The Architect",
        duration: "Weeks 21-24+",
        focus: "Scale, Ops, and Math Rigor",
        description: "Finalize with 'Russian Hardcore' rigor and MLOps scale.",
        theoryTopics: [
            {
                title: "Distributed Training Strategies",
                resources: [
                    { title: "PyTorch DDP Tutorial", url: "https://pytorch.org/tutorials/intermediate/ddp_tutorial.html", type: "doc" },
                    { title: "A Gentle Introduction to Distributed Training", url: "https://medium.com/huggingface/a-gentle-introduction-to-distributed-training-8d80c0587636", type: "article" },
                    { title: "Distributed Training with TensorFlow", url: "https://www.tensorflow.org/guide/distributed_training", type: "doc" }
                ],
                quiz: []
            },
            {
                title: "Kubernetes Basics",
                resources: [
                    { title: "Kubernetes Tutorials (Official)", url: "https://kubernetes.io/docs/tutorials/", type: "doc" },
                    { title: "Kubernetes for the Absolute Beginners", url: "https://www.youtube.com/watch?v=d6WC5n9G_sM", type: "video" },
                    { title: "TechWorld with Nana: K8s Course", url: "https://www.youtube.com/watch?v=X48VuDVv0do", type: "course" }
                ],
                quiz: []
            },
            {
                title: "Model Monitoring & Drift",
                resources: [
                    { title: "Evidently AI Docs", url: "https://docs.evidentlyai.com/", type: "doc" },
                    { title: "A Comprehensive Guide to Data Drift", url: "https://www.datacamp.com/tutorial/comprehensive-guide-to-data-drift", type: "article" },
                    { title: "WhyLabs: Model Monitoring 101", url: "https://whylabs.ai/blog/machine-learning-monitoring-101", type: "article" }
                ],
                quiz: []
            },
            {
                title: "MLOps Lifecycle (MLflow)",
                resources: [
                    { title: "MLflow Quickstart", url: "https://mlflow.org/docs/latest/quickstart.html", type: "doc" },
                    { title: "MLOps: Continuous Delivery and Automation Pipelines (Google)", url: "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning", type: "doc" },
                    { title: "Made With ML: MLOps Course", url: "https://madewithml.com/", type: "course" }
                ],
                quiz: []
            }
        ],
        project: {
            id: "project-deep-forge-platform",
            title: "The Deep Forge Platform",
            description: "An automated pipeline for continuous model retraining and deployment.",
            technologies: ["MLflow", "Airflow/Prefect", "Kubernetes", "Cloud Provider (AWS/GCP)"],
            deliverables: [
                "Automated Retraining Pipeline",
                "Model Registry",
                "A/B Testing Infrastructure"
            ]
        }
    }
];
