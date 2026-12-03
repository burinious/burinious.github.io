// Set the public cloud name only after verifying the dedicated portfolio environment.
const portfolioCloud = '';
const fileName = 'Akomolafe-Ayoyinka-Resume.pdf';
const asset = 'resume/' + fileName;
const base = 'https://res.cloudinary.com/' + portfolioCloud + '/image/upload/';

export const resumeConfig = Object.freeze({
  fileName,
  folder: 'resume',
  url: portfolioCloud ? base + asset : null,
  downloadUrl: portfolioCloud ? base + 'fl_attachment:Akomolafe-Ayoyinka-Resume/' + asset : null
});
