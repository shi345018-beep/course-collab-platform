'use strict';
function canView(membership) {
  return !!membership;
}

function canViewSummary(membership) {
  return !!membership && (membership.role === 'teacher' || membership.role === 'ta' || membership.role === 'admin');
}

function canGrade(membership) {
  return !!membership && (membership.role === 'teacher' || membership.role === 'admin');
}

function canExport(membership) {
  return !!membership && (membership.role === 'teacher' || membership.role === 'ta' || membership.role === 'admin');
}

function canAppeal(membership, isTeamMember) {
  return !!membership && membership.role === 'student' && !!isTeamMember;
}

module.exports = {
  canView: canView,
  canViewSummary: canViewSummary,
  canGrade: canGrade,
  canExport: canExport,
  canAppeal: canAppeal
};
