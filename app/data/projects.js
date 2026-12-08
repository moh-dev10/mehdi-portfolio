export const projects = [
  {
    id: 1,
    title: "Customer Churn Prediction",
    slug: "customer-churn-prediction",
    description:
      "Predictive modeling and retention feature analysis using Scikit-learn and ROC-AUC cross-validation.",
    details:
      "Investigated telecom and subscription churn signals across tenure, contract structure, and billing frequency. Built reproducible preprocessing pipelines in Pandas and benchmarked regularized logistic regression against gradient-boosted classifiers using stratified 5-fold validation.",
    category: "Machine Learning",
    image: "/images/project-churn-prediction.jpg",
    tags: ["Python", "Pandas", "Scikit-learn"],
    githubUrl: "#",
    demoUrl: null,
    featured: true,
  },
  {
    id: 2,
    title: "Algiers Real Estate Analysis",
    slug: "algiers-real-estate-analysis",
    description:
      "Exploratory pricing study and commune-level market distributions across Algiers property listings.",
    details:
      "Parsed unstructured bilingual property listings to normalize price-per-square-metre metrics, extract room counts via regular expressions, and map pricing variance across central and suburban Algiers communes with Matplotlib and Seaborn.",
    category: "Data Analysis",
    image: "/images/project-algiers-realestate.jpg",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    githubUrl: "#",
    demoUrl: null,
    featured: true,
  },
  {
    id: 3,
    title: "Arabic Sentiment Analysis",
    slug: "arabic-sentiment-analysis",
    description:
      "Text normalization, tokenization, and baseline sentiment classification on Arabic review corpora.",
    details:
      "Implemented diacritic stripping, alef/taa marbuta normalization, and TF-IDF n-gram vectorization for Arabic user reviews. Evaluated linear SVM and Multinomial Naive Bayes baselines via per-class F1 scores and confusion matrices.",
    category: "NLP",
    image: "/images/project-arabic-nlp.jpg",
    tags: ["Python", "NLP", "Scikit-learn"],
    githubUrl: "#",
    demoUrl: null,
    featured: true,
  },
  {
    id: 4,
    title: "E-commerce Sales Analysis",
    slug: "ecommerce-sales-analysis",
    description:
      "Cohort retention, SQL revenue aggregations, and product category performance tracking.",
    details:
      "Combined SQL window queries with Pandas cohort matrices to quantify monthly repeat purchase behavior, seasonal order elasticity, and category revenue concentration across multi-quarter transaction logs.",
    category: "Data Analytics",
    image: "/images/project-ecommerce-sales.jpg",
    tags: ["Python", "SQL", "Pandas", "Seaborn"],
    githubUrl: "#",
    demoUrl: null,
    featured: false,
  },
];