var found = findWork(params.topic);
if (!found) {
  return { found: false, topic: String(params.topic || ''), topics: Object.keys(DESK),
           summary: 'Nothing on the desk matches "' + params.topic + '". Topics: ' + Object.keys(DESK).join(', ') + '.' };
}
var work = found.work;
return {
  found: true,
  topic: found.key,
  title: work.title,
  needs_you: work.needs_you,
  news: work.news,
  notes_count: work.notes.length,
  summary: work.title + ': ' + (work.needs_you ? 'needs you to ' + work.needs_you : 'nothing needed from you') + '. ' + work.news + '.'
};
