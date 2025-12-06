export const downloadCV = () => {
  // Create a temporary link element
  const link = document.createElement('a');
  
  // CV file located at: public/cv/CV_Isaac.pdf
  link.href = '/cv/CV_Isaac.pdf';
  link.download = 'CV_Isaac_Medrano.pdf';
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Alternative: Generate CV dynamically (requires additional libraries like jsPDF)
export const generateCV = async () => {
  // TODO: Implement dynamic CV generation if needed
  // This would require installing jsPDF and html2canvas
  console.log('Dynamic CV generation not yet implemented');
};
