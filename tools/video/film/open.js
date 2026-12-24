/* film.html?<name>: loads the course kit, the simulations of the film's chapter and the film itself, one after another. */
(function () {
  'use strict';
  var name = location.search.slice(1), ch = +/^hn(\d\d)/.exec(name)[1], C = '../../../courses/spaceeng/', DIR = { 4: '04-attitude-control', 5: '05-thermal', 6: '06-comms-ground', 7: '07-observation' }[ch] + '/sims/';
  var FILES = { 4: ['00-scene', '00-sky', '00-tools', 'topic-01', 'topic-02', 'topic-03', 'topic-04', 'topic-05', 'topic-06', 'summary', 'glossary'], 5: ['00-scene', '00-tools', '01-heat', 'topic-01', 'topic-02', 'topic-03', 'topic-04', 'topic-05', 'topic-06', 'summary', 'glossary'],
    6: ['00-scene', '00-tools', '01-link', 'topic-01', 'topic-02', 'topic-03', 'topic-04', 'topic-05', 'topic-06', 'summary', 'glossary'], 7: ['00-scene', '00-tools', '01-eye', 'topic-01', 'topic-02', 'topic-03', 'topic-04', 'topic-05', 'topic-06', 'summary', 'glossary'] }[ch];
  ['00-land', '10-kit', '20-view3d'].map(function (f) { return C + 'shared/' + f + '.js'; }).concat(FILES.map(function (f) { return C + 'chapters/' + DIR + f + '.js'; }), ['parts.js', 'films/' + name + '.js']).forEach(function (f) { document.write('<script src="' + f + '"><\/script>'); });
})();
