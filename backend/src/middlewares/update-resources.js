import { resourceController } from '../controllers';

export default async (req, res, next) => {
  try {
    if ((req.method === 'POST' || req.method === 'PUT') && req.url !== '/register' && req.url !== '/login') {
      const reqUrlArray = req.url.split('/');
      const urlLength = reqUrlArray.length;
      const kingdomId = reqUrlArray[urlLength - 1];
      await resourceController.updateResources(kingdomId);
    }
    next();
  } catch (error) {
    next(error);
  }
}