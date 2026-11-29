"use strict";

// Each list describes the obstacles before one of the five answer gates.
const COURSE_ROADS = [
 { // Centre-ville: learn one gesture at a time.
  spacing: 7.8,
  rounds: [["jump"], ["slide"], ["jump"], ["slide"], ["jump"]]
 },
 { // Stade: link jumps and slides with room to recover between them.
  spacing: 6.2,
  rounds: [["slide"], ["jump"], ["jump","slide"], ["slide","jump"], ["jump","slide"]]
 },
 { // Corniche: take off, then find the free lane.
  spacing: 5.75,
  rounds: [["jump","dodge"], ["slide","dodge"], ["jump","dodge"], ["slide","dodge"], ["jump","dodge"]]
 },
 { // Port: escape the container stacks before tackling the next load.
  spacing: 5.4,
  rounds: [["dodge","jump"], ["dodge","slide"], ["dodge","jump"], ["dodge","slide"], ["dodge","jump","dodge"]]
 },
 { // Marché: consecutive rows of stalls require two distinct lane changes.
  spacing: 5.05,
  rounds: [["dodge","dodge"], ["slide","dodge"], ["dodge","dodge"], ["jump","dodge","dodge"], ["dodge","dodge","slide"]]
 },
 { // Parc: vary the order of the three gestures through the garden.
  spacing: 4.7,
  rounds: [["dodge","jump"], ["dodge","jump","slide"], ["slide","dodge","jump"], ["jump","slide","dodge"], ["dodge","slide","jump"]]
 },
 { // Gare: combine known gestures and finish on the correct platform.
  spacing: 4.3,
  rounds: [["dodge","jump","slide"], ["slide","dodge","dodge"], ["jump","slide","dodge"], ["dodge","jump","dodge"], ["dodge","slide","jump","dodge"]]
 },
 { // Habous: weave between tile stands, then clear each workbench.
  spacing: 4.25,
  rounds: [["dodge","slide","jump"], ["jump","dodge","slide"], ["dodge","jump","dodge"], ["slide","dodge","jump","slide"], ["dodge","jump","slide","dodge"]]
 },
 { // Hay: cross the lanes to reach the next mailbox.
  spacing: 4.2,
  rounds: [["jump","slide","jump"], ["dodge","jump","dodge"], ["slide","jump","slide","jump"], ["dodge","slide","dodge","slide"], ["jump","dodge","jump","dodge"]]
 },
 { // Sindibad: four-beat combinations on the way to each boarding gate.
  spacing: 4.1,
  rounds: [["dodge","jump","slide","dodge"], ["jump","slide","dodge","jump"], ["slide","dodge","jump","slide"], ["dodge","slide","jump","dodge"], ["jump","dodge","slide","dodge"]]
 },
 { // Workshop: clear racks and workbenches in increasingly long combinations.
  spacing: 4.0,
  rounds: [["jump","dodge","slide","jump"], ["slide","jump","dodge","dodge"], ["dodge","slide","jump","dodge"], ["dodge","jump","slide","dodge","jump"], ["jump","dodge","slide","jump","dodge"]]
 },
 { // Garden: connect all three gestures through five closely spaced beds.
  spacing: 3.9,
  rounds: [["slide","jump","dodge","slide","dodge"], ["dodge","jump","slide","dodge","jump"], ["jump","slide","dodge","jump","slide"], ["dodge","slide","jump","dodge","slide"], ["slide","dodge","jump","slide","dodge"]]
 }
];

const COURSE_SPEEDS = [.82,1,1.32];
const MIN_OBSTACLE_SECONDS = 2.35;

function courseLayout(rank, round, speed) {
 const road = COURSE_ROADS[rank];
 const types = road.rounds[round];
 // Count all preceding rounds, including those of earlier missions. This
 // keeps the first straight on the next route above the last cruising pace.
 const completedRounds = rank * 5 + round;
 const pace = COURSE_SPEEDS[speed] * (1 + completedRounds / 100);
 // Contact is 80% into the segment: even at Sprint, show the obstacle at
 // least 1.88 s before impact and allow the 1.12 s slide to finish.
 const segmentTime = Math.max(MIN_OBSTACLE_SECONDS, road.spacing / pace);
 return {types, count:types.length, pace, segmentTime};
}
