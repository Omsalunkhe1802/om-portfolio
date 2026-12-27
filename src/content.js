// All text on the site lives here. Every fact comes from Om_Salunkhe_CV.docx.
export const content = {
  name: 'Om Salunkhe',
  role: 'Junior Data Scientist at IBM',
  intro:
    'I build data pipelines, predictive models and Power BI dashboards with Python, SQL, PySpark and Databricks.',
  email: 'salunkheom02@gmail.com',
  github: 'https://github.com/omsalunkhe',

  about: [
    'I have 2+ years of professional experience across data science, data analytics and data engineering, working mainly in Python, SQL, machine learning, PySpark, Databricks and AWS.',
    'My work covers large datasets, feature engineering, statistical analysis, ETL/ELT workflows and applying machine learning to business problems. I am also familiar with cloud data platforms and GenAI concepts such as RAG and LLMs.',
  ],

  projects: [
    {
      title: 'CreditLens',
      subtitle: 'Credit risk analytics and loan default prediction',
      figures: [
        ['100K+', 'loan records'],
        ['2.5M+', 'payment transactions'],
        ['0.75', 'ROC-AUC, 2025 test set'],
        ['58.64%', 'recall, 2025 test set'],
      ],
      points: [
        'Built an end-to-end credit risk pipeline using AWS S3, Databricks and PySpark.',
        'Analyzed delinquency trends, loan vintage performance, roll rates and borrower repayment behavior.',
        'Compared Logistic Regression, Random Forest and XGBoost using chronological train-validation-test splits. The test results above are from Logistic Regression.',
      ],
      tech: 'AWS S3, Databricks, PySpark, Python, Spark SQL, Delta Lake, Pandas, Scikit-learn, XGBoost',
    },
    {
      title: 'AML Sentinel',
      subtitle: 'Anti-money-laundering risk detection and compliance',
      points: [
        'Identifies suspicious transaction patterns, including structuring, round-tripping, money mule behavior and high-value transactions.',
        'Scores risk at account level and raises automated alerts for high-risk customers.',
        'Uses retrieval-augmented generation to look up AML regulations, including FATF, PMLA and RBI guidelines, and LLM-based workflows to explain compliance insights.',
        'Automates Suspicious Activity Report generation, with Power BI dashboards for compliance monitoring.',
      ],
      tech: 'Python, PySpark, Machine Learning, GenAI, RAG, ChromaDB, Power BI',
    },
    {
      title: 'Risk Forecasting Platform',
      subtitle: 'Enterprise predictive analytics and intelligent risk forecasting',
      points: [
        'Designed an end-to-end predictive analytics solution for large-scale business datasets, with ingestion and transformation on AWS S3, Databricks and PySpark.',
        'Handled exploratory analysis, missing values, outlier detection and feature engineering in Pandas and NumPy.',
        'Developed Logistic Regression, Random Forest and XGBoost models, evaluated on accuracy, precision, recall, F1-score and ROC-AUC.',
        'Created Power BI dashboards for business trends, predictive outcomes and key performance indicators.',
      ],
      tech: 'Python, SQL, Databricks, PySpark, AWS S3, Delta Lake, Pandas, NumPy, Scikit-learn, XGBoost, Power BI',
    },
    {
      title: 'Hospital Analytics Dashboard',
      subtitle: 'Hospital operations, patient flow and financial performance',
      points: [
        'Developed interactive Power BI dashboards, with ETL workflows that prepare healthcare datasets for reporting.',
        'Implemented optimized DAX measures for key performance indicators and operational metrics.',
        'Applied Row-Level Security and Incremental Refresh to support scalable reporting.',
      ],
      tech: 'SQL, Power BI, DAX, ETL',
    },
  ],

  experience: [
    {
      role: 'Junior Data Scientist',
      place: 'IBM',
      dates: 'June 2024 – Present',
      points: [
        'Build and optimize data processing workflows using PySpark, Apache Spark and Databricks, with AWS S3 for storage and ingestion.',
        'Extract, clean and explore structured and unstructured datasets, and write optimized SQL over large volumes of data.',
        'Develop and evaluate classification and regression models using Scikit-learn and other machine learning libraries.',
        'Create analytical reports and interactive Power BI dashboards, working with cross-functional teams on business requirements.',
      ],
    },
    {
      role: 'Web & Database Development Intern',
      place: 'Revolution IT Solutions, Kolhapur',
      dates: 'July 2023 – August 2023',
      points: [
        'Designed and optimized MySQL queries for data storage, retrieval and reporting in web applications.',
        'Analyzed database requirements and developed relational database solutions for internal web projects.',
      ],
    },
  ],

  skills: [
    ['Programming', 'Python, SQL, R'],
    ['Data science and ML', 'Scikit-learn, XGBoost, Regression, Classification, Clustering, Feature Engineering, Model Evaluation, Pandas, NumPy'],
    ['Big data', 'PySpark, Apache Spark, Hadoop, Spark SQL'],
    ['Cloud and platforms', 'AWS (S3, IAM), Databricks, Snowflake, Delta Lake'],
    ['Data engineering', 'ETL/ELT Pipelines, Data Ingestion, Data Transformation, Data Cleaning, Data Warehousing, Star Schema'],
    ['Visualization', 'Power BI, DAX, Matplotlib, Seaborn, MS Excel'],
    ['Databases', 'MySQL, ChromaDB'],
    ['Generative AI', 'RAG, LLM Fundamentals, Vector Databases'],
    ['Analytics', 'Exploratory Data Analysis, Statistical Analysis, Data Preprocessing, Business Intelligence'],
  ],

  education: {
    degree: 'B.Tech, Computer Science',
    place: 'Shivaji University',
    dates: 'September 2020 – May 2024',
    note: 'GPA 7.88/10',
  },

  certifications: [
    'Microsoft Certified: Power BI Data Analyst Associate',
    'HackerRank SQL, Intermediate',
    'Python for Data Science and Machine Learning, Udemy',
  ],
};
