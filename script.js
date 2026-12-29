const plates = [
  ["PLATE_07_DELTA_TOWER_FRONT.png", "Plate 07 — Cryogenic delta tower, front"],
  ["PLATE_08_DELTA_TOWER_ISOMETRIC.png", "Plate 08 — Delta tower, isometric / side"],
  ["PLATE_09_CHAMBER_TOP_DOWN.png", "Plate 09 — Print chamber, top down"],
  ["PLATE_10_DELTA_ARMS_PRINT_HEAD.png", "Plate 10 — Delta arms and print head detail"],
  ["PLATE_11_LOWER_CONTROL_CHAMBER.png", "Plate 11 — Lower control / electronics chamber"],
  ["PLATE_12_LN2_SUPPLY_LOOP.png", "Plate 12 — Liquid nitrogen supply loop"],
  ["PLATE_01_SYSTEM_OVERVIEW.png", "Plate 01 — Bench system overview (Ender 3)"],
  ["PLATE_02_BUILD_CHAMBER_CUTAWAY.png", "Plate 02 — Build chamber cutaway"],
  ["PLATE_03_DRY_ICE_CO2_POWDER_FLOW.png", "Plate 03 — Dry ice, CO2 and powder flow"],
  ["PLATE_04_THERMAL_LASER_CONTROL.png", "Plate 04 — Thermal and laser control"],
  ["PLATE_05_ELECTRICAL_STIMULATION_MONITORING.png", "Plate 05 — Electrical stimulation and monitoring"],
  ["PLATE_06_PROCESS_FLOW_SAFETY_GATES.png", "Plate 06 — Process flow and safety gates"]
];
const gallery = document.getElementById("gallery");
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
plates.forEach(([file, cap]) => {
  const fig = document.createElement("figure");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "Enlarge " + cap);
  const img = document.createElement("img");
  img.loading = "lazy";
  img.src = "assets/blueprints/" + file;
  img.alt = cap;
  btn.appendChild(img);
  btn.addEventListener("click", () => {
    lbImg.src = img.src;
    lbImg.alt = cap;
    lbCap.textContent = cap;
    lb.hidden = false;
  });
  const fc = document.createElement("figcaption");
  fc.textContent = cap;
  fig.appendChild(btn);
  fig.appendChild(fc);
  gallery.appendChild(fig);
});
document.getElementById("lbClose").addEventListener("click", () => { lb.hidden = true; lbImg.src = ""; });
lb.addEventListener("click", (e) => { if (e.target === lb) { lb.hidden = true; lbImg.src = ""; } });
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
