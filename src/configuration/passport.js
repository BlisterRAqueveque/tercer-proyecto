import { Strategy, ExtractJwt } from 'passport-jwt';
import passport from 'passport';
import { envs } from './envs.js';
import AppDatasource from '../providers/datasource.provider.js';

const repo = AppDatasource.getRepository('User');

const JWT_SECRET = envs.JWT_SECRET;

/**
 * Estas son las opciones de configuración del passport, lo que va a hacer es extraer el token del header automáticamente,
 * como un Bearer token (e.j.: { authorization: Bearer ${token} })
 */
const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: JWT_SECRET,
};

passport.use(
  new Strategy(opts, async (payload, done) => {
    try {
      // Acá vamos a colocar el usuario en el request (para obtener los datos, sería req.user)
      //* Para ello, hacemos una consulta a la base de datos, para obtener la info del mismo, y certificar que realmente existe:
      const user = await repo.findOne({ where: { id: payload.id } });

      if (!user) {
        //! si no existe, devolvemos false (Passport interpreta que no hay usuario válido)
        return done(null, false);
      }

      //* Si todo está OK, devolvemos la info
      return done(null, user);
    } catch (err) {
      return done(err, false);
    }
  })
);

export default passport;
