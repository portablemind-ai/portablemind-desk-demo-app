// Invented demo data, shared by both tools (the manifest lists this file first in each tool's code).
var DESK = {
  'board pre-read': {
    title: 'Board pre-read',
    needs_you: 'approve the agenda by Thu, Dec 10',
    news: '2 new emails since Monday',
    notes: [
      { date: 'Nov 28', text: 'Keep it to three items.' },
      { date: 'Dec 2', text: 'Move finance to the front.' }
    ]
  },
  'annual report': {
    title: 'Annual report',
    needs_you: 'choose the cover quote by Mon, Dec 14',
    news: 'Design sent a second draft yesterday',
    notes: [{ date: 'Nov 30', text: 'Shorter letter from the chair this year.' }]
  },
  'budget review': {
    title: 'Budget review',
    needs_you: null,
    news: 'Nothing new this week',
    notes: []
  }
};

function findWork(topic) {
  var key = String(topic || '').toLowerCase().trim();
  var match = Object.keys(DESK).filter(function (k) { return k === key || k.indexOf(key) >= 0 || key.indexOf(k) >= 0; })[0];
  return match ? { key: match, work: DESK[match] } : null;
}
