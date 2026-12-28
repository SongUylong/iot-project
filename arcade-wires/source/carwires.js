/* Every wire of the car after part 1. Holes are written with the letters on TOP of the board; U() gives the letter printed underneath. */
export const U = h => String.fromCharCode(153 - h.charCodeAt(0)) + h.slice(1);
/* side: 'under' = soldered on the underside, 'top' = goes in from the top, 'off' = away from the board */
const u = (id, a, an, b, bn, col, thick) => ({ id, side: 'under', a, an, b, bn, col, thick });
export const WIRES = {
  drvPower: [u('v1', 'K4', 'BAT row', 'X11', 'Driver 1, VM', 'red', 1), u('g1', 'P2', 'GND row', 'X13', 'Driver 1, GND', 'black', 1), u('v2', 'L4', 'BAT row', 'X2', 'Driver 2, VM', 'red', 1), u('g2', 'O2', 'GND row', 'X4', 'Driver 2, GND', 'black', 1)],
  drv3v3: [u('a1', 'I10', '3V3 row', 'R11', 'Driver 1, PWMA', 'orange'), u('a2', 'R11', 'Driver 1, PWMA', 'R17', 'Driver 1, PWMB', 'orange'), u('a3', 'R11', 'Driver 1, PWMA', 'X12', 'Driver 1, VCC', 'orange'), u('a4', 'H10', '3V3 row', 'R8', 'Driver 2, PWMB', 'orange'), u('a5', 'R8', 'Driver 2, PWMB', 'R2', 'Driver 2, PWMA', 'orange'), u('a6', 'R2', 'Driver 2, PWMA', 'X3', 'Driver 2, VCC', 'orange')],
  standby: [u('s1', 'E6', 'ESP32 pin 4', 'R5', 'Driver 2, STBY', 'white'), u('s2', 'R5', 'Driver 2, STBY', 'R14', 'Driver 1, STBY', 'white')],
  front: [u('f1', 'J16', 'ESP32 pin 32', 'R13', 'Driver 1, AIN1', 'yellow'), u('f2', 'I16', 'ESP32 pin 33', 'R12', 'Driver 1, AIN2', 'green'), u('f3', 'H16', 'ESP32 pin 25', 'R15', 'Driver 1, BIN1', 'blue'), u('f4', 'G16', 'ESP32 pin 26', 'R16', 'Driver 1, BIN2', 'purple')],
  rear: [u('r1', 'F6', 'ESP32 pin 16 (RX2)', 'R4', 'Driver 2, AIN1', 'yellow'), u('r2', 'G6', 'ESP32 pin 17 (TX2)', 'R3', 'Driver 2, AIN2', 'green'), u('r3', 'K6', 'ESP32 pin 21', 'R6', 'Driver 2, BIN1', 'blue'), u('r4', 'N6', 'ESP32 pin 22', 'R7', 'Driver 2, BIN2', 'purple')],
  motors: [['Front left', 'X14', 'AO1', 'X15', 'AO2'], ['Front right', 'X17', 'BO1', 'X16', 'BO2'], ['Rear left', 'X5', 'AO1', 'X6', 'AO2'], ['Rear right', 'X8', 'BO1', 'X7', 'BO2']],
  sense: [u('n1', 'L3', 'the 2 resistors', 'L16', 'ESP32 pin 34', 'green')],
  lights: [u('l1', 'I6', 'ESP32 pin 18', 'I5', 'white lights', 'white'), u('l2', 'J6', 'ESP32 pin 19', 'J5', 'red lights', 'yellow')] };
