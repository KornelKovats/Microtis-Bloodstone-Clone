import { resourceController } from '../controllers';

export default async (req, res, next) => {
  console.log(req);
  console.log(req.body);
  console.log(req.params);
  console.log(req.url);
  console.log(req.method);
  try {
    if ((req.method === 'POST' || req.method === 'PUT') && req.url !== '/register' && req.url !== '/login') {
      await resourceController.updateResources(req, res);
    }
    next();
  } catch (error) {
    next(error);
  }
}