// Cuboid
function calculateCuboid() {
  let l = +document.getElementById("lengthCuboid").value;
  let w = +document.getElementById("widthCuboid").value;
  let h = +document.getElementById("heightCuboid").value;
  document.getElementById("volumeCuboid").textContent = (l * w * h).toFixed(2);
  document.getElementById("tsaCuboid").textContent = (
    2 *
    (l * w + w * h + l * h)
  ).toFixed(2);
  document.getElementById("csaCuboid").textContent = (2 * h * (l + w)).toFixed(
    2
  );
}

// Cube
function calculateCube() {
  let s = +document.getElementById("sideCube").value;
  document.getElementById("volumeCube").textContent = Math.pow(s, 3).toFixed(2);
  document.getElementById("tsaCube").textContent = (6 * s * s).toFixed(2);
  document.getElementById("csaCube").textContent = (4 * s * s).toFixed(2);
}

// Cylinder
function calculateCylinder() {
  let r = +document.getElementById("radiusCylinder").value;
  let h = +document.getElementById("heightCylinder").value;
  document.getElementById("volumeCylinder").textContent = (
    Math.PI *
    r *
    r *
    h
  ).toFixed(2);
  document.getElementById("tsaCylinder").textContent = (
    2 *
    Math.PI *
    r *
    (r + h)
  ).toFixed(2);
  document.getElementById("csaCylinder").textContent = (
    2 *
    Math.PI *
    r *
    h
  ).toFixed(2);
}

// Cone
function calculateCone() {
  let r = +document.getElementById("radiusCone").value;
  let h = +document.getElementById("heightCone").value;
  let l = Math.sqrt(r * r + h * h);
  document.getElementById("volumeCone").textContent = (
    (1 / 3) *
    Math.PI *
    r *
    r *
    h
  ).toFixed(2);
  document.getElementById("tsaCone").textContent = (
    Math.PI *
    r *
    (r + l)
  ).toFixed(2);
  document.getElementById("csaCone").textContent = (Math.PI * r * l).toFixed(2);
}

// Sphere
function calculateSphere() {
  let r = +document.getElementById("radiusSphere").value;
  document.getElementById("volumeSphere").textContent = (
    (4 / 3) *
    Math.PI *
    Math.pow(r, 3)
  ).toFixed(2);
  document.getElementById("tsaSphere").textContent = (
    4 *
    Math.PI *
    r *
    r
  ).toFixed(2);
  document.getElementById("csaSphere").textContent = (
    4 *
    Math.PI *
    r *
    r
  ).toFixed(2); // same for sphere
}

// Hemisphere
function calculateHemisphere() {
  let r = +document.getElementById("radiusHemisphere").value;
  document.getElementById("volumeHemisphere").textContent = (
    (2 / 3) *
    Math.PI *
    Math.pow(r, 3)
  ).toFixed(2);
  document.getElementById("tsaHemisphere").textContent = (
    3 *
    Math.PI *
    r *
    r
  ).toFixed(2);
  document.getElementById("csaHemisphere").textContent = (
    2 *
    Math.PI *
    r *
    r
  ).toFixed(2);
}

// Triangular Prism
function calculateTP() {
  let b = +document.getElementById("baseTP").value;
  let h = +document.getElementById("heightTP").value;
  let l = +document.getElementById("lengthTP").value;
  let areaTriangle = 0.5 * b * h;
  document.getElementById("volumeTP").textContent = (areaTriangle * l).toFixed(
    2
  );
  document.getElementById("tsaTP").textContent = (
    2 * areaTriangle +
    (b + 2 * h) * l
  ).toFixed(2);
  document.getElementById("csaTP").textContent = ((b + 2 * h) * l).toFixed(2);
}
