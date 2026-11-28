/*
 * LES 13 PARTICIPANTS DU GRAND TIRAGE DE NOËL AQM
 * ------------------------------------------------
 * Source unique utilisée à la fois par le site et par le robot de tirage.
 * Les photos se placent dans public/photos/ sous le nom <id>.jpg
 * (ex. public/photos/jerome.jpg). .jpeg, .png et .webp sont aussi acceptés.
 *
 * ⚠️ Le robot de tirage refuse de fonctionner si cette liste ne contient pas
 * exactement ces 13 personnes (voir scripts/lib.mjs → EXPECTED_IDS).
 */
(function (root) {
  'use strict';
  var PARTICIPANTS = [
    { id: 'audrey', name: 'Audrey' },
    { id: 'nadira', name: 'Nadira' },
    { id: 'jerome', name: 'Jérôme' },
    { id: 'anne-cecile', name: 'Anne-Cécile' },
    { id: 'rayane', name: 'Rayane' },
    { id: 'amine', name: 'Amine' },
    { id: 'clemence', name: 'Clémence' },
    { id: 'megan', name: 'Megan' },
    { id: 'sandra', name: 'Sandra' },
    { id: 'nina', name: 'Nina' },
    { id: 'matthieu', name: 'Matthieu' },
    { id: 'alicia', name: 'Alicia' },
    { id: 'charlene', name: 'Charlène' }
  ];
  PARTICIPANTS.forEach(Object.freeze);
  Object.freeze(PARTICIPANTS);

  if (typeof module === 'object' && module.exports) {
    module.exports = PARTICIPANTS;
  } else {
    root.AQM_PARTICIPANTS = PARTICIPANTS;
  }
})(typeof self !== 'undefined' ? self : this);
