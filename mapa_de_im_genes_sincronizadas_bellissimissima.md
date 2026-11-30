# Mapa de imágenes — *bellissimissima <3* (Alfa)

Guía de correspondencia entre las ilustraciones de Bubu y Dudu (`i_1.jfif` – `i_4.jfif`), los rangos de tiempo del audio y los IDs del archivo `bellissimissima-sincronizada.json`.

## Resumen rápido

| Archivo | Tiempo (`mm:ss`) | Segundos (`start – end`) | Rango de IDs | Secciones del JSON | Escena |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`i_1.jfif`** | `00:00.14 – 00:40.87` | `0.14 – 40.87` | **ID 1 – ID 18** | `introduccion`, `verso_1` | El encuentro offline |
| **`i_2.jfif`** | `00:40.87 – 01:08.95` | `40.87 – 68.95` | **ID 19 – ID 24** | `estribillo_1` | Punto y coma, química nocturna |
| **`i_3.jfif`** | `01:08.95 – 01:37.27` | `68.95 – 97.27` | **ID 25 – ID 36** | `verso_2` | El visto y la distancia |
| **`i_4.jfif`** | `01:37.27 – 02:37.54` | `97.27 – 157.536` | **ID 37 – ID 50** | `estribillo_2`, `estribillo_final` | Lo que nos une |

---

## Detalle por imagen y estrofa

### 1. `i_1.jfif` — El encuentro offline
- **Tiempo:** `00:00.14 – 00:40.87`
- **IDs:** del **1** al **18**
- **Secciones:** `introduccion` + `verso_1`
- **Inicia en (ID 1):**
  - *IT:* «Andre, anche se ogni amore sembra diverso dall'altro»
  - *ES:* «Andre, aunque cada amor parezca diferente a los demás…»
- **Termina en (ID 18):**
  - *IT:* «Che poi finirà così (ti amo)»
  - *ES:* «Porque después acabará así: «Te amo».»

---

### 2. `i_2.jfif` — Punto y coma, química nocturna
- **Tiempo:** `00:40.87 – 01:08.95`
- **IDs:** del **19** al **24**
- **Sección:** `estribillo_1`
- **Inicia en (ID 19):**
  - *IT:* «Sei così bella, anzi bellissimissima»
  - *ES:* «Eres tan hermosa… mejor dicho, bellissimissima.»
- **Termina en (ID 24):**
  - *IT:* «Che ci lega, lega, lega»
  - *ES:* «Que nos une, une, une.»

---

### 3. `i_3.jfif` — El visto y la distancia
- **Tiempo:** `01:08.95 – 01:37.27`
- **IDs:** del **25** al **36**
- **Sección:** `verso_2`
- **Inicia en (ID 25):**
  - *IT:* «E si finisce con un: «Ehi, tutto okay?»»
  - *ES:* «Y todo acaba con un: «Hey, ¿todo bien?».»
- **Termina en (ID 36):**
  - *IT:* «Dimmi perché mi hai ghostato»
  - *ES:* «Dime por qué desapareciste sin responderme.»

---

### 4. `i_4.jfif` — Lo que nos une
- **Tiempo:** `01:37.27 – 02:37.54`
- **IDs:** del **37** al **50**
- **Secciones:** `estribillo_2` + `estribillo_final` (y vista de cierre)
- **Inicia en (ID 37):**
  - *IT:* «Sei così bella, anzi bellissimissima»
  - *ES:* «Eres tan hermosa… mejor dicho, bellissimissima.»
- **Termina en (ID 50):**
  - *IT:* «Che ci lega, lega, lega»
  - *ES:* «Que nos une, une, une.»

---

## Nota rápida para la web

- Si decides renombrar los archivos de `.jfif` a `.jpg` para máxima compatibilidad en navegadores y servidores estáticos, basta con mantener los mismos nombres base (`i_1.jpg` a `i_4.jpg`) dentro de tu carpeta `assets/`.
- Para cambiar de imagen automáticamente en `script.js`, puedes evaluarlo por el `id` de la línea activa:
  - `id <= 18` → `i_1`
  - `id <= 24` → `i_2`
  - `id <= 36` → `i_3`
  - `id <= 50` → `i_4`