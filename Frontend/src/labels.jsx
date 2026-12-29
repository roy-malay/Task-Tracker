// left = saved in database (don't change), right = shown on screen
export const priorityLabels = { Low: "Can Wait", Medium: "Important", High: "Urgent" };
export const statusLabels = { Pending: "To Do", "In Progress": "Doing", Completed: "Done" };

export const toOptions = (labels) =>
  Object.entries(labels).map(([value, label]) => (
    <option key={value} value={value}>{label}</option>
  ));