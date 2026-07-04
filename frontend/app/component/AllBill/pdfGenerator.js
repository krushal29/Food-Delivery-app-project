export const generatePDF = async () => {
  if (typeof window !== "undefined") {
    const html2pdf = (await import("html2pdf.js")).default;
    const element = document.getElementById("invoice1");

    if (element) {
      const opt = {
        margin: 1,
        filename: "invoice.pdf",
        image: { type: "pdf", quality: 0.98 },
        html2canvas: {},
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      };

      return new Promise((resolve, reject) => {
        html2pdf()
          .set(opt)
          .from(element)
          .outputPdf("blob") // 👈 get as Blob
          .then((blob) => {
            resolve(blob);
          })
          .catch((err) => {
            reject(err);
          });
      });
    }
  }
  return null;
};
