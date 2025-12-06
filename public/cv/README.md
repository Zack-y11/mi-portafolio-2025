# CV Folder

Place your CV PDF file here with the name: `Isaac_Medrano_CV.pdf`

The file will be automatically downloaded when users:
- Click "Descargar CV" button in the About page
- Use the command palette (Ctrl+K or Cmd+K) and select "Descargar CV"
- Click the download icon in the footer

## File Requirements
- Format: PDF
- Recommended filename: `Juan_Dev_CV.pdf`
- Max size: 5MB recommended

## Alternative: Dynamic CV Generation

If you want to generate the CV dynamically from data, you can:
1. Install jsPDF: `npm install jspdf html2canvas`
2. Update `src/lib/cv-utils.ts` with the generation logic
3. Use cv.json data (similar to the Astro portfolio)
