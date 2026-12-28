"""Builds the Lumen site: home, shop, arcade, arcade-board, racer. Output in dist/."""
import json, os, shutil, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
A, C = '../arcade-board/source/img/', '../racer/source/img/'
FONT = '../arcade/source/'
for d in ('dist/assets', 'dist/shop', 'dist/arcade', 'dist/arcade-board', 'dist/racer'):
    os.makedirs(d, exist_ok=True)
for f in ('pix.woff2', 'cr.woff2', 'cb.woff2'):
    shutil.copy(FONT + f, 'dist/assets/' + f)

# percent of the shop's photo to keep, so its banners are cut away
STD = (8, 13, 92, 87); ALL = (0, 0, 100, 100)
CROP = {98: (10, 28, 90, 78), 3392: (18, 28, 92, 76), 3393: (8, 28, 92, 80), 3319: (28, 24, 72, 76), 3620: (20, 20, 84, 84), 3336: (73, 30, 96, 70),
        1566: (26, 24, 72, 60), 1567: (38, 47, 82, 78), 515: ALL, 686: ALL, 734: ALL, 879: ALL, 526: ALL, 496: ALL, 504: ALL, 584: ALL, 'mic': ALL, 'nut': ALL, 'board': ALL,
        'chg': (24, 32, 76, 66), 2246: (10, 28, 90, 80), 3676: (16, 30, 84, 72), 376: (14, 26, 86, 84), 2498: (14, 24, 86, 86)}
FILE = {'mic': A + 'L_inmp44_0.src', 'board': A + 'L_black-_0.src', 'chg': C + 'kchg.src', 'nut': C + 'knut.src', 'spk': A + 'k3392.src', 'pen': A + 'k3101.src'}


def photo(k):
    src = FILE.get(k) or next(p for p in (f'{A}k{k}.src', f'{C}k{k}.src') if os.path.exists(p))
    kind = subprocess.run(['file', '-b', '--mime-type', src], capture_output=True, text=True).stdout.strip().split('/')[1]
    w, h = map(int, subprocess.run(['magick', 'identify', '-format', '%w %h', f'{kind}:{src}'], capture_output=True, text=True).stdout.split()[:2])
    a = CROP.get({'spk': 3392, 'pen': 3101}.get(k, k), STD)
    geo = f'{int(w * (a[2] - a[0]) / 100)}x{int(h * (a[3] - a[1]) / 100)}+{int(w * a[0] / 100)}+{int(h * a[1] / 100)}'
    subprocess.run(['magick', f'{kind}:{src}', '-background', 'white', '-flatten', '-crop', geo, '+repage', '-resize', '400x400',
                    '-gravity', 'center', '-extent', '420x420', '-quality', '78', f'dist/assets/{k}.jpg'], check=True)


# id, name, code, how many for Arcade, how many for the car, cents each, unit, what it is for, what to check
KH = [
 ('Main parts', [
  (98, 'ESP32-S3 board, N16R8', '06.08.06', 1, 0, 500, '', 'Brain of the Arcade', 'Says N16R8. Two USB-C ports.'),
  (3101, 'Touch screen, 2.8"', '06.04.24', 1, 0, 550, '', 'Face, text and touch', 'Check U1 on the back first.'),
  (2724, 'Amplifier MAX98357', '04.08.35', 1, 0, 200, '', 'Drives the speaker', 'Green connector and 7 pins.'),
  (1103, 'Knob module', '04.10.23', 1, 0, 50, '', 'Volume, press to pause', 'Turns with clicks.'),
  (1818, 'Light bar, 8 LEDs', '06.03.11', 1, 0, 75, '', 'Lights the LUMEN sign', 'One end says DIN.'),
  (2561, 'Red button, 12 mm', '08.10.22', 1, 0, 25, '', 'Press to talk', 'Springs back, has a nut.'),
  (2559, 'Blue button, 12 mm', '08.10.24', 1, 0, 25, '', 'Stop, go home', 'Springs back, has a nut.'),
  (2246, 'ESP32 DevKit V1, 30 pins', '06.08.01', 0, 1, 400, '', 'Brain of the car', 'The regular ESP32, not the S3. USB-C.')]),
 ('Battery and power', [
  (145, '18650 battery, 2500 mAh', 'TAB-10', 0, 2, 220, '', 'Runs the car', 'Buy 2 the same.'),
  (153, 'Holder for 2 batteries', '04.06.03', 0, 1, 50, '', 'Keeps the batteries in the car', 'One red and one black wire.'),
  (3676, 'Protection board, 2S 3.7V 10A', 'UH023', 0, 1, 100, '', 'Protects the batteries', '3.7V. The 3.2V one looks the same, do not take it.'),
  (504, 'Fuse holder, 5 x 20 mm', '09.02.17', 0, 1, 13, '', 'Holds the fuse', '2 metal tabs.'),
  (496, 'Fuse, 5A, 5 x 20 mm', 'UI017', 0, 1, 3, '', 'Burns first if wires touch', 'Says 5A.'),
  (2498, '5V power module MP1584', 'VK012', 0, 1, 75, '', 'Makes 5V for the ESP32', 'The fixed 5V version.'),
  (1724, 'Power switch KCD1-101, 6A', '09.02.03', 0, 1, 15, '', 'Car on and off', 'The bigger switch.'),
  (1864, 'Power switch KCD1-11, 3A', '09.02.02', 1, 0, 10, '', 'Arcade on and off', 'The smaller switch, 15 x 10 mm.'),
  (3393, 'USB-C socket with wires', '09.01.15', 1, 0, 30, '', 'Arcade power input', 'One red and one black wire.'),
  (515, 'Capacitor, 1000uF 16V', 'ZA010', 2, 0, 4, '', 'Keeps Arcade power steady', 'Says 1000uF, 16V or higher.'),
  (526, 'Capacitor, 470uF 25V', 'ZB008', 0, 2, 3, '', 'Keeps car power steady', 'Says 470uF, 25V.'),
  (584, 'Small capacitor 104', 'XH009', 0, 4, 2, '', 'Stops motor noise', 'Says 104.')]),
 ('Wires, pins and lights', [
  (187, 'Male pin strip', '09.03.11', 2, 0, 10, '', 'Wires plug in here', '40 pins, 2.54 mm.'),
  (184, 'Female socket strip', '09.03.10', 2, 2, 10, '', 'Chips plug in here', '40 holes, 2.54 mm.'),
  (253, 'Jumper wires, female to female', 'es0253', 1, 1, 75, 'pack', 'Thin wires for signals', 'Holes at both ends, 40 wires.'),
  (1566, 'Red wire, 1 m', '01.01.00', 1, 2, 20, '', 'Power', '22AWG.'),
  (1567, 'Black wire, 1 m', '01.01.00', 1, 2, 20, '', 'Ground', '22AWG.'),
  (376, 'Solder board, 5 x 7 cm', '07.09.21', 0, 1, 50, '', 'Holds the car chips', '5 x 7 cm.'),
  (686, 'Resistor, 330 ohm', '', 10, 4, 1, '', 'Protects the lights', 'Ask for 330 ohm.'),
  (734, 'Resistor, 33k', '', 0, 1, 1, '', 'Measures the car battery', 'Ask for 33k.'),
  (879, 'Resistor, 10k', 'YH005', 0, 1, 2, '', 'Measures the car battery', 'Ask for 10k.'),
  (2704, 'White light, 5 mm', '06.06.11', 0, 2, 3, '', 'Car front lights', ''),
  (2703, 'Red light, 5 mm', '06.05.23', 0, 2, 3, '', 'Car brake lights', '')]),
 ('Screws', [
  (1544, 'Screws, M3 x 8', '08.01.14', 1, 0, 10, 'pack', 'Close the Arcade door', '10 pieces.'),
  (3196, 'Screws, M3 x 6', '08.01.13', 1, 0, 10, 'pack', 'Hold the Arcade screen', '10 pieces.'),
  (3336, 'Brass inserts, M3 x 4', 'UJ020', 8, 0, 4, '', 'Metal threads for the Arcade', 'M3, 4 mm high.'),
  (2295, 'Screws, M3 x 30', '08.01.23', 0, 1, 27, 'pack', 'Fix the 4 motors', '10 pieces, 30 mm long.'),
  (2289, 'Screws, M3 x 12', '08.01.16', 0, 1, 15, 'pack', 'Hold the car battery and body', '10 pieces, 12 mm long.')]),
 ('Tools, for both projects', [
  (1801, 'Solder wire, 50 g', '06.13.00', 1, 0, 200, '', 'Joins the metal', '0.8 mm.'),
  (3620, 'Flux', '03.05.00', 1, 0, 40, '', 'Helps the solder flow', 'Syringe, RMA-223.'),
  (1127, 'Multimeter', 'WA032', 1, 0, 250, '', 'Checks for short circuits', 'Comes with 2 test wires.'),
  (3008, 'Wire stripper', '08.13.00', 1, 0, 200, '', 'Cuts and strips wires', '6 inches.'),
  (1811, 'Glue gun, 7 mm', '03.06.01', 1, 0, 250, '', 'Holds parts in place', 'Only 1 left online.'),
  (1823, 'Glue sticks, 7 mm', '04.01.38', 2, 0, 15, '', 'For the glue gun', '7 mm, not 11 mm.'),
  (3319, 'Phillips screwdriver', '09.10.19', 1, 0, 15, '', 'For all the M3 screws', 'Cross-shaped tip.')])]
LS = [('Buy these', [
  ('mic', 'Microphone INMP441', 'Circle Soldering', 1, 0, 275, '', 'Hears your voice', 'Round, pins already soldered.'),
  ('spk', 'Speaker box, 3070', 'XHXDZ-3070', 1, 0, 100, '', 'Voice and music', 'Closed box, about 70 x 30 mm.'),
  ('board', 'Solder board, 5 x 7 cm', 'Black Zero PCB Double', 1, 0, 40, '', 'Holds the Arcade chips', 'Holes on both sides.'),
  ('chg', 'USB-C charging board, 2S 1A', '16008', 0, 1, 75, '', 'Charges the car batteries', 'Says 2S 1A TYPE-C.'),
  ('nut', 'Lock nuts, M3', 'DIN985 Steel Lock Nut, M3', 0, 2, 15, 'pack', 'For the car screws, do not shake loose', '10 pieces in each pack, plastic ring inside.'),
  ('pen', 'Touch screen, 2.8"', '2.8" Inch Pen ILI9341', 1, 0, 870, '', 'Face, text and touch', 'Check U1 here too.')])]
tot = lambda G, skip=(): sum((x[3] + x[4]) * x[5] for _, g in G for x in g if x[0] not in skip)
kh, ls = tot(KH), tot(LS, ('pen',))
assert (kh, ls) == (4071, 520), (kh, ls)
for G in (KH, LS):
    for _, g in G:
        for x in g:
            photo(x[0])
shutil.copy(A + 'u1.jpg', 'dist/assets/u1.jpg')
for k in ('arcade', 'racer'):
    shutil.copy(f'shots/{k}.jpg', f'dist/assets/{k}-shot.jpg')

css = open('site.css').read()
page = lambda f, **k: __import__('functools').reduce(lambda s, i: s.replace('/*' + i[0] + '*/', i[1]), k.items(), open(f).read())
open('dist/assets/site.css', 'w').write(css)
open('dist/shop/index.html', 'w').write(page('shop.html', DATA=json.dumps({'kh': KH, 'ls': LS}, ensure_ascii=False)))
n = sum(len(g) for _, g in KH)
m = lambda c: f'${c / 100:.2f}'
open('dist/index.html', 'w').write(page('home.html', TOTAL=m(kh + ls), KH=m(kh), LS=m(ls), KN=str(n), LN='5'))

# the two project pages
shutil.copy('../arcade/index.html', 'dist/arcade/index.html')
h = open('../racer/Lumen Racer.html').read()
a = '<header><h1>Lumen Racer</h1>'; assert h.count(a) == 1
open('dist/racer/index.html', 'w').write(h.replace(a, a + '<a href="../" style="color:var(--fg);font-weight:700;padding:11px 0;margin-right:auto">Both projects</a>'))
# the Arcade wiring board: the old shopping page, opened on its wiring part only
h = open('../arcade-board/Lumen Arcade shopping list.html').read()
for a, c in (('<h1>Lumen Arcade shopping list</h1>', '<p><a href="../" style="color:var(--fg);font-weight:700;display:inline-block;padding:11px 0">Both projects</a></p><h1>Lumen Arcade wiring board</h1>'),
             ('<title>Lumen Arcade shopping list</title>', '<title>Lumen Arcade wiring board</title>'),
             ('</style>', '.tabs,#bar,main>.in{display:none}</style>'), ("view(location.hash=='#fit'?'fit':S.v||'buy');", "view('fit');")):
    assert h.count(a) == 1, a
    h = h.replace(a, c)
open('dist/arcade-board/index.html', 'w').write(h)
print('KHMERES', m(kh), n, 'items | LetStore', m(ls), '| both', m(kh + ls))
