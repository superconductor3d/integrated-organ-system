// Cool intro: ~2s max, tap/scroll/key skips instantly, never blocks content.
(function () {
  var intro = document.getElementById("intro");
  if (!intro) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { intro.remove(); return; }
  var done = false;
  function skip() { if (done) return; done = true; intro.classList.add("done"); setTimeout(function(){ intro.remove(); }, 300); }
  setTimeout(skip, 2000);
  ["pointerdown", "touchstart", "wheel", "keydown", "scroll"].forEach(function (ev) {
    window.addEventListener(ev, skip, { once: true, passive: true });
  });
})();

const plates = [
  ["PLATE_07_DELTA_TOWER_FRONT.png", "Plate 07 — Cryogenic delta tower, front"],
  ["PLATE_08_DELTA_TOWER_ISOMETRIC.png", "Plate 08 — Delta tower, isometric / side"],
  ["PLATE_09_CHAMBER_TOP_DOWN.png", "Plate 09 — Print chamber, top down"],
  ["PLATE_10_DELTA_ARMS_PRINT_HEAD.png", "Plate 10 — Delta arms and print head detail"],
  ["PLATE_11_LOWER_CONTROL_CHAMBER.png", "Plate 11 — Lower control / electronics chamber"],
  ["PLATE_12_LN2_SUPPLY_LOOP.png", "Plate 12 — Liquid nitrogen supply loop"],
  ["PLATE_13_PRINT_HEAD_EXPLODED.png", "Plate 13 — Print head, exploded"],
  ["PLATE_14_DELTA_LINKAGE_BUILD_PLATE.png", "Plate 14 — Delta linkage and build plate"],
  ["PLATE_15_CHAMBER_DOOR_SEAL_FRAME.png", "Plate 15 — Chamber door, seal and frame"],
  ["PLATE_16_POWDER_RESERVOIR_EXTRUDER.png", "Plate 16 — Powder reservoir and extruder"],
  ["PLATE_17_SENSOR_MAP_CONTROL_BLOCK.png", "Plate 17 — Sensor map and control block"],
  ["PLATE_18_SAFETY_INTERLOCK_CHAIN.png", "Plate 18 — Safety interlock chain"],
  ["PLATE_19_PROCESS_SEQUENCE.png", "Plate 19 — Process sequence"],
  ["PLATE_20_PARTNERSHIP_DISH_TEST.png", "Plate 20 — Partnership lab dish test"],
  ["PLATE_01_SYSTEM_OVERVIEW.png", "Plate 01 — Bench system overview (Ender 3)"],
  ["PLATE_02_BUILD_CHAMBER_CUTAWAY.png", "Plate 02 — Build chamber cutaway"],
  ["PLATE_03_DRY_ICE_CO2_POWDER_FLOW.png", "Plate 03 — Dry ice, CO2 and powder flow"],
  ["PLATE_04_THERMAL_LASER_CONTROL.png", "Plate 04 — Thermal and laser control"],
  ["PLATE_05_ELECTRICAL_STIMULATION_MONITORING.png", "Plate 05 — Electrical stimulation and monitoring"],
  ["PLATE_06_PROCESS_FLOW_SAFETY_GATES.png", "Plate 06 — Process flow and safety gates"]
];
const images = [
  ["process-05-heart-lungs-in-printer.webp", "Heart/lungs form in the tower — concept visualization"],
  ["process-01-cryogenic-delta-tower.webp", "Cryogenic delta tower — concept visualization"],
  ["process-02-layer-printing-closeup.webp", "Layer printing close-up — concept visualization"],
  ["process-03-preparation-bench.webp", "Preparation bench — concept visualization"],
  ["process-08-dry-ice-sheets-reservoir.webp", "Dry-ice sheets and reservoir — concept visualization"],
  ["process-06-control-chamber.webp", "Lower control chamber — concept visualization"],
  ["process-04-inspection-postprocessing.webp", "Inspection and post-processing — concept visualization"],
  ["process-07-electrical-dish-test-lab.webp", "Partner lab dish test — concept visualization"]
];
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
function fillGallery(id, items, dir) {
  const gallery = document.getElementById(id);
  if (!gallery) return;
  items.forEach(([file, cap]) => {
    const fig = document.createElement("figure");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "Enlarge " + cap);
    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = dir + file;
    img.alt = cap;
    btn.appendChild(img);
    btn.addEventListener("click", () => {
      lbImg.src = img.src; lbImg.alt = cap; lbCap.textContent = cap; lb.hidden = false;
    });
    const fc = document.createElement("figcaption");
    fc.textContent = cap;
    fig.appendChild(btn); fig.appendChild(fc); gallery.appendChild(fig);
  });
}
fillGallery("gallery", plates, "assets/blueprints/");
fillGallery("imgGallery", images, "assets/images/");
document.getElementById("lbClose").addEventListener("click", () => { lb.hidden = true; lbImg.src = ""; });
lb.addEventListener("click", (e) => { if (e.target === lb) { lb.hidden = true; lbImg.src = ""; } });
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
