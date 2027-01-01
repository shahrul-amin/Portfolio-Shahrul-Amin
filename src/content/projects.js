/** The built-in projects, shown until the API answers. They have the same shape as /api/projects. */
export const PROJECTS = [
  {
    title: "AutoLoan",
    summary: "A mobile app that scores credit and predicts loan approval. When it says no, it explains what would need to change for a yes.",
    builtWith: "Flutter, Flask, Firebase, scikit-learn, DiCE",
    cardColor: "blue",
    kind: "Mobile app",
    imgSrc: "/images/project/autoloan.webp",
    projectLink: "https://github.com/shahrul-amin/Auto_Loan",
  },
  {
    title: "Datagent",
    summary: "Upload a dataset and ask about it in plain English. An AI agent explores it, answers and draws the charts.",
    builtWith: "React, Flask, Gemini API, Plotly",
    cardColor: "pale",
    kind: "AI agent",
    imgSrc: "/images/project/datagent.webp",
    projectLink: "https://github.com/shahrul-amin/Datagent",
  },
  {
    title: "Vehicle counting",
    summary: "Counts cars crossing a line in traffic video, follows each one from frame to frame and estimates its speed.",
    builtWith: "YOLOv3, SORT, Python",
    cardColor: "yellow",
    kind: "Object tracking",
    imgSrc: "/images/project/vehicle-counting.webp",
    projectLink: "https://github.com/shahrul-amin/Vehicle-Counting-Using-YOLOv3-and-SORT",
  },
  {
    title: "Incremental learning",
    summary: "Teaches an object detector new classes without losing the old ones. This is the code behind my IEEE Access paper.",
    builtWith: "PyTorch, Detectron2, Python",
    cardColor: "black",
    kind: "Object detection",
    imgSrc: "/images/project/incremental-learning.webp",
    projectLink: "https://github.com/shahrul-amin/Incremental-Object-Detection",
  },
];
