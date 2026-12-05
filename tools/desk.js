var items = Object.keys(DESK).map(function (key) {
  return { topic: key, title: DESK[key].title, needs_you: DESK[key].needs_you };
});
var waiting = items.filter(function (item) { return item.needs_you; }).length;
return {
  items: items,
  summary: items.length + ' pieces of work on the desk, ' + waiting + ' waiting on you: ' +
           items.map(function (item) { return item.title + (item.needs_you ? ' (' + item.needs_you + ')' : ''); }).join('; ') + '.'
};
