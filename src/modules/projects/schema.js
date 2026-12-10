'use strict';
const { need } = require('../../shared/errors');

function createBody(body) {
  need(body && body.courseId, 400, '缺少课程 ID');
  need(body && body.title && String(body.title).trim(), 400, '项目标题必填');
  const startDate = body.startDate || new Date().toISOString().slice(0, 10);
  const dueDate = body.dueDate || new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
  const teamMin = body.teamMin === undefined ? 3 : Number(body.teamMin);
  const teamMax = body.teamMax === undefined ? 5 : Number(body.teamMax);
  need(!isNaN(Date.parse(startDate)) && !isNaN(Date.parse(dueDate)), 400, '项目日期格式非法');
  need(new Date(startDate) <= new Date(dueDate), 400, '项目开始日期不能晚于截止日期');
  need(
    Number.isInteger(teamMin) && Number.isInteger(teamMax) && teamMin >= 1 && teamMax >= teamMin,
    400,
    '小组人数必须为整数，且最少人数不能大于最多人数'
  );
  return {
    courseId: String(body.courseId),
    title: String(body.title).trim(),
    description: body.description ? String(body.description) : '',
    startDate: startDate,
    dueDate: dueDate,
    teamMin: teamMin,
    teamMax: teamMax
  };
}

function iterationBody(body) {
  need(body && body.name && String(body.name).trim(), 400, '迭代名称必填');
  need(body && body.dueDate, 400, '迭代截止时间必填');
  const startDate = body.startDate || new Date().toISOString().slice(0, 10);
  need(
    !isNaN(Date.parse(startDate)) && !isNaN(Date.parse(body.dueDate)),
    400,
    '迭代时间格式非法'
  );
  need(new Date(startDate) <= new Date(body.dueDate), 400, '迭代开始时间不能晚于截止时间');
  return {
    name: String(body.name).trim(),
    goal: body.goal ? String(body.goal) : '',
    startDate: startDate,
    dueDate: body.dueDate,
    deliverables: Array.isArray(body.deliverables) ? body.deliverables : []
  };
}

module.exports = { createBody: createBody, iterationBody: iterationBody };
