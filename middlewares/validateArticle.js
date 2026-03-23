module.exports = (req, res, next) => {
  const { titre, contenu, auteur } = req.body;
  if (!titre || titre.trim() === '') return res.status(400).json({ message: 'Titre requis' });
  if (!contenu || contenu.trim() === '') return res.status(400).json({ message: 'Contenu requis' });
  if (!auteur || auteur.trim() === '') return res.status(400).json({ message: 'Auteur requis' });
  next();
};