export type Chapter = {
  heading: string;
  note?: string;
  // One-based album positions. Each row is a single photograph or a pair.
  rows: ([number] | [number, number])[];
};

export const stories: Record<string, Chapter[]> = {
  "asem-himal": [
    { heading: "The morning", note: "In the mirror, I could fit a whole room into one frame.", rows: [[1, 2], [7], [9]] },
    { heading: "Through the veil", note: "From one side, I could see Himal and the family gathered behind him. From the other, Asem’s smile through the red.", rows: [[14, 15], [16]] },
    { heading: "Two families", rows: [[18, 19], [20], [23, 24]] },
    { heading: "The dance floor", rows: [[26]] },
  ],
  "claire-daniel": [
    { heading: "Under the lights", note: "The notes were hanging just above them. Claire reached for one, and a moment later Daniel was on one knee.", rows: [[1], [2, 3], [6]] },
    { heading: "A second surprise", note: "At the door, her hand went back to her mouth. This time it was for the people waiting inside.", rows: [[10], [11, 13], [15]] },
  ],
  "samantha-rob": [
    { heading: "By the railing", note: "A few seconds separate the laugh over her phone and the look down at Rob.", rows: [[2, 3], [5], [7, 8]] },
    { heading: "Across the garden", rows: [[10], [11]] },
  ],
  paperplane: [
    { heading: "Late afternoon", rows: [[1, 2], [4, 5]] },
    { heading: "Last light", rows: [[10, 11], [13, 15]] },
  ],
  linh: [
    { heading: "Lines and shadows", rows: [[1, 2], [3, 5]] },
    { heading: "In the stacks", rows: [[7, 8], [10, 12]] },
  ],
  xavier: [
    { heading: "The limestone steps", note: "I kept coming back to this quiet stretch of steps. One cap, a few lines of stone and a patch of daylight.", rows: [[1, 2], [3, 4]] },
    { heading: "Across campus", rows: [[7, 10], [14, 18]] },
  ],
  minjun: [
    { heading: "A walk around KU", rows: [[1, 2], [3, 4], [6, 7]] },
  ],
  bijay: [
    { heading: "An evening on campus", rows: [[1, 3], [5, 7]] },
    { heading: "Into dusk", rows: [[9, 11]] },
  ],
};
