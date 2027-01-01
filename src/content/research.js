/** The text and links of the Research section. */
export const STEPS = [
  {
    title: "First, it learns cars and buses",
    text: "A detector trained on a fixed set of classes finds those classes, and nothing else.",
  },
  {
    title: "Teach it people, and it forgets",
    text: "Train only on the new class and the old ones fade. This is called catastrophic forgetting.",
  },
  {
    title: "With a teacher, it keeps both",
    text: "A frozen copy of the old model guides the new one at three levels: image features, region proposals and final detections.",
  },
];

export const PAPER = {
  url: "https://doi.org/10.1109/ACCESS.2025.3613768",
  codeUrl: "https://github.com/shahrul-amin/Incremental-Object-Detection",
  citation: "Back and Forward Incremental Learning Through Knowledge Distillation for Object Detection Unmanned Aerial Vehicles. IEEE Access, 2025.",
};
