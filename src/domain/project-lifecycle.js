'use strict';

function dueTimestamp(value) {
  if (!value) return NaN;
  const text = String(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const parts = text.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2], 23, 59, 59, 999).getTime();
  }
  return new Date(text).getTime();
}

function hasEnded(project, now) {
  const due = dueTimestamp(project && project.dueDate);
  const current = now === undefined ? new Date() : new Date(now);
  return !isNaN(due) && !isNaN(current.getTime()) && current.getTime() >= due;
}

module.exports = {
  dueTimestamp: dueTimestamp,
  hasEnded: hasEnded
};
