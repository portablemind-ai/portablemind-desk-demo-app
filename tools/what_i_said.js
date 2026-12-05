var found = findWork(params.topic);
if (!found) {
  return { found: false, topic: String(params.topic || ''), notes: [], summary: 'No saved notes for "' + params.topic + '".' };
}
return {
  found: true,
  topic: found.key,
  title: found.work.title,
  notes: found.work.notes,
  summary: found.work.notes.length + ' saved note(s) on ' + found.work.title + '.'
};
