# Dental image asset inventory

This inventory documents the 13 supplied Gemini dental illustrations. The 12 existing optimized WebP copies are in `public/dental-images/optimized`; the Care Explorer composite remains a lazy-loaded PNG.

These are stylized, Gemini-named illustration assets with some embedded promotional or anatomy text. They are not patient photographs, validated clinical scans, or interactive 3D models. Use them as educational/editorial illustrations only; do not imply that they document a Narayana treatment or represent a diagnostic reference.

| Source PNG | Dimensions | Source size | WebP size | Visual category and intended placement |
|---|---:|---:|---:|---|
| `Gemini_Generated_Image_016ea06100a85e96.png` | 1088 × 922 | 1,047,866 B | 46,812 B | Surgical-dentistry concept; Oral & Maxillofacial Surgery department card. |
| `Gemini_Generated_Image_1be7bde0a6680cfa (1).png` | 1024 × 1024 | 1,384,534 B | 51,622 B | Whitening/aligner concept; smile-care education card. |
| `Gemini_Generated_Image_1be7bde0a6680cfa (2).png` | 1024 × 1024 | 1,330,382 B | 43,898 B | Implant concept; Prosthodontics and Crown & Bridge department card. |
| `Gemini_Generated_Image_1be7bde0a6680cfa (3).png` | 1024 × 1024 | 1,165,060 B | 44,522 B | Clear-aligner concept; Orthodontics department card. |
| `Gemini_Generated_Image_1be7bde0a6680cfa (4).png` | 1024 × 1024 | 1,342,852 B | 42,410 B | Aesthetic-dentistry/tooth-form concept; anatomy education card. |
| `Gemini_Generated_Image_1be7bde0a6680cfa.png` | 1024 × 1024 | 1,245,256 B | 33,294 B | General smile/tooth concept. Not used in page content because the image contains awkward generated promotional copy. |
| `Gemini_Generated_Image_2b9485f083c513e9.png` | 1024 × 1024 | 1,152,917 B | 54,736 B | Labeled enamel/dentin/pulp/root cross-section; Oral Pathology department card. |
| `Gemini_Generated_Image_4e113f3a27384d8b.png` | 1152 × 864 | 1,607,295 B | — | Composite dental anatomy and treatment illustration; Care Explorer visual. |
| `Gemini_Generated_Image_5ac605e6fc4e5b02.png` | 864 × 1152 | 1,477,583 B | 65,446 B | Upper/lower dental-arch concept; Public Health Dentistry department card. |
| `Gemini_Generated_Image_d1cbb8c428959892.png` | 1344 × 756 | 1,769,650 B | 119,052 B | Labeled jaw cutaway with implant, bridge and braces; homepage hero illustration. |
| `Gemini_Generated_Image_fd80ae98b3c5d7fe.png` | 1024 × 1024 | 1,422,559 B | 56,128 B | Periodontal/gingiva/bone concept; Periodontology department card. |
| `Gemini_Generated_Image_fd80ae98b3c5d7fe (1).png` | 1024 × 1024 | 1,344,815 B | 44,588 B | Pulp and root-canal concept; Conservative Dentistry & Endodontics card. |
| `Gemini_Generated_Image_fd80ae98b3c5d7fe (2).png` | 1024 × 1024 | 1,421,700 B | 62,726 B | Dental diagnostic-arch concept; Oral Medicine and Radiology card. |

## Tooth cutout asset

The original `public/dental-images/dental.png` is an 1088 × 916 RGBA image with a fully opaque alpha channel; its blue backdrop is baked into the pixels. The original remains unchanged. `public/dental-images/optimized/dental-transparent.webp` is a same-resolution cutout derived from it with genuine transparency (0–255 alpha range, 196,076 B). It is used in the Pathology department card, not the homepage hero. It is an illustration, not a photorealistic scan or a rotatable 3D model.

## Asset use by page

- **Home hero:** Narayana campus photograph; no dental image is displayed in the hero.
- **Care Explorer:** the `4e113f3a27384d8b` dental composite is displayed as a static educational illustration; the separate “Open 3D anatomy” action remains interactive.
- **Department directory and matching department pages:** each card uses the most relevant available illustration; Pediatric Dentistry uses the existing Narayana clinical-care photograph because the supplied illustration set has no child-specific image.
- **Dental learning cards:** aligner and tooth-form illustrations link to the corresponding existing department routes.
- **Other institutional pages:** retain Narayana campus, community, event, and clinical photographs from `public/images/institutional`.

The 13 Gemini PNGs listed above total **17,712,469 bytes**. The 12 quality-88 WebP derivatives total **665,234 bytes** (about **95.9% smaller** than their corresponding PNGs). The WebP files preserve the original pixel dimensions; source filenames and originals remain unchanged.
