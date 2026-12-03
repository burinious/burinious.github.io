// Keep the public ID stable when replacing the asset.
const portfolioCloud = 'burinious';
const fileName = 'Akomolafe-Ayoyinka-Resume.pdf';
const asset = 'Akomolafe_Ayoyinka_CV_ahz4hg.pdf';
const base = 'https://res.cloudinary.com/' + portfolioCloud + '/image/upload/';

export const resumeConfig = Object.freeze({
  fileName,
  url: base + asset,
  downloadUrl: base + 'fl_attachment:Akomolafe-Ayoyinka-Resume/' + asset
});
