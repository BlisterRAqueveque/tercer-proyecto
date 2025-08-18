import passport from '../configuration/passport.js';

function authMiddleware(req, res, next) {
  //* Acá agregamos la estrategia que va a usar passport, la misma es de tipo JWT, asi que obtiene el token desde el request
  return passport.authenticate('jwt', { session: false }, (err, user) => {
    //* En la configuración del passport, definimos que si el usuario no existía, o había algún error, iba a devolver false
    if (err || !user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    req.user = user; //* Guardamos el usuario en el request de la petición
    next();
  })(req, res, next);
}

export default authMiddleware;
