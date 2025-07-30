import { request, response } from 'express';
import * as bcrypt from 'bcrypt';
import AppDatasource from '../../providers/datasource.provider.js';

const repo = AppDatasource.getRepository('User');

const register = (req = request, res = response) => {
  const { username, password } = req.body;

  const hashPassword = bcrypt.hash(password, 12);

  // TODO Acá tenemos que guardar el usuario
};

const login = async (req = request, res = response) => {
  const { username, password } = req.body;
  const user = await repo.findOne({ where: { username } });

  if (!user) {
    res.status(404).json('User not found');
    return;
  }
  //# Acá comparamos la contraseña no hasheada con la que esta almacenada en la base de datos:
  const isPassword = bcrypt.compare(password);

  if (!isPassword) {
    res.status(401).json('Wrong password');
    return;
  }
};
