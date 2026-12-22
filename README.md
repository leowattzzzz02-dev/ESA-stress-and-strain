# EMT 5203: 2D Stress & Strain Rosette Analyzer

An interactive, browser-based engineering tool for **two-dimensional plane stress transformation** and **strain rosette analysis** developed for **EMT 5203: Experimental Stress Analysis** (BSc Mechatronic Engineering).

🔗 **Live Application:** https://leowattzzzz02-dev.github.io/ESA-stress-and-strain/

---

## 1. Features

* **2D Stress Transformation:** Computes average normal stress (\(\sigma_{\text{avg}}\)), principal stresses (σ₁, σ₂), principal plane orientation (\(\theta_{p1}\)), maximum in-plane shear stress (\(\tau_{\max}\)), maximum shear orientation (\(\theta_s\)), and transformed stresses (\(\sigma_{x'}, \sigma_{y'}, \tau_{x'y'}\)) on any arbitrary plane θ.
* **Interactive Graphics:**
  * **Dynamic Mohr's Circle:** Plots the stress circle, center C, principal stress intercepts, initial state \(X(\sigma_x, \tau_{xy})\), and transformed state \(X'(\sigma_{x'}, \tau_{x'y'})\) in real time as inputs or the rotation slider change.
  * **Rotated Stress Element:** Renders a 2D differential element rotated by θ counter-clockwise with scaled directional arrows for tensile/compressive normal stresses and shear stresses.
* **Strain Rosette Solver:** Supports both **Rectangular (0°, 45°, 90°)** and **Delta (0°, 60°, 120°)** rosettes, computing Cartesian strains (\(\varepsilon_x, \varepsilon_y, \gamma_{xy}\)), principal strains (\(\varepsilon_1, \varepsilon_2, \theta_{p1}\)), and principal stresses (\(\sigma_1, \sigma_2, \tau_{\max}\)).
* **Built-in Validation Presets:** One-click buttons to load standard analytical test cases directly into the interface.

---

## 2. Sign Conventions & Key Assumptions

### Sign Conventions
* **Normal Stress (σ) & Normal Strain (ε):** Tensile stress and elongation are **positive (+)**; compressive stress and contraction are **negative (-)**.
* **Shear Stress (\(\tau_{xy}\)) & Engineering Shear Strain (\(\gamma_{xy}\)):** Positive when acting upward on the positive x-face (creating a counter-clockwise couple on the x-faces). Engineering shear strain is defined as \(\gamma_{xy} = 2\varepsilon_{xy}\).
* **Rotation Angle (θ):** Measured **counter-clockwise (CCW)** from the positive x-axis to the outward normal of the rotated x'-plane.
* **Mohr's Circle Axes:** Horizontal axis represents normal stress σ (positive right); vertical axis represents shear stress τ (**positive downward**) so that a physical CCW rotation of θ corresponds to a **2θ CCW** rotation on Mohr's Circle.

### Engineering Assumptions
1. **Plane Stress Condition:** Out-of-plane stress components vanish (\(\sigma_z = \tau_{xz} = \tau_{yz} = 0\)).
2. **Material Behavior:** The material is homogeneous, isotropic, and obeys Hooke's Law within the linear elastic regime.
3. **Small Deformation Theory:** Strain-displacement relations remain linear, and gauge orientations remain unchanged during loading.

---

## 3. Governing Equations

### 3.1 Two-Dimensional Stress Analysis
Given \(\sigma_x\), \(\sigma_y\), \(\tau_{xy}\), and arbitrary plane angle θ:

\[\sigma_{\text{avg}} = \frac{\sigma_x + \sigma_y}{2}, \qquad R = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}\]

\[\sigma_{1,2} = \sigma_{\text{avg}} \pm R, \qquad \tau_{\max} = R\]

\[\theta_{p1} = \frac{1}{2}\operatorname{atan2}(2\tau_{xy},\, \sigma_x - \sigma_y), \qquad \theta_s = \theta_{p1} - 45^\circ\]

\[\sigma_{x'} = \sigma_{\text{avg}} + \frac{\sigma_x - \sigma_y}{2}\cos(2\theta) + \tau_{xy}\sin(2\theta)\]

\[\sigma_{y'} = \sigma_{\text{avg}} - \frac{\sigma_x - \sigma_y}{2}\cos(2\theta) - \tau_{xy}\sin(2\theta)\]

\[\tau_{x'y'} = -\frac{\sigma_x - \sigma_y}{2}\sin(2\theta) + \tau_{xy}\cos(2\theta)\]

### 3.2 Strain Rosette Analysis
Given measured gauge strains \(\varepsilon_a, \varepsilon_b, \varepsilon_c\), Young's modulus E, and Poisson's ratio ν:

* **Rectangular Rosette (0°, 45°, 90°):**
  \[\varepsilon_x = \varepsilon_a, \qquad \varepsilon_y = \varepsilon_c, \qquad \gamma_{xy} = 2\varepsilon_b - (\varepsilon_a + \varepsilon_c)\]

* **Delta Rosette (0°, 60°, 120°):**
  \[\varepsilon_x = \varepsilon_a, \qquad \varepsilon_y = \frac{2(\varepsilon_b + \varepsilon_c) - \varepsilon_a}{3}, \qquad \gamma_{xy} = \frac{2}{\sqrt{3}}(\varepsilon_b - \varepsilon_c)\]

* **Principal Strains & Direction:**
  \[\varepsilon_{1,2} = \frac{\varepsilon_x + \varepsilon_y}{2} \pm \sqrt{\left(\frac{\varepsilon_x - \varepsilon_y}{2}\right)^2 + \left(\frac{\gamma_{xy}}{2}\right)^2}, \qquad \theta_{p1} = \frac{1}{2}\operatorname{atan2}(\gamma_{xy},\, \varepsilon_x - \varepsilon_y)\]

* **Principal Stresses (Plane Stress Hooke's Law):**
  \[\sigma_1 = \frac{E}{1 - \nu^2}(\varepsilon_1 + \nu\varepsilon_2), \qquad \sigma_2 = \frac{E}{1 - \nu^2}(\varepsilon_2 + \nu\varepsilon_1), \qquad \tau_{\max} = \frac{\sigma_1 - \sigma_2}{2}\]

---

## 4. Validation Scenarios

The application outputs were verified against independent hand calculations across four scenarios (accessible directly via the **Validation Presets** buttons in the UI).

### 4.1 2D Stress Validation

| Parameter | Case 1: General Plane Stress | Case 2: Pure Shear State |
| :--- | :--- | :--- |
| **Inputs** | \(\sigma_x = 80\text{ MPa}\), \(\sigma_y = -40\text{ MPa}\), \(\tau_{xy} = 30\text{ MPa}\), θ = 30° | \(\sigma_x = 0\text{ MPa}\), \(\sigma_y = 0\text{ MPa}\), \(\tau_{xy} = 50\text{ MPa}\), θ = 45° |
| **Hand Calculation** | \(\sigma_{\text{avg}} = \frac{80 - 40}{2} = 20.00\text{ MPa}\)<br>\(R = \sqrt{60^2 + 30^2} = 67.08\text{ MPa}\)<br>σ₁ = 20 + 67.08 = 87.08 MPa<br>σ₂ = 20 - 67.08 = -47.08 MPa<br>\(\theta_{p1} = \frac{1}{2}\arctan\left(\frac{60}{120}\right) = 13.28^\circ\)<br>\(\sigma_{x'}(30^\circ) = 20 + 60\cos 60^\circ + 30\sin 60^\circ = 75.98\text{ MPa}\)<br>\(\tau_{x'y'}(30^\circ) = -60\sin 60^\circ + 30\cos 60^\circ = -36.96\text{ MPa}\) | \(\sigma_{\text{avg}} = 0.00\text{ MPa}\)<br>\(R = \sqrt{0^2 + 50^2} = 50.00\text{ MPa}\)<br>σ₁ = 50.00 MPa, σ₂ = -50.00 MPa<br>\(\theta_{p1} = \frac{1}{2}\operatorname{atan2}(100, 0) = 45.00^\circ\)<br>\(\sigma_{x'}(45^\circ) = 0 + 0 + 50\sin 90^\circ = 50.00\text{ MPa}\)<br>\(\tau_{x'y'}(45^\circ) = 0 + 50\cos 90^\circ = 0.00\text{ MPa}\) |
| **App Output** | σ₁ = 87.08 MPa, σ₂ = -47.08 MPa, \(\tau_{\max} = 67.08\text{ MPa}\), \(\theta_{p1} = 13.28^\circ\), \(\sigma_{x'} = 75.98\text{ MPa}\), \(\tau_{x'y'} = -36.96\text{ MPa}\) | σ₁ = 50.00 MPa, σ₂ = -50.00 MPa, \(\tau_{\max} = 50.00\text{ MPa}\), \(\theta_{p1} = 45.00^\circ\), \(\sigma_{x'} = 50.00\text{ MPa}\), \(\tau_{x'y'} = 0.00\text{ MPa}\) |
| **Status** | Exact Match (0.00% error) | Exact Match (0.00% error) |

### 4.2 Strain Rosette Validation

| Parameter | Case 3: Rectangular Rosette (0°, 45°, 90°) | Case 4: Delta Rosette (0°, 60°, 120°) |
| :--- | :--- | :--- |
| **Inputs** | \(\varepsilon_a = 400\,\mu\varepsilon\), \(\varepsilon_b = 200\,\mu\varepsilon\), \(\varepsilon_c = -100\,\mu\varepsilon\)<br>E = 200 GPa, ν = 0.30 | \(\varepsilon_a = 300\,\mu\varepsilon\), \(\varepsilon_b = 150\,\mu\varepsilon\), \(\varepsilon_c = -150\,\mu\varepsilon\)<br>E = 70 GPa, ν = 0.33 |
| **Hand Calculation** | \(\varepsilon_x = 400\,\mu\varepsilon\), \(\varepsilon_y = -100\,\mu\varepsilon\)<br>\(\gamma_{xy} = 2(200) - (400 - 100) = 100\,\mu\varepsilon\)<br>\(\varepsilon_{1,2} = 150 \pm \sqrt{250^2 + 50^2} = 404.95,\,-104.95\,\mu\varepsilon\)<br>\(\theta_{p1} = \frac{1}{2}\arctan\left(\frac{100}{500}\right) = 5.65^\circ\)<br>\(\sigma_1 = \frac{200\times 10^3}{1 - 0.3^2}(404.95 - 0.3\times 104.95)\times 10^{-6} = 82.08\text{ MPa}\)<br>\(\sigma_2 = \frac{200\times 10^3}{0.91}(-104.95 + 0.3\times 404.95)\times 10^{-6} = 3.63\text{ MPa}\) | \(\varepsilon_x = 300\,\mu\varepsilon\), \(\varepsilon_y = \frac{2(150 - 150) - 300}{3} = -100\,\mu\varepsilon\)<br>\(\gamma_{xy} = \frac{2}{\sqrt{3}}(150 - (-150)) = 346.41\,\mu\varepsilon\)<br>\(\varepsilon_{1,2} = 100 \pm \sqrt{200^2 + 173.205^2} = 364.58,\,-164.58\,\mu\varepsilon\)<br>\(\theta_{p1} = \frac{1}{2}\arctan\left(\frac{346.41}{400}\right) = 20.45^\circ\)<br>\(\sigma_1 = \frac{70\times 10^3}{1 - 0.33^2}(364.58 - 0.33\times 164.58)\times 10^{-6} = 24.36\text{ MPa}\)<br>\(\sigma_2 = \frac{70\times 10^3}{0.8911}(-164.58 + 0.33\times 364.58)\times 10^{-6} = -3.48\text{ MPa}\) |
| **App Output** | \(\varepsilon_x = 400.00\,\mu\varepsilon\), \(\varepsilon_y = -100.00\,\mu\varepsilon\), \(\gamma_{xy} = 100.00\,\mu\varepsilon\), ε₁ = 404.95 με, ε₂ = -104.95 με, \(\theta_{p1} = 5.65^\circ\), σ₁ = 82.08 MPa, σ₂ = 3.63 MPa | \(\varepsilon_x = 300.00\,\mu\varepsilon\), \(\varepsilon_y = -100.00\,\mu\varepsilon\), \(\gamma_{xy} = 346.41\,\mu\varepsilon\), ε₁ = 364.58 με, ε₂ = -164.58 με, \(\theta_{p1} = 20.45^\circ\), σ₁ = 24.36 MPa, σ₂ = -3.48 MPa |
| **Status** | Exact Match (0.00% error) | Exact Match (0.00% error) |

---

## 5. Project Structure

```text
├── index.html   # User interface structure and SVG containers
├── styles.css   # Responsive layout and visual styling
├── app.js       # Analytical stress/strain solvers and SVG rendering engine
└── README.md    # Governing theory, assumptions, sign conventions, and validation
